"""Generate photographic comparison plates without perspective warping or resampling the source files."""
from pathlib import Path
from PIL import Image, ImageOps,ImageDraw,ImageFont
import json,tempfile,subprocess
out=Path(__file__).resolve().parents[1];root=out.parent;dest=out/'对照';dest.mkdir(exist_ok=True)
font='/System/Library/Fonts/STHeiti Medium.ttc'
def text(d,x,y,t,size,col='#1d3029'):d.text((x,y),t,font=ImageFont.truetype(font,size),fill=col)
def fit(canvas,f,box):
    x,y,w,h=box
    with Image.open(f) as im:
        im=ImageOps.exif_transpose(im).convert('RGB');im.thumbnail((w,h),Image.Resampling.LANCZOS);canvas.paste(im,(x+(w-im.width)//2,y+(h-im.height)//2))
def shot(key):return next((out/'渲染').glob(key+'_*.png'))
refs={r['id']:root/r['file'] for r in json.loads((root/'Phase04/考据/根目录素材.json').read_text())}
spec=[
 ('01','厥文楼长檐','P02','P02','10','相机移至较高视点，保留靠近元培楼的站位约束。对读近端落水管、长檐收束和跑道边缘。'),
 ('02','芒种楼入口铺装','P35','P35','11B','观察右下角。两栋公寓前场的石板曾彼此重叠；第五阶段将外轮廓求并，门前铺装现在连续。'),
 ('03','元培楼南廊','P47','P47','22','现场为低照度照片。比较首层格栅和楼板带；蓝调灯光按南廊已有开间分组，亮度为模拟值。'),
 ('04','起孟楼钢架','P43','05_起孟楼与广场','08','照片与模型取景方向不同。观察六根斜腹杆、端部斜腿、普通翼与钢架的交接，以及门组退进。'),
 ('05','剧场悬挑入口','P06','06_山峰剧场前场','12','对读浅色横纹石面、挑檐底面和首层玻璃。第五阶段采用低角度自然光。'),
 ('06','餐厅公共厅','P41','15B_起孟楼一层公共厅','19','现场与模型站位不同。观察吊顶绿线、池厅方向、灰色地坪和公共长凳。'),
 ('07','校园东南鸟瞰','MAP','01_校园东南鸟瞰','03','地图用于总图朝向和建筑群邻接复核；两版模型使用同一鸟瞰相机。'),
 ('08','思危楼活动厅','V2','V2I','24','实拍视频第59秒。观察方凳、钢构顶棚与深灰地坪；三者保留各自原有画幅。')]
with tempfile.TemporaryDirectory() as tmp:
 for num,title,ref,old,new,note in spec:
    f=refs[ref] if ref!='V2' else out/'考据/V2-59.jpg'
    if f.suffix.lower()=='.heic':
        jpg=Path(tmp)/(ref+'.jpg');subprocess.run(['sips','-Z','1500','-s','format','jpeg',str(f),'--out',str(jpg)],stdout=subprocess.DEVNULL,check=True);f=jpg
    w=940;h=840 if ref=='P35' else 610;im=Image.new('RGB',(2960,h+302),'#eeeae2');d=ImageDraw.Draw(im)
    text(d,58,33,title,58);text(d,59,120,note,28)
    for i,(label,file) in enumerate([(ref+'  参照资料',f),('第四阶段',root/'Phase04/渲染'/(old+'.png')),('第五阶段',shot(new))]):
        x=58+i*956;text(d,x,199,label,30);fit(im,file,(x,256,w,h))
    im.save(dest/(num+'_'+title+'.jpg'),quality=94)
def gallery():
    files=sorted((out/'渲染').glob('*.png'));w,h=424,278;im=Image.new('RGB',(w*4+88,145+((len(files)+3)//4)*h),'#f3efe7');d=ImageDraw.Draw(im)
    text(d,40,25,'上海中华职业技术学院',46);text(d,42,89,'第五阶段   /   建筑、光照与环境',26,'#4d6357')
    for i,p in enumerate(files):
        x=42+i%4*w;y=148+i//4*h;fit(im,p,(x,y,w-13,226));text(d,x,y+231,p.stem.replace('_','   '),22)
    im.save(out/'第五阶段影像索引.jpg',quality=94)
gallery()
