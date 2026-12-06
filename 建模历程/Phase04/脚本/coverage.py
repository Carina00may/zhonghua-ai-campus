"""Write an evidence-to-place cross-reference and a north-up coverage map (Pillow)."""
from pathlib import Path
import json, re, hashlib
from PIL import Image, ImageDraw, ImageFont
out=Path(__file__).resolve().parents[1];root=out.parent;dest=out/'考据'
places=['元培楼','思危楼','起孟楼','厥文楼','炎培楼','芒种楼','谷雨楼','山峰剧场','操场','中央草坪','教学街与广场','滨河与桥梁','西段公寓']
rows=[
('2,10,11','草坪尽端的双体量、树列和近侧步道'),('4,9,11','清水端墙、两侧斜撑、运动场边界'),('2,6,10','玻璃厅、宿舍背景与步行来向'),('3,7,11','院内回望的谷雨楼边框、餐厅普通翼'),('8,4,11','文体中心来向的剧场悬挑和前场'),('8,11','前场扇弧石铺、树穴与悬挑底面'),('5,3,11','炎培楼水平实墙、餐厅角部与楼间通道'),('4,5,9,11','厥文楼斜柱列、场边高灯与树带'),('1,2,10','草坪边缘与元培楼端部遮挡'),('3,5,8,11','餐厅绿色挑体与普通翼、前场转弯'),('6,2,7,10','宿舍长立面与草带尽端'),('5,1,11','炎培楼横带和教学街入口方向'),('7','院内开间、阳台与窗后退'),('8','剧场建筑图纸，平面与坐席排布'),('8','剧场建筑图纸，台口、观众厅与剖面关系'),('8','剧场建筑图纸，墙体、平面动线与舞台'),('2,7,11','思危楼体量、谷雨楼背景和其间通道'),('4,5,9,11','临短端可见窄口、雨水管、树池、弧形铺装'),('6,10','宿舍上部开间与草坪灯'),('7,11','外侧楼梯与沿楼步道'),('9,5','跑道、草地、场边种植带'),('1,10,11','元培楼来向、草地边界与坐凳'),('9,4','跑道和文体中心相对方位'),('8,11','剧场西北低翼及墙体折线'),('9,4,11','跑道、球门、场灯与前景两组红色管件'),('10,2','草地尽端、低植被、活动中心背景'),('7,3,11','从餐厅方向可见的宿舍外楼梯'),('1,10','宿舍侧柱廊、内退门组和前场'),('1','可见柱跨、楼梯和内庭连通'),('1,10','砂色端墙与长翼窗带衔接'),('1,10,11','翼间草带、弯道、入口和字牌'),('7,3,11','外梯、沿楼小路与侧翼转角'),('7,11','入口上叠阳台、金色栏杆、门槛与检修盖'),('1,6,10','宿舍来向、草坪和元培两翼展开关系'),('6,10,11','男生公寓入口翼，阳台凸出、地面箭头'),('6,11','折面栏板回折与墙垛、入口铭牌和铺装'),('6,10','沿宿舍接到中央草地的路径'),('10','围合草地、近处草本与围栏'),('1,10','宿舍侧低中段和两端墙体'),('10','与 P38 同一文件内容，保留两个原始标注'),('3','公共厅长凳、浅色地面和吊顶绿色分带'),('3,11','玻璃门组、外部钢架下弦和广场'),('3,11','三组绿色 V 撑及与普通立面的交接'),('3','泳池水面、围护、顶面与观察方向'),('3','池边廊桥、栏板和泳池的高差'),('3,11','挑体端脚、横杆与临广场翼'),('1,5,11','自炎培楼看向元培南面，三道窗带、通透首层与东端实墙'),('1,5,11','相邻短端的架空开口、内梯和门前草带')]
def parse(p):return [places[int(k)-1] for k in p.split(',')]
def frame(v,t):
    if v=='V1':
        if t<23:return '5,3,11','炎培楼横带与餐厅前树列、铺装'
        if t<62:return '3,5,11','沿广场从普通翼转向绿桁架和门组'
        if t<83:return '5,3,8,11','离开桁架后沿炎培楼回望剧场'
        if t<107:return '8,4,11','剧场低翼、路面与背景斜撑在转角依次出现'
        if t<134:return '5,4,11','架空入口与通向文体中心的间隙'
        return '5','进入通高公共门厅，木色楼梯、柱列与天窗'
    if v=='V2':
        if t<19:return '2,10','外梯在玻璃连桥下方，草坪位于桥外'
        if t<35:return '2,11','穿过悬挑下缘，门厅幕墙出现在正前'
        if t<48:return '2,5,11','转向玻璃入口，炎培楼横带出现在对侧'
        return '2,11','门厅字样、裸露钢桁架、方凳及透过窗的广场'
    if t<18:return '1,10','从砂色低翼走近柱廊，与宿舍侧入口对应'
    if t<33:return '1','廊内上梯、下沉梯井、网栏和内院入口'
    if t<75:return '1,10','庭院玻璃、草地弯道和四周建筑连续出现'
    if t<93:return '1','从内院转入架空通道，外部树篱重新入镜'
    if t<145:return '1,11','沿外侧步道到外梯和平台，穿过楼体另一端'
    return '1,4,9,11','可见外廊、扶手和端部；末段背景为文体中心方向'
