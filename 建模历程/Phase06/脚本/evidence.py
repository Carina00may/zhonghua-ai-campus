"""Create printable matched-view plates from browser captures and align the two real recordings at their shot changes."""
import os,re,sys,subprocess,tempfile,math,json
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont,ImageOps
import numpy as np
out=Path(__file__).resolve().parents[1];e=out/'核验';show=out/'展示';videos=out/'录屏';ff=os.getenv('FFMPEG','ffmpeg')
fontpath=os.getenv('CAMPUS_FONT','/System/Library/Fonts/STHeiti Light.ttc')
def font(n):return ImageFont.truetype(fontpath,n)
paper='#f6f3ea';ink='#223e32';quiet='#597063'
def plates():
 s=Image.new('RGB',(1600,857),paper);d=ImageDraw.Draw(s)
 d.text((35,20),'鸟瞰 · 同机位闪烁对照',font=font(36),fill=ink)
 d.text((38,74),'第五阶段',font=font(22),fill=quiet);d.text((829,74),'第六阶段',font=font(22),fill=quiet)
 for i,stage in enumerate('前后'):
  im=Image.open(e/('同机位'+stage+'鸟瞰.png'));x=35+790*i;s.paste(im.resize((741,417),Image.Resampling.LANCZOS),(x,112))
  s.paste(im.crop((55,135,242,275)).resize((313,235),Image.Resampling.NEAREST),(x,562));s.paste(im.crop((545,245,789,385)).resize((408,235),Image.Resampling.NEAREST),(x+331,562))
  d.text((x,806),'外围地表',font=font(19),fill=quiet);d.text((x+331,806),'跑道与球场',font=font(19),fill=quiet)
 s.save(show/'10_闪烁对照.jpg',quality=94)
 sheet=Image.new('RGB',(1500,675),paper);d=ImageDraw.Draw(sheet);d.text((26,16),'起孟楼 · 三档实时画质',font=font(36),fill=ink)
 for i,level in enumerate(['流畅','平衡','电影级']):
  im=Image.open(show/('11_'+level+'.png'));x=22+i*495;d.text((x,80),level,font=font(23),fill=quiet)
  sheet.paste(im.resize((470,294),Image.Resampling.LANCZOS),(x,122))
  w,h=im.size;cut=im.crop((int(w*.27),int(h*.40),int(w*.48),int(h*.49)));sheet.paste(cut.resize((470,126),Image.Resampling.NEAREST),(x,445))
 d.text((25,600),'同一浏览器视口与建筑机位。下排为桁架、窗梃和玻璃的局部放大。',font=font(21),fill=quiet)
 sheet.save(show/'11_不同画质对比.jpg',quality=93)
def scan(f):
 cmd=[ff,'-v','error','-threads','2','-i',str(f),'-vf','scale=128:72','-pix_fmt','gray','-f','rawvideo','-']
 raw=subprocess.check_output(cmd);a=np.frombuffer(raw,'u1').reshape(-1,72,128)
 delta=np.zeros(len(a));block=120
 for i in range(1,len(a),block):
  v=a[i:min(i+block,len(a))].astype('i2');delta[i:i+len(v)]=np.abs(v-a[i-1:i-1+len(v)]).mean(axis=(1,2))
 # Find the eight cuts between the nine tests. Decode timestamps from the recording,
 # since the linked recorder's CFR timebase can differ from the browser wall clock.
 best=None
 for period in np.arange(19.8,24.81,.04):
  for first in np.arange(20,45,.16):
   frames=((first+np.arange(8)*period)*25).astype('i4')
   if frames[-1]+12>=len(a):continue
   hits=[f-12+int(np.argmax(delta[f-12:f+13])) for f in frames];score=sum(delta[k] for k in hits)
   if best is None or score>best[0]:best=(score,hits)
 hits=np.array(best[1])/25;starts=[max(0,hits[0]-np.median(np.diff(hits))),*hits];ends=[*hits,min(len(a)/25,hits[-1]+np.median(np.diff(hits)))]
 return dict(decoded_frames=len(a),fps=25,clip_ranges=[[round(float(x),3),round(float(y),3)] for x,y in zip(starts,ends)],peak_mean_luma_change=round(float(delta.max()),3))
def compare():
 labels=['固定机位','缓慢环绕','远近缩放','沿路前进','玻璃幕墙','栏杆与桁架','水面与植被','从室外进入前厅','日光强度变化']
 files=[videos/(v+'九项连续观察.webm') for v in ['修复前','修复后']];info=[scan(f) for f in files]
 (e/'录屏逐帧索引.json').write_text(json.dumps(info,ensure_ascii=False,indent=2))
 with tempfile.TemporaryDirectory() as tmp:
  temp=Path(tmp);entries=[]
  for i,label in enumerate(labels):
   header=Image.new('RGB',(1408,56),paper);d=ImageDraw.Draw(header);d.text((20,11),'第五阶段  /  '+label,font=font(24),fill=ink);d.text((724,11),'第六阶段  /  '+label,font=font(24),fill=ink);header.save(temp/'header.png')
   args=[];rates=[]
   for f,table in zip(files,info):
    a,b=table['clip_ranges'][i];rate=(b-a)/20.5;rates.append(rate);args+=['-ss',str(a+(b-a)*.38),'-i',str(f)]
   filters=';'.join([f'[{k}:v]trim=duration={4*rates[k]},setpts=(PTS-STARTPTS)/{rates[k]},fps=25,crop=960:452:0:0,scale=704:332[v{k}]' for k in range(2)])+';[v0][v1]hstack[row];[2:v][row]vstack[v]'
   dest=temp/f'{i}.mp4';subprocess.run([ff,'-v','error','-y',*args,'-loop','1','-i',str(temp/'header.png'),'-filter_complex',filters,'-map','[v]','-t','4','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',str(dest)],check=True)
   entries.append("file '"+dest.name+"'")
  (temp/'list.txt').write_text('\n'.join(entries));subprocess.run([ff,'-v','error','-y','-f','concat','-safe','0','-i',str(temp/'list.txt'),'-c','copy','-movflags','+faststart',str(videos/'闪烁前后同步对照.mp4')],check=True)
if __name__=='__main__':
 if 'plates' in sys.argv:plates()
 if 'compare' in sys.argv:compare()
