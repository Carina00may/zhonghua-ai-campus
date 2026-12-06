"""Decode every moving sample. Report image change in code values and show a time strip per scene."""
import json,subprocess,os,math,re
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw,ImageFont
D=Path(__file__).resolve().parents[1];ff=os.environ.get('FFMPEG','ffmpeg');out=D/'核验/移动时序';out.mkdir(exist_ok=True)
meta=json.loads((D/'核验/移动镜头实测.json').read_text());results=[]
for m in meta['recording']:
    name=m['name'];p=D/'录屏'/(name+'.webm');target=out/(name+'.jpg')
    cache=out/(name+'.json')
    if cache.exists() and cache.stat().st_mtime>p.stat().st_mtime:results.append(json.loads(cache.read_text()));continue
    r=subprocess.run([ff,'-hide_banner','-i',str(p),'-vf','scale=320:180:flags=area,showinfo','-fps_mode','passthrough','-pix_fmt','gray','-f','rawvideo','pipe:1'],stdout=subprocess.PIPE,stderr=subprocess.PIPE,check=True)
    times=np.array([float(v) for v in re.findall(rb'\bn:\s*\d+\s+pts:\s*\d+\s+pts_time:([-.0-9e+]+)',r.stderr)])
    frames=np.frombuffer(r.stdout,np.uint8).reshape(-1,180,320)
    if len(times)!=len(frames):raise RuntimeError(name+' 采样时间戳数量不符')
    means=frames.mean((1,2));changes=[];above=[];localMax=0
    for i in range(1,len(frames)-1):
        t=(times[i]-times[i-1])/max(.0001,times[i+1]-times[i-1])
        a=frames[i,18:162,32:288].astype(float);b=frames[i-1,18:162,32:288];c=frames[i+1,18:162,32:288]
        err=np.abs(a-(b*(1-t)+c*t));above.append((err>20).mean());changes.append(err.mean());localMax=max(localMax,err.mean())
    stats=dict(name=name,encodedFrames=len(times),firstPts=float(times[0]),lastPts=float(times[-1]),medianGapMs=float(np.median(np.diff(times)))*1000,maxGapMs=float(max(np.diff(times)))*1000,blackFrames=int((means<8).sum()),minMean=float(min(means)),maxAdjacentMean=float(max(abs(np.diff(means)))),roiInterpolationErrorP95=float(np.percentile(changes,95)),maxRoiMeanError=localMax,highChangeFraction=float(np.mean(above)))
    results.append(stats);cache.write_text(json.dumps(stats,ensure_ascii=False,indent=1))
    strips=[]
    for sec in [0,4,8,12,16,20,24,28]:
        rgb=subprocess.check_output([ff,'-loglevel','error','-i',str(p),'-ss',str(sec),'-frames:v','1','-vf','scale=320:180','-pix_fmt','rgb24','-f','rawvideo','pipe:1'])
        if len(rgb)!=320*180*3:continue
        strips.append(Image.frombytes('RGB',(320,180),rgb))
    sheet=Image.new('RGB',(1280,402),'#f2f1ec');dr=ImageDraw.Draw(sheet)
    for i,img in enumerate(strips):
        x=(i%4)*320;y=i//4*201;sheet.paste(img,(x,y));dr.text((x+7,y+182),f'{i*4:02d} s',fill='#283835')
    sheet.save(target,quality=90)
(D/'核验/连续影像解码.json').write_text(json.dumps(results,ensure_ascii=False,indent=1))