records=json.loads((dest/'根目录素材.json').read_text());lines=['# 本地素材逐件覆盖','', '以画面主体、背景与可辨认的公共空间登记。覆盖图上的编号标在被观察区域；路线来自模型。每段时间均为原 MOV 的秒数。','', '| 素材 | 建筑及空间 | 可复核内容 | 项目原件 |','|---|---|---|---|']
zones={n:[] for n in places};evidence=[]
for r in records:
    key=r['id'];src=root/r['file'];r['sha256']=hashlib.sha256(src.read_bytes()).hexdigest()
    if key.startswith('P'):
        grp,obs=rows[int(key[1:])-1];names=parse(grp)
    elif key in ('G01','MAP'):
        names=places;obs='规划轮廓、轴线与设计楼号' if key=='G01' else '校内实际可见的建筑足迹、草坪、跑道、河道和桥头'
    else:continue
    evidence.append((key,names,obs))
    if key.startswith('P'):
        for n in names:zones[n].append(key)
    lines.append(f"| {key} | {'、'.join(names)} | {obs} | [{src.name}](../../{src.name}) |")
for f in sorted((dest/'关键帧').glob('*.jpg')):
    v,t=f.stem.split('-');grp,obs=frame(v,int(t));ns=parse(grp);evidence.append((f.stem,ns,obs))
    for n in ns:
        if v not in zones[n]:zones[n].append(v)
    lines.append(f"| {f.stem} | {'、'.join(ns)} | {obs} | [画面](关键帧/{f.name}) |")
lines+=['','## 旧阶段对照与已抽取画面','','历史对照用于定位旧版失真和已认可修正。重复的历史帧按同一段原片归并。','']
for fr in sorted([f for p in ['Phase01','Phase02','Phase03'] for f in (root/p).rglob('*.jpg') if ('对照' in str(f) or '关键帧' in str(f))]):
    m=re.match(r'(V[123]|W12)-(\d+)$',fr.stem)
    title=fr.stem
    if m and m[1].startswith('V'):grp,obs=frame(m[1],int(m[2]));title+=' · '+'、'.join(parse(grp))+' · '+obs
    elif m:title+=' · 区融媒体开放日，航拍／连桥或活动镜头，按原页时间码索引'
    lines.append(f'- [{title}](../../{fr.relative_to(root)})')
(dest/'素材逐件覆盖.md').write_text('\n'.join(lines)+'\n');(dest/'根目录素材.json').write_text(json.dumps(records,ensure_ascii=False,indent=2));(dest/'画面对应.json').write_text(json.dumps(evidence,ensure_ascii=False,indent=2))
d=json.loads((root/'Phase01/数据/campus.json').read_text());im=Image.new('RGB',(2240,1610),'#f7f5ef');pen=ImageDraw.Draw(im)
def font(px):return ImageFont.truetype('/System/Library/Fonts/STHeiti Medium.ttc',px)
def label(x,y,t,size,col='#23372e'):pen.text((x,y),t,font=font(size),fill=col)
label(75,42,'上海中华职业技术学院  /  实景素材覆盖图',51);label(78,118,'本地照片、剧场图纸与三段实拍视频     ·     北向朝上     ·     按被观察区域归档',26,'#5d7067')
def xy(p):return (790+p[0]*2.03,575-p[1]*2.03)
pen.polygon([xy(p) for p in d['boundary_m']],fill='#e0e5d9',outline='#8b9c8e',width=3)
pen.line([xy((-308,171)),xy((310,116))],fill='#86afb1',width=50)
for a in d['assets']:
    if a['id'].startswith('ZHC-P') and a['id']!='ZHC-P15':continue
    for poly in a['footprints_m']:pen.polygon([xy(p) for p in poly],fill='#a8b8a6',outline='#6e8273',width=2)
    for poly in a.get('courtyards_m',[]):pen.polygon([xy(p) for p in poly],fill='#e0e5d9')
for a in d['road_axes']:pen.line([xy(p) for p in a['points_m']],fill='#f9f5e7',width=5)
route=(out/'实时/walks.json')
if route.exists():
    for a in json.loads(route.read_text()):pen.line([xy((v[0],-v[2])) for v in a['points']],fill='#ac7051',width=3)
for i,p in enumerate([a['origin_m'] for a in d['assets'][:9]]+[(-50,72),(-36,-9),(230,129),(-205,73)],1):
    x,y=xy(p);pen.ellipse((x-18,y-18,x+18,y+18),fill='#245748');pen.text((x,y),str(i),anchor='mm',font=font(21),fill='white')
label(113,230,'北 ↑',25);label(78,1050,'绿色编号为画面所指地点，赭线为模型内的连续校验路线。',24)
label(78,1100,'G01   规划公示图     /     MAP   校园鸟瞰底图',26)
label(78,1160,'V1   教学街 — 起孟楼 — 剧场转角 — 炎培楼门厅',24);label(78,1210,'V2   思危楼外梯 — 玻璃连桥 — 公共活动厅',24);label(78,1260,'V3   元培楼柱廊 — 内院 — 外部步道与楼梯',24)
label(78,1380,'P14–P16 为剧场建筑图纸；P38 与 P40 原片相同。',22,'#5d7067');label(78,1420,'校园轮廓采用模型局部坐标。右侧按场所列出实拍及图纸编号。',22,'#5d7067')
x=1510
for n,inc in enumerate(places):
    y=205+n*100;label(x,y,f'{n+1:02d}   {inc}',29);vals=zones[inc] or ['W12 航拍、MAP']
    vals=[v.replace('P','') if v.startswith('P') else v for v in vals];chunks=[vals[j:j+11] for j in range(0,len(vals),11)]
    for j,sl in enumerate(chunks):label(x,y+36+j*21,'  '.join(sl),18,'#5e6b62')
im.save(dest/'素材覆盖图.jpg',quality=94)
