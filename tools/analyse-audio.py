import subprocess,json,re,numpy as np,librosa,warnings
warnings.filterwarnings('ignore')
# Usage: python3 -I tools/analyse-audio.py [video.mp4 ...]   (default: every examples/videos/*.mp4)
# Writes audio.json in the current folder. Optional cuts: out/<name>/cuts.txt (seconds, space separated).
import os,sys,glob,tempfile
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
files=sys.argv[1:] or sorted(glob.glob(os.path.join(ROOT,'examples','videos','*.mp4')))
TMP=tempfile.mkdtemp()
out=[]
for f in files:
    s=os.path.splitext(os.path.basename(f))[0]
    r={'id':s,'file':os.path.basename(f)}
    has=subprocess.run(['ffprobe','-v','error','-select_streams','a','-show_entries','stream=codec_name','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip()
    if not has: r['audio']=False; out.append(r); continue
    wav=os.path.join(TMP,s+'.wav')
    subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-vn','-ac','1','-ar','22050',wav])
    e=subprocess.run(['ffmpeg','-nostats','-i',f,'-vn','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    m=e[e.rfind('Summary:'):]
    g=lambda k:(re.search(k+r':\s+(-?[\d.]+)',m) or [None,None])[1]
    r.update(audio=True,LUFS=g('I'),LRA=g('LRA'),truepeak=g('Peak'))
    y,sr=librosa.load(wav,sr=22050); dur=len(y)/sr
    tempo,bt=librosa.beat.beat_track(y=y,sr=sr,tightness=400,units='time')
    tempo=float(np.atleast_1d(tempo)[0])
    # beat grid fit residual
    if len(bt)>4:
        k=np.arange(len(bt)); p=np.polyfit(k,bt,1); res=np.abs(bt-np.polyval(p,k)); r['bpm_fit']=round(60/p[0],1); r['beat_phase_s']=round(float(p[1]),3); r['fit_resid_ms']=round(float(np.median(res)*1000),1)
    r['bpm_librosa']=round(tempo,1)
    on=librosa.onset.onset_detect(y=y,sr=sr,units='time',backtrack=False)
    r['onsets_per_s']=round(len(on)/dur,2)
    # energy profile 2s rms in dB
    hop=int(2*sr); rms=[20*np.log10(np.sqrt(np.mean(y[i:i+hop]**2))+1e-9) for i in range(0,len(y)-hop//2,hop)]
    r['rms_db_per_2s']=[round(float(x)) for x in rms]
    r['centroid_hz']=round(float(np.mean(librosa.feature.spectral_centroid(y=y,sr=sr))))
    # silence ratio
    r['silent_frac']=round(float(np.mean(np.abs(y)<0.003)),2)
    # cuts vs onsets
    try:
        cuts=[float(x) for x in open(f'out/{s}/cuts.txt').read().split()]
        # drop burst duplicates (<0.3s apart)
        c2=[c for i,c in enumerate(cuts) if i==0 or c-cuts[i-1]>0.3]
        if c2 and len(on):
            near=[min(abs(on-c)) for c in c2]
            r['cuts_n']=len(c2); r['cuts_within_70ms_of_onset_pct']=round(100*np.mean([x<=0.07 for x in near]))
    except Exception as ex: pass
    out.append(r); print(json.dumps({k:v for k,v in r.items() if k!='rms_db_per_2s'}))
json.dump(out,open('audio.json','w'),indent=1)
