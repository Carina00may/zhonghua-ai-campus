"""Encode compositor timestamps and the concurrently captured original Web Audio mix."""
import os,json,subprocess as sp,math,tempfile
from pathlib import Path
out=Path(__file__).resolve().parents[1]
data=json.loads((out/'核验/实录时序.json').read_text())
tmp=Path(data['tmp'])
ff=os.environ.get('FFMPEG','ffmpeg')
full=out/'录屏/厥文楼与泛舟朱雀_实机.mp4'
timeline={row['name']:row['seconds'] for row in data['timeline']}
timings=[float(line.split()[1]) for line in (tmp/'frames.txt').read_text().splitlines() if line.startswith('duration ')]
args=[ff,'-hide_banner','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','pipe:0','-i',str(tmp/'audio.webm'),'-af',f"adelay={max(0,round(data['audioOffset']*1000))}:all=1,volume=12dB,apad",'-c:v','libx264','-crf','17','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest',str(full)]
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
