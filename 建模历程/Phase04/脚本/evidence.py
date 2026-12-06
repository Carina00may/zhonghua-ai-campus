"""Extract fourth-phase evidence sheets. Run in the project root with Pillow and ffmpeg."""
import concurrent.futures as cf
import json, os, subprocess, tempfile, shutil
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps
root=Path(__file__).resolve().parents[2]
out=root/'Phase04/考据'
tmp=Path(tempfile.mkdtemp(prefix='campus04-'))
ff=os.getenv('FFMPEG') or shutil.which('ffmpeg') or '/tmp/hwrelease/ffmpeg'
records=json.loads((root/'Phase03/资料/输入差分.json').read_text())
records+=[{'id':'MAP','file':'地图鸟瞰全貌.png'}]
known={r['file'] for r in records}
for name,f in enumerate(sorted(p for p in root.iterdir() if p.suffix.lower() in ('.heic','.jpg','.jpeg','.png') and p.name not in known),47):
    records.append({'id':('P47' if f.name.startswith('从炎培楼看元培楼正面') else 'P48' if f.name.startswith('元培楼四十五') else 'P'+str(name)),'file':f.name})
records.sort(key=lambda e:e['id'])
(out/'根目录素材.json').write_text(json.dumps(records,ensure_ascii=False,indent=2))
def sheet(files,path,w=295,h=190):
    im=Image.new('RGB',(4*w,((len(files)+3)//4)*h),'#e8e5dc')
    draw=ImageDraw.Draw(im)
    for i,f in enumerate(files):
        a=ImageOps.exif_transpose(Image.open(f)).convert('RGB'); a.thumbnail((w-6,h-24))
        x=i%4*w; y=i//4*h; im.paste(a,(x+(w-a.width)//2,y));draw.text((x+6,y+h-18),f.stem,fill='#252c28')
    im.save(path,quality=92)
photos=[]
for e in records:
    if e['id'].startswith('P') or e['id']=='MAP':
        dest=tmp/(e['id']+'.jpg')
        subprocess.run(['sips','-Z','1280','-s','format','jpeg',str(root/e['file']),'--out',str(dest)],stdout=subprocess.DEVNULL,check=True)
        photos.append(dest)
for i in range(0,len(photos),12):sheet(photos[i:i+12],out/f'实拍与图纸_{1+i//12}.jpg')
for e in records:
    if e['id'] not in ('V1','V2','V3'):continue
    times={'V1':[2,16,27,38,47,54,63,74,86,98,111,123,136,150,163,174],'V2':[2,8,14,20,26,32,38,44,50,56,62,68],'V3':[2,11,20,28,38,49,57,68,77,86,97,107,119,132,151,174]}[e['id']]
    dest=out/'关键帧';dest.mkdir(exist_ok=True)
    def grab(sec):
        f=dest/f"{e['id']}-{sec:03}.jpg"
        subprocess.run([ff,'-loglevel','error','-y','-ss',str(sec),'-i',str(root/e['file']),'-an','-vf','scale=960:-2','-frames:v','1',str(f)],check=True)
        return f
    with cf.ThreadPoolExecutor(3) as pool:frames=list(pool.map(grab,times))
    sheet(frames,out/(e['id']+'_连续观察.jpg'),285,178)
shutil.rmtree(tmp)
