# Usage: python3 -I check-mix.py <mix.wav|film.mp4> [cuts.txt]
# Measures what the markview film got wrong by hand: loudness, loudness range (shape), and where the
# real kicks sit, so the beat-grid offset is measured instead of guessed (markview v2 had OFF 80 ms late).
# For an mp4, hard cuts are detected from the picture. cuts.txt (optional): one cut time in seconds per line or space separated; reports cut-to-onset distance.
import sys, json, subprocess, numpy as np, librosa
import tempfile, os, re
p = sys.argv[1]
tmp = os.path.join(tempfile.mkdtemp(), 'a.wav')
subprocess.run(['ffmpeg','-nostdin','-v','error','-i',p,'-vn','-ac','1','-ar','22050','-y',tmp],check=True)
y, sr = librosa.load(tmp, sr=22050, mono=True)
tempo, beats = librosa.beat.beat_track(y=y, sr=sr, units='time')
onset_env = librosa.onset.onset_strength(y=y, sr=sr)
onsets = librosa.onset.onset_detect(onset_envelope=onset_env, sr=sr, units='time', backtrack=False)
tempo = float(np.atleast_1d(tempo)[0]); period = 60 / tempo
phase = float(np.median(np.mod(beats, period))) if len(beats) else None
r = subprocess.run(['ffmpeg','-nostdin','-i',p,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
def g(k):
    import re; m = re.findall(k + r':\s+(-?[\d.]+)', r); return float(m[-1]) if m else None
out = dict(bpm=round(tempo,1), beat_period_s=round(period,4), beat_phase_offset_s=round(phase,3) if phase is not None else None,
           first_beats_s=[round(float(b),3) for b in beats[:8]], LUFS=g('I'), LRA=g('LRA'), truepeak_dBTP=g('Peak'))
warn = []
if out['LUFS'] is not None and abs(out['LUFS'] + 14) > 1: warn.append('LUFS off -14 target')
if out['truepeak_dBTP'] is not None and out['truepeak_dBTP'] > -1.0: warn.append('true peak above -1 dBTP')
if out['LRA'] is not None and out['LRA'] < 4: warn.append('LRA < 4 LU: music has no shape (no break/drop). Add a stop, a break and a re-entry.')
cuts = None
if len(sys.argv) > 2:
    cuts = [float(x) for x in open(sys.argv[2]).read().split()]
elif p.endswith('.mp4'):  # detect hard cuts in the picture
    s = subprocess.run(['ffmpeg','-nostdin','-i',p,'-vf',"select='gt(scene,0.3)',showinfo",'-an','-f','null','-'],capture_output=True,text=True).stderr
    cuts = [float(x) for x in re.findall(r'pts_time:([\d.]+)', s)]
if cuts:
    d = [min(abs(c - o) for o in onsets) for c in cuts] if len(onsets) else []
    out['cuts_within_70ms_pct'] = round(100 * sum(x <= 0.07 for x in d) / max(1, len(d)))
    out['worst_cuts'] = sorted([(round(c,2), round(x*1000)) for c, x in zip(cuts, d)], key=lambda t: -t[1])[:6]
    if out['cuts_within_70ms_pct'] < 57: warn.append('fewer than 57% of cuts on an onset (examples: 57-100%)')
out['warnings'] = warn
print(json.dumps(out, indent=1))
