"""Build contact plates from captured camera pairs, and measure registered low-frequency display colour."""
import json,sys,html,math
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw,ImageOps,ImageFont
D=Path(__file__).resolve().parents[1];dir=D/'展示';DST=dir/'四向对照';DST.mkdir(exist_ok=True);refdir=D/'资料/对照参考';refdir.mkdir(exist_ok=True)
v=json.loads((D/'实时/摄影机位.json').read_text());sources={a['id']:a for a in json.loads((D/'资料/网页实访.json').read_text())}
local=json.loads((D/'资料/本地素材索引.json').read_text())['照片'];manifest={}
if len(sys.argv)>1:
    tmp=Path(sys.argv[1]);web={f"w{a['id']:03d}":a for a in json.loads((tmp/'photos.json').read_text())}
    for row in v:
        k=row['ref']
        if k in manifest:continue
        ref=tmp/('sign.jpg' if k=='w055' else k+'.jpg')
        if k.startswith('V'):
            ref=D/'资料/实拍帧'/(k+'.jpg');desc='用户实拍 · 思诚楼实地拍摄视频.MOV · 61 秒';url=None
        elif k.startswith('p'):desc='用户实拍或图纸 · '+local[k];url=None
        elif k=='hero0':desc='上海中华职业技术学院 · 官网建成校门全景';url=sources['W04']['url']
        else:
            item=web[k];page=sources[item['page']];desc={'摄影':'上观号 · 校园建筑摄影','新闻二区':'上观号 · 校园建筑报道','S01':'上海中华职业技术学院招生网','W05':'校方 · 校园生活','社团活动':'校方 · 社团活动','校区区位':'校方 · 校园区位'}.get(item['page'],item['page']);url=page['url']
        im=Image.open(ref).convert('RGB');im.thumbnail((800,610));im.save(refdir/(k+'.jpg'),quality=89)
        manifest[k]=dict(caption=desc,url=url,photo=web.get(k,{}).get('url','https://www.shzhc.edu.cn/upload/2025-12/176481628666640200.jpg' if k=='hero0' else None))
    (refdir/'索引.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=1))
else:manifest=json.loads((refdir/'索引.json').read_text())
fontpath='/System/Library/Fonts/STHeiti Medium.ttc'
font=lambda n:ImageFont.truetype(fontpath,n)
header=font(33);label=font(21);body=font(16);results=[];gallery=[]
def metric(pic):
    im=Image.open(pic).convert('RGB').resize((64,36),Image.Resampling.BOX);rgb=np.asarray(im,dtype=float)[5:35,2:62]/255
    lin=np.where(rgb<=.04045,rgb/12.92,((rgb+.055)/1.055)**2.4)
    xyz=lin@np.array([[.4124564,.2126729,.0193339],[.3575761,.7151522,.119192],[.1804375,.072175,.9503041]])/np.array([.95047,1,1.08883])
    f=np.where(xyz>(6/29)**3,np.cbrt(xyz),xyz/(3*(6/29)**2)+4/29)
    return np.stack([116*f[:,:,1]-16,500*(f[:,:,0]-f[:,:,1]),200*(f[:,:,1]-f[:,:,2])],axis=-1)
for i,row in enumerate(v):
    n=row['name'];k=row['ref'];meta=manifest[k];ps=[refdir/(k+'.jpg'),dir/'Blender'/(n+'.jpg'),dir/'修改前'/(n+'.jpg'),dir/'修改后'/(n+'.jpg')]
    if not all(p.exists() for p in ps):continue
    for p in ps:
        with Image.open(p) as im:im.verify()
    plate=Image.new('RGB',(1472,966),'#F2F0E9');ink='#1D3029';d=ImageDraw.Draw(plate);d.text((28,11),n,font=header,fill=ink)
    d.text((700,23),f"{row['season']}   /   {row['weather']}   /   {row['hour']:.2f} h   /   垂直视场 {row['fov']}°",font=body,fill=ink)
    for j,(p,cap) in enumerate(zip(ps,['A   实景依据','B   Blender · Cycles','C   第九阶段实机','D   第十阶段实机'])):
        x=28+720*(j%2);y=62+438*(j//2);d.text((x,y),cap,font=label,fill=ink);d.rectangle((x,y+31,x+695,y+421),fill='#D6D7D0')
        with Image.open(p) as im:
            a=ImageOps.contain(im.convert('RGB'),(696,391));plate.paste(a,(x+(696-a.width)//2,y+31+(391-a.height)//2))
    d.text((28,940),(meta['caption']+'    '+row['note'])[:86],font=body,fill=ink)
    file=f'{i+1:02d}_{n}.jpg';plate.save(DST/file,quality=91)
    B,C,F=[metric(x) for x in ps[1:]];before=float(np.median(np.linalg.norm(B-C,axis=2)));after=float(np.median(np.linalg.norm(B-F,axis=2)))
    results.append(dict(场景=n,优化前中位色差=round(before,2),优化后中位色差=round(after,2),中位亮度差_L星=[round(float(np.median(x[:,:,0]-B[:,:,0])),2) for x in (C,F)]))
    gallery.append(dict(name=n,picture='四向对照/'+file,images=[str(p.relative_to(D)) for p in ps],credit=meta['caption'],url=meta['url'],note=row['note'],alt=row['at'],eye=row['eye'],fov=row['fov']))
(D/'核验/同机位画面色差.json').write_text(json.dumps(results,ensure_ascii=False,indent=1))
if len(gallery)!=len(v):print('pending',len(v)-len(gallery))
page='''<!DOCTYPE html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>校园实景与实时画质对照</title><style>
*{box-sizing:border-box}body{margin:0;background:#f1efe8;color:#18372d;font:15px/1.6 system-ui,"PingFang SC",sans-serif}main{max-width:1340px;margin:auto;padding:28px clamp(14px,3.5vw,60px)}h1{font:500 clamp(27px,4vw,50px)/1.2 "Songti SC",serif;margin:0 0 26px}.controls{display:flex;align-items:center;gap:12px;flex-wrap:wrap;border-block:1px solid #bfc6b9;padding:12px 0}button,select,a{color:inherit}button,select{background:#faf9f4;border:1px solid #adb9ad;padding:8px 12px;border-radius:3px;font:inherit}button{cursor:pointer}figure{margin:17px 0}img{width:100%;display:block}p{margin:4px 0}.links{display:flex;flex-wrap:wrap;gap:22px;margin:12px 0}summary{cursor:pointer}</style><main><h1>校园实景与实时画质对照</h1><div class="controls"><button id="prev">上一组</button><label>观察机位　<select id="choice"></select></label><button id="next">下一组</button><output id="count"></output></div><figure><a id="large"><img id="plate" alt=""></a></figure><div class="links" id="files"></div><p id="credit"></p><p id="note"></p><details><summary>机位与比较方法</summary><p id="pose"></p><p>三张模型画面使用相同的位置、方向和垂直视场。实拍多数没有标定数据，角度、照度和季节只能近似。原图比例得到保留。</p></details></main><script>const items=ITEMS;const $=s=>document.getElementById(s);for(const [i,r] of items.entries())$('choice').add(new Option(r.name,i));function show(i){i=(i+items.length)%items.length;const r=items[i];$('choice').value=i;$('count').textContent=(i+1)+' / '+items.length;$('plate').src=$('large').href=r.picture;$('plate').alt=r.name+'四向对照';$('files').replaceChildren();r.images.forEach((x,j)=>{const a=document.createElement('a');a.href='../'+x;a.textContent=['实景原比例缩图','Blender 渲染','优化前截图','优化后截图'][j];$('files').append(a)});$('credit').replaceChildren(document.createTextNode(r.credit+'　'));if(r.url){const a=document.createElement('a');a.href=r.url;a.textContent='来源页面';$('credit').append(a)}$('note').textContent=r.note;$('pose').textContent='视点 '+r.eye.join(', ')+' m　目标 '+r.alt.join(', ')+' m　垂直视场 '+r.fov+'°';location.hash=String(i+1)}$('choice').onchange=e=>show(+e.target.value);$('prev').onclick=()=>show(+$('choice').value-1);$('next').onclick=()=>show(+$('choice').value+1);show(Math.max(0,Number(location.hash.slice(1)||1)-1))</script></html>'''
(dir/'画质对照.html').write_text(page.replace('ITEMS',json.dumps(gallery,ensure_ascii=False)))
