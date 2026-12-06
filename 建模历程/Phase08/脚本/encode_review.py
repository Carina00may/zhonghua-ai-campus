"""Encode compositor timestamps and the concurrently captured original Web Audio mix."""
import os,json,subprocess as sp,math,tempfile
from pathlib import Path
out=Path(__file__).resolve().parents[1]
data=json.loads((out/'核验/实录时序.json').read_text())
tmp=Path(data['tmp'])
ff=os.environ.get('FFMPEG','ffmpeg')
full=out/'录屏/完整交互回归.mp4'
timeline={row['name']:row['seconds'] for row in data['timeline']}
timings=[float(line.split()[1]) for line in (tmp/'frames.txt').read_text().splitlines() if line.startswith('duration ')]
args=[ff,'-hide_banner','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','pipe:0','-i',str(tmp/'audio.webm'),'-af',f"adelay={round(data['audioOffset']*1000)}:all=1,apad",'-c:v','libx264','-crf','17','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest',str(full)]
proc=sp.Popen(args,stdin=sp.PIPE)
emitted=0;elapsed=0
for i,duration in enumerate(timings):
    elapsed+=duration
    end=round(elapsed*30)
    if emitted<end:
        frame=(tmp/f'{i:06d}.jpg').read_bytes()
        for _ in range(end-emitted):proc.stdin.write(frame)
        emitted=end
proc.stdin.close()
if proc.wait():raise RuntimeError('完整录屏编码失败')
# All preview shots are excerpts of the uninterrupted browser session.
t=timeline
edits=[(0,t['chapter1']+10.8),(t['chapter2']+.65,t['dining']-.85),(t['dining']+.28,t['dining']+2.0),(t['free']+5.5,t['free']+8.0),(t['chapter4']+.1,t['chapter4']+2.0),(t['section']+.8,t['section']+3.45),(t['chapter5']-10.3,t['letter']+4.65)]
with tempfile.TemporaryDirectory() as td:
    folder=Path(td);clips=[];durations=[]
    for i,(start,end) in enumerate(edits):
        clip=folder/f'cut{i}.mp4';duration=round((end-start)*30)/30
        sp.run([ff,'-v','error','-y','-ss',str(start),'-i',str(full),'-t',str(duration),'-c:v','libx264','-crf','17','-preset','veryfast','-c:a','aac','-b:a','160k',str(clip)],check=True)
        clips+=['-i',str(clip)];durations.append(duration)
    length=durations[0];vf='[0:v]';af='[0:a]';filters=[]
    for i,duration in enumerate(durations[1:],1):
        overlap=.4
        filters.append(f'{vf}[{i}:v]xfade=transition=fade:duration={overlap}:offset={length-overlap:.4f}[v{i}]')
        filters.append(f'{af}[{i}:a]acrossfade=d={overlap}[a{i}]')
        length+=duration-overlap;vf=f'[v{i}]';af=f'[a{i}]'
    # Exhibition mix: the source is intentionally quiet in the browser.
    filters.append(f'{af}volume=21dB,afade=t=out:st={length-1.4:.3f}:d=1.4[mix]')
    af='[mix]'
    preview=out/'录屏/在中华遇见未来的自己.mp4'
    sp.run([ff,'-v','error','-y','-filter_complex_threads','2',*clips,'-filter_complex',';'.join(filters),'-map',vf,'-map',af,'-c:v','libx264','-crf','17','-preset','fast','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',str(preview)],check=True)
    (out/'核验/剪辑时序.json').write_text(json.dumps({'完整录屏秒':emitted/30,'预览秒':length,'片段来自完整录屏的起止秒':edits,'交叉淡化秒':.4,'预览音量增益dB':21},ensure_ascii=False,indent=2))
print('encoded',emitted/30,length,flush=True)
