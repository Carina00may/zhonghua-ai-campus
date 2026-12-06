import json,subprocess as sp,os
from pathlib import Path
from PIL import Image,ImageDraw
import numpy as np
out=Path(__file__).resolve().parents[1];ff=os.environ.get('FFMPEG','ffmpeg')
report=[]
for p in sorted((out/'录屏').glob('*.mp4')):
    args=[ff,'-v','error','-i',str(p)]
    raw=sp.check_output(args+['-map','0:v','-vf','scale=160:90','-pix_fmt','gray','-f','rawvideo','-'])
    f=np.frombuffer(raw,dtype='u1').reshape((-1,90,160))
    means=f.mean((1,2));adj=np.abs(np.diff(means))
    audio=np.frombuffer(sp.check_output(args+['-map','0:a','-ac','1','-ar','16000','-f','f32le','-']),dtype='<f4')
    moving=np.max(np.abs(np.diff(f.astype('i2'),axis=0)),axis=(1,2))>2
    current=0;longest=0
    for flag in moving:
        current=0 if flag else current+1;longest=max(longest,current)
    duration=len(f)/30
    samples=[min(duration-.1,x) for x in np.linspace(.5,duration-1,18)]
    sheet=Image.new('RGB',(1080,6*214),'#f0ece0')
    import io
    for i,t in enumerate(samples):
        shot=sp.check_output([ff,'-v','error','-ss',str(t),'-i',str(p),'-frames:v','1','-vf','scale=354:198','-c:v','mjpeg','-f','image2pipe','-'])
        x=i%3*360;y=i//3*214;sheet.paste(Image.open(io.BytesIO(shot)),(x,y))
        ImageDraw.Draw(sheet).text((x+3,y+197),f'{t:05.1f} s',fill='#2d4739')
    sheet.save(out/'核验'/(p.stem+'时序.jpg'),quality=89)
    report.append({'file':p.name,'frames':len(f),'videoSeconds':duration,'audioSeconds':len(audio)/16000,'lowestMeanLuma':round(means.min(),2),'framesWithMeanLumaBelow8':int((means<8).sum()),'maxAdjacentMeanLumaDelta':round(adj.max(),2),'timeOfMaxDelta':round(adj.argmax()/30,2),'maxConsecutiveNearlyIdenticalFrames':longest,'audioPeak':round(float(np.max(np.abs(audio))),4),'audioRms':round(float(np.sqrt(np.mean(audio**2))),5)})
(out/'核验/视频解码检查.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
print(report)
