"""Analyse decoded presentation frames. Duplicated video frames do not measure WebGL FPS."""
from pathlib import Path
import sys,re,subprocess,json
import numpy as np
from PIL import Image,ImageDraw
D=Path(__file__).resolve().parents[1]
def examine(file):
    ff=sys.argv[1];out=subprocess.run([ff,'-hide_banner','-i',str(file),'-vf','scale=128:72:flags=area,showinfo','-fps_mode','passthrough','-pix_fmt','gray','-f','rawvideo','pipe:1'],stdout=subprocess.PIPE,stderr=subprocess.PIPE,check=True)
    frames=np.frombuffer(out.stdout,'u1').reshape(-1,72,128)
    times=np.array([float(n) for n in re.findall(rb'\bn:\s*\d+\s+pts:\s*\d+\s+pts_time:([-.0-9e+]+)',out.stderr)])
    assert len(times)==len(frames)
    luminance=frames.mean((1,2));spikes=np.where((np.abs(luminance[1:-1]-luminance[:-2])>44)&(np.abs(luminance[2:]-luminance[1:-1])>44)&(np.abs(luminance[:-2]-luminance[2:])<12))[0]+1
    white=np.where((frames>247).mean((1,2))>.985)[0];black=np.where((frames<9).mean((1,2))>.985)[0]
    return dict(file=file.name,frames=len(frames),endSec=round(times[-1],2),nearWhiteFrames=len(white),nearBlackFrames=len(black),whiteFirstLast=[float(times[white[0]]),float(times[white[-1]])] if len(white) else [],blackFirstLast=[float(times[black[0]]),float(times[black[-1]])] if len(black) else [],oneFrameBrightnessReversals=times[spikes].round(2).tolist())
results=[examine(p) for p in sorted((D/'录屏').glob('*.webm'))]
(D/'核验/连续录屏检测.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
