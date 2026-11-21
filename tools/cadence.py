# Usage: python3 -I cadence.py film.mp4   -> share of seconds with a visible change (target >= 85% for product films)
# Small text changes barely register at 160x90 (that is intended).
import subprocess,numpy as np,sys
w,h=160,90
raw=subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-vf',f'fps=30,scale={w}:{h},format=gray','-f','rawvideo','-'],capture_output=True).stdout
f=np.frombuffer(raw,np.uint8).reshape(-1,h,w).astype(float)
d=np.abs(np.diff(f,axis=0)).mean((1,2)); n=len(d)//30
per=[d[i*30:(i+1)*30].max() for i in range(n)]
print('secs with change>1.0: %d/%d (%d%%)'%(sum(p>1 for p in per),n,100*sum(p>1 for p in per)/n))
print('dead seconds:',[i for i,p in enumerate(per) if p<=1])
