"""Create side-by-side reviewer plates from both Blender renders and the original campus photographs."""
import json, subprocess, tempfile, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps
out=Path(__file__).resolve().parents[1];root=out.parent;dest=out/'对照';render=out/'渲染'
ff='/System/Library/Fonts/STHeiti Medium.ttc'
def font(n):return ImageFont.truetype(ff,n)
paper='#f5f3ec';ink='#203a30';muted='#5c6a61';rule='#a9b9ac'
def words(draw,pos,txt,n=28,color=ink):draw.text(pos,txt,font=font(n),fill=color)
def contain(im,im2,box,bg='#e5e7df'):
    x,y,w,h=box
    im.paste(bg,(x,y,x+w,y+h));im2=ImageOps.exif_transpose(im2).convert('RGB');scale=min(w/im2.width,h/im2.height);im2=im2.resize((round(im2.width*scale),round(im2.height*scale)),Image.Resampling.LANCZOS)
    im.paste(im2,(x+(w-im2.width)//2,y+(h-im2.height)//2))
spec={
'P02':('厥文楼','元培楼来向 · 反看体育长面','对照长檐的两端、可见柱跨和短端宽度。此角度的屋檐透视残差最大。'),
'P18':('厥文楼','炎培楼来向 · 短端与檐下','看转角两侧的窄洞、双雨水管、柱列后退和地面的材质分界。'),
'P33':('谷雨楼','女生公寓 · 入口上方五道阳台','从青灰色门口向上数平台；看浅色竖栏如何在角部回折。'),
'P35':('芒种楼','男生公寓 · 入口翼全景','看贯通上下的砂色墙垛、层层突出的折面栏板与端部窗墙。'),
'P36':('芒种楼','男生公寓 · 入口与阳台侧板','看门框相对墙垛的后退、折面两侧的细肋和门前铺地。'),
'P47':('元培楼','炎培楼来向 · 南面正视','看三层连续窗带、东端砂色墙、首层透空及门前草地。现场照片为傍晚。'),
'P48':('元培楼','炎培楼来向 · 南翼转角','看短端墙下的架空梯段、侧翼窗带尽头与相邻庭院。现场照片为傍晚。')}
def comparisons():
    sources={r['id']:root/r['file'] for r in json.loads((out/'考据/根目录素材.json').read_text())}
    fits=json.loads((out/'考据/相机拟合.json').read_text())
    with tempfile.TemporaryDirectory() as tmp:
        for k,(title,sub,note) in spec.items():
            if not (render/(k+'.png')).exists():continue
            raw=Path(tmp)/(k+'.jpg');subprocess.run(['sips','-Z','1400','-s','format','jpeg',str(sources[k]),'--out',str(raw)],check=True,stdout=subprocess.DEVNULL)
            fit=fits[k];w,h=fit['wh'];cell=1060;hh=round(cell*h/w);W=3340;H=hh+430
            im=Image.new('RGB',(W,H),paper);d=ImageDraw.Draw(im)
            words(d,(55,40),'实景校准  /  '+title,62);words(d,(57,123),k+'     '+sub,36,muted)
            d.line((56,196,W-56,196),fill=rule,width=2)
            for i,(name,file) in enumerate([('现场原片',raw),('修正前 · 第三阶段校准版',dest/'旧模型'/(k+'.png')),('修正后 · 第四阶段',render/(k+'.png'))]):
                x=55+i*1084;words(d,(x,219),name,30);contain(im,Image.open(file),(x,278,cell,hh))
            words(d,(55,hh+302),note,31)
            words(d,(55,hh+363),f"{len(fit['points'])} 处固定特征拟合   /   参考画幅 {w} × {h}   /   重投影均方根误差 {fit['rms_px']:.1f} px   /   修正前后共用模型相机，拍摄站位由画面推定",25,muted)
            im.save(dest/f'14_{k}_{title}.jpg',quality=94,subsampling=0)
def route_compare():
    a=Image.new('RGB',(2470,2080),paper);d=ImageDraw.Draw(a);words(d,(59,36),'连续实拍与建模视角',57);words(d,(60,115),'每行选取同一段行程的两个实拍时点，再与模型中对应空间对读。',30,muted)
    rows=[('V1','教学街与餐厅广场','由普通翼走到桁架正面，首层门组退在绿色弦杆后方。',27,54,'05_起孟楼与广场'),
          ('V2','思危楼公共活动厅','由玻璃入口进入，深色桁架和方凳在透过外墙的广场前形成两层。',50,62,'15_思危楼公共活动厅'),
          ('V3','元培楼宿舍侧与内院入口','临草坪的长窗、架空首层与廊内梯连续可辨；模型栏为步行来向远景。',2,11,'04_宿舍至元培楼')]
    for i,(v,t,n,t1,t2,f) in enumerate(rows):
        y=200+i*610;words(d,(60,y),v+'   '+t,39);words(d,(60,y+56),n,26,muted)
        for j,(label,fn) in enumerate([(f'现场  {t1} 秒',out/f'考据/关键帧/{v}-{t1:03}.jpg'),(f'现场  {t2} 秒',out/f'考据/关键帧/{v}-{t2:03}.jpg'),('模型  对应空间',render/(f+'.png'))]):
            x=60+j*800;contain(a,Image.open(fn),(x,y+111,770,433));words(d,(x,y+553),label,26)
    a.save(dest/'连续实拍与漫游对读.jpg',quality=93)
def interior_plates():
    items=[('P41I','起孟楼一层公共厅',out/'考据/实拍与图纸_4.jpg','以柱梁、顶面绿带、抛光地面、阶梯和凳面核对前后变化。'),('V2I','思危楼公共活动厅',out/'考据/关键帧/V2-062.jpg','以落地玻璃转角、钢桁架、座凳和地面反射核对前后变化。')]
    sources=json.loads((out/'考据/根目录素材.json').read_text())
    with tempfile.TemporaryDirectory() as tmp:
        for key,title,photo,note in items:
            if not (render/(key+'.png')).exists():continue
            if key=='P41I':
                ref=next(root/r['file'] for r in sources if r['id']=='P41');photo=Path(tmp)/'P41.jpg'
                subprocess.run(['sips','-Z','1400','-s','format','jpeg',str(ref),'--out',str(photo)],check=True,stdout=subprocess.DEVNULL)
            w,h=ImageOps.exif_transpose(Image.open(photo)).size;cell=1060;hh=round(cell*h/w)
            a=Image.new('RGB',(3340,hh+430),paper);d=ImageDraw.Draw(a);words(d,(55,40),'公共室内复核  /  '+title,62)
            words(d,(55,126),('P41  现场照片' if key=='P41I' else 'V2  实拍视频 62 秒')+'     同空间观察方向',36,muted);d.line((56,196,3280,196),fill=rule,width=2)
            for i,(label,file) in enumerate([('现场画面',photo),('修正前 · 第三阶段校准版',dest/'旧模型'/(key+'.png')),('修正后 · 第四阶段',render/(key+'.png'))]):
                x=55+i*1084;words(d,(x,219),label,30);contain(a,Image.open(file),(x,278,cell,hh))
            words(d,(55,hh+302),note,30);words(d,(55,hh+362),'实拍画面用于空间与材质核对。模型前后采用同一相机；室内站位由观察方向近似复现。',25,muted)
            a.save(dest/f'14_{key}_{title}.jpg',quality=93,subsampling=0)
def gallery():
    panels=[(p.stem,p) for p in sorted(render.glob('*.png')) if not p.stem.startswith(('P','V2I'))]
    a=Image.new('RGB',(2350,180+((len(panels)+3)//4)*383),paper);d=ImageDraw.Draw(a)
    words(d,(48,32),'上海中华职业技术学院  /  第四阶段影像索引',54);words(d,(50,109),'校园总体、步行视角、构件细部与公共空间    ·    Blender Cycles',28,muted)
    for i,(n,f) in enumerate(panels):
        x=48+(i%4)*576;y=186+(i//4)*383
        contain(a,Image.open(f),(x,y,551,310));words(d,(x,y+320),n.replace('_','  '),25)
    a.save(out/'阶段影像索引.jpg',quality=93)
if __name__=='__main__':
    comparisons()
    interior_plates()
    if (render/'15_思危楼公共活动厅.png').exists():route_compare()
    if (render/'17_起孟楼阴天光照测试.png').exists():gallery()
