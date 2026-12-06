"""Contact sheets and aligned before/after views. Input photos stay in the source project."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont,ImageOps
import json,subprocess,tempfile,sys,math
out=Path(__file__).resolve().parents[1];dst=out/'对照';renders=out/'渲染';before=Path(sys.argv[1]);temp=Path(tempfile.mkdtemp(prefix='shanfeng-plates-'))
assets={a['id']:a for a in json.loads((out/'资料/输入差分.json').read_text())}
ff='/System/Library/Fonts/Hiragino Sans GB.ttc'
def font(size,bold=False):return ImageFont.truetype(ff,size,index=1 if bold else 0)
paper='#f4f1e9';ink='#293832';mute='#54675f';line='#aab4a9'
def buf(w,h):im=Image.new('RGB',(w,h),paper);return im,ImageDraw.Draw(im)
def put(d,x,y,s,size=27,bold=False,color=ink):d.text((x,y),s,font=font(size,bold),fill=color,stroke_width=0)
def path(i,where=renders):return next(where.glob(f'{i:02d}_*.png'))
def photo(id):
    p=out.parent/assets[id]['file'];f=temp/(id+'.jpg')
    if not f.exists():subprocess.run(['sips','-Z','1650','-s','format','jpeg',str(p),'--out',str(f)],stdout=subprocess.DEVNULL,check=True)
    return f
def place(im,p,box,crop=False):
    raw=ImageOps.exif_transpose(Image.open(p)).convert('RGB');x,y,w,h=box
    if crop:im.paste(ImageOps.fit(raw,(w,h),method=Image.Resampling.LANCZOS),(x,y))
    else:
        raw.thumbnail((w,h),Image.Resampling.LANCZOS);im.paste(raw,(x+(w-raw.width)//2,y+(h-raw.height)//2))
cases=[
(2,'P06','山峰剧场 · 广场侧','悬挑下的玻璃入口、长窗与石墙','拆开原有实心体块，建立屋盖厚度、门洞、前厅和广场曲线石铺。'),
(14,'P44','起孟楼 · 临池视线','从公共廊道向下看泳池','原工程在这个位置只有周边楼板。新工程开出池盆，加入六道底线、池岸、端墙与绿框玻璃。'),
(15,'P43','起孟楼 · 绿色桁架','广场侧外挑玻璃体','替换主桁架的上下弦和腹杆，延伸至可辨端跨，校正端部支承。'),
(16,'P31','元培楼 · 翼间草院','从草坪侧看两翼之间的通道','依据 P28–P31 补建庭院草地与分块步道，并修订临草坪翼长带窗。'),
(17,'P36','芒种楼 · 公共入口','浅色外凸单元下方的金框门','以新门洞替换重复窗墙，增加门前铺石与上方白色折面构件。具体开间仍按照片拟合。'),
(18,'P33','谷雨楼 · 公共入口','叠层廊板下的女生公寓门','校正入口和外侧栏杆，加入青绿门框与可读铭牌；楼内止于门槛。')]
for i,ref,title,detail,desc in cases:
    im,d=buf(2700,1080);put(d,54,35,'上海中华职业技术学院   /   第三阶段实景校准',25,color=mute);put(d,54,95,title,55,True)
    d.line((54,193,2646,193),fill=line,width=2)
    for j,(label,p) in enumerate([(f'现场照片   {ref}',photo(ref)),('第二阶段   /   同机位',path(i,before)),('第三阶段   /   同机位',path(i))]):
        x=54+j*877;put(d,x,224,label,28,True);d.rectangle((x,292,x+838,788),fill='#e4e5dd');place(im,p,(x,292,838,496))
    put(d,54,842,detail,32,True);put(d,54,907,desc,27);put(d,54,1002,'两版渲染共用相机。实拍保留原画幅，用于观察对应构件。',24,color=mute)
    im.save(dst/f'{i:02d}_{title.split(" · ")[0]}_{ref}.jpg',quality=94)
im,d=buf(2560,1530);put(d,50,32,'山峰剧场   /   设计图复核',48,True);put(d,50,112,'二层平面上的排位中心，与纵剖上的舞台及屋盖标高',27,color=mute)
def drw(id):
    a=Image.open(photo(id)).convert('RGB');return a.resize((1400,round(1400*a.height/a.width)),Image.Resampling.LANCZOS)
plan=drw('P16');dp=ImageDraw.Draw(plan)
rows=json.loads((out/'资料/座区排布.json').read_text())['rows']
for j,row in enumerate(rows):
    x=27.76+j*1.09 if j<8 else 38.57+(j-8)*1.09
    for k in range(row['count']):
        y=row['first_y']+(row['last_y']-row['first_y'])*k/(row['count']-1)
        u=216+x*11.2;v=760-y*11.2;dp.ellipse((u-1.35,v-1.35,u+1.35,v+1.35),fill='#c24325')
sec=drw('P15');ds=ImageDraw.Draw(sec)
def secpt(x,z):return 266+11.2*x,554-11.2*z
dr=[(12,8.09),(12,17.91),(26.7,17.91),(26.7,11.22)]+[(x,11.22+6.68*((x-26.7)/39.5)**1.65) for x in [26.7+i*39.5/48 for i in range(49)]]+[(66.2,11.45),(81,11.45)]
ds.line([secpt(x,z) for x,z in dr],fill='#177866',width=3)
ds.line([secpt(x,z) for x,z in [(12,.15),(24.65,.15),(24.65,-1.55),(27.76,-1.55)]],fill='#cf5d3e',width=3)
for j in range(29):
    x=27.76+j*1.09 if j<8 else 38.57+(j-8)*1.09;z=-1.55+.132*j if j<8 else -.06+.218*(j-8)
    ds.line([secpt(x-.54,z),secpt(x+.55,z)],fill='#cf5d3e',width=3)
a=plan.crop((340,401,965,777));a.thumbnail((1230,758));a=a.resize((1205,725),Image.Resampling.LANCZOS);im.paste(a,(50,236))
b=sec.crop((245,333,1193,634));b=b.resize((1205,383),Image.Resampling.LANCZOS);im.paste(b,(1305,290))
put(d,50,175,'P16   /   座椅符号与模型中心',29,True);put(d,1305,175,'P15   /   屋盖、舞台及阶梯',29,True)
put(d,1305,730,'绿色为屋顶上缘，橙色为舞台面和排台。',25,color=mute);put(d,1305,783,'横向位置由 5 米图示比例尺换算。',25,color=mute)
put(d,50,1002,'前区 8 排，后区 21 排。模型共 891 把座椅，横通道后首排两端留空。',29,True)
put(d,50,1064,'红点取自模型座椅中心。已按图纸符号逐排复核，实际运营席数待核。',26,color=mute)
place(im,path(9),(1305,848,1205,633));put(d,50,1260,'纵剖核对',30,True);put(d,50,1324,'舞台塔   17.91 m       屋盖高点   17.90 m',28);put(d,50,1380,'前厅   11.45 m            西北低翼   8.09 m',28)
im.save(dst/'剧场_图纸与模型校准.jpg',quality=94)
im,d=buf(2700,1040);put(d,54,34,'山峰剧场 · 日光与蓝调',52,True);put(d,54,116,'固定相机、相同模型。天空、太阳强度与门厅模拟灯光随预设切换。',27,color=mute)
for j,(i,title) in enumerate([(2,'A   自然日光'),(10,'D   蓝调时刻')]):
    x=54+j*1320;put(d,x,193,title,31,True);place(im,path(i),(x,262,1274,716),True)
im.save(dst/'剧场_日光与蓝调.jpg',quality=94)
im,d=buf(2400,1390);put(d,46,24,'上海中华职业技术学院   /   数字校园',25,color=mute);put(d,46,73,'山峰剧场与校园公共空间',55,True);put(d,46,161,'第三阶段   ·   建筑预览',29,color=mute)
for j,(i,title) in enumerate([(2,'广场侧全景'),(9,'真实几何纵剖'),(5,'前厅折返楼梯'),(6,'观众厅'),(8,'舞台回望'),(14,'起孟楼池厅')]):
    x=46+(j%3)*782;y=238+(j//3)*574
    place(im,path(i),(x,y,744,419));put(d,x,y+441,title,32,True);put(d,x,y+492,'设计图复原' if i in (9,5,6,8) else '实景与比例校准',23,color=mute)
im.save(out/'阶段预览.jpg',quality=93)
