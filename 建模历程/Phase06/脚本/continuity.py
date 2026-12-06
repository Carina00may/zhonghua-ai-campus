"""Read every frame in the previous film and the native Cycles proof sequences."""
from pathlib import Path
import json,subprocess,os
import numpy as np
from PIL import Image
out=Path(__file__).resolve().parents[1];ff=os.getenv('FFMPEG','ffmpeg')
res={}
for label in ('前','后'):
 imgs=np.stack([np.array(Image.open(p).convert('L'),dtype='i2') for p in sorted((out/'核验'/('Cycles连续帧_'+label)).glob('*.png'))])
 d=np.abs(np.diff(imgs,axis=0));sec=np.abs(np.diff(imgs,2,axis=0))
 res[label]=dict(n=len(imgs),size=list(imgs.shape[1:][::-1]),static_changes=[int(np.count_nonzero(a)) for a in d[:3]],static_mean=[round(float(a.mean()),5) for a in d[:3]],moving_first_difference=round(float(d[3:].mean()),4),moving_second_difference=round(float(sec[3:].mean()),4))
cmd=[ff,'-v','error','-i',str(out.parent/'Phase05/校园运镜_36秒.mp4'),'-vf','scale=240:135,format=gray','-f','rawvideo','-']
raw=subprocess.check_output(cmd);film=np.frombuffer(raw,'u1').reshape(-1,135,240).astype('i2')
means=np.abs(np.diff(film,axis=0)).mean(axis=(1,2));order=np.argsort(means)[::-1][:8]
res['旧片']=dict(frames=len(film),largest_frame_changes=sorted([[int(k+1),round(float(means[k]),3)] for k in order]),segment_lengths=[108]*8,segment_median_adjacent_change=[round(float(np.median(means[k*108:k*108+107])),4) for k in range(8)])
(out/'核验/离线连续帧与旧片.json').write_text(json.dumps(res,ensure_ascii=False,indent=2))
