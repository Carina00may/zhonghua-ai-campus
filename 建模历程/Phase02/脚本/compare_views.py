"""Assemble reference comparisons without stretching the photographs.
python compare_views.py [--contours /path/to/outline.json]
Requires Pillow. HEIC conversion uses macOS sips. All derivatives are kept separate from originals.
"""
from pathlib import Path
from PIL import Image,ImageOps,ImageDraw,ImageFont
import json,subprocess,tempfile,argparse,math
p=argparse.ArgumentParser();p.add_argument('--contours',type=Path);args=p.parse_args()
root=Path(__file__).resolve().parents[1];dest=root/'实景对照'
files={a['id']:root.parent/a['file'] for a in json.loads((root/'数据/输入清册.json').read_text())}
fontpath='/System/Library/Fonts/STHeiti Light.ttc'
def font(s):return ImageFont.truetype(fontpath,s)
def source(code,tmp):
    p=files[code]
    if p.suffix.lower()=='.heic':
        dst=tmp/(code+'.jpg')
        subprocess.run(['sips','-Z','1800','-s','format','jpeg',str(p),'--out',str(dst)],stdout=subprocess.DEVNULL,check=True)
        p=dst
    return ImageOps.exif_transpose(Image.open(p)).convert('RGB')
rows=[
('01','元培楼','P09','05','草坪侧的翼端实墙与长边外廊','两段实体端墙与条窗转角关系已表达。临河翼分层、外梯落点及草坪边位置仍有偏差。'),
('02','思危楼','P03','R03','架空玻璃箱体与首层薄雨棚','比较四个大开间、水平楼层线和首层退进。实景里钢柱与窗框的截面差异更明显。'),
('03','起孟楼','P10','07','餐厅转角与绿色外廊','可读四层水平挑板、绿色窗框和突出桁架。池厅范围及远端廊柱跨数尚未落实。'),
('04','厥文楼','P08','08','草坪对面的长边斜柱','比较柱脚节奏、幕墙退距与薄檐。模型长边按八个 V 单元拟合，两端仍有透视和遮挡误差。'),
('05','炎培楼','P07','09','从餐厅一侧看向水平墙带','错位长窗、首层圆柱和内退已建立。实景中连续实墙的起止位置尚需逐段核准。'),
('06','芒种楼','P19','10','从公共步道看宿舍组团','模型可读暖色竖向窗框和开敞廊端。楼号对应、影像中远近两翼的归属仍待牌识。'),
('07','谷雨楼','P20','11','面向活动中心的底层院口','比较通高墙垛、白色凸窗与开放院口。近侧立面可读五层，其他楼翼仍按近似节奏处理。'),
('08','山峰剧场','P06','12','文体中心方向的剧场前厅','前厅玻璃内退，石材上部悬挑与侧翼的通长窄窗可辨。首层净高和门厅退距为估值。'),
('09','山峰剧场西北低翼','P24','R24','新增竖幅 · 后台门洞及屋面高差','低翼的两处门与后方高体量已对应。窗口、遮挡和相机站位仍影响轮廓叠合。'),
('10','草坪与元培楼','P22','R22','新增照片 · 草坪边向北偏西','右缘翼端、铺装和草坪南缘共同入镜。草坪边及坐凳的长度与落点为相对估计。'),
('11','草坪与思危楼','P26','R26','新增照片 · 草坪边向西北','活动厅位于左缘，首层雨棚和上部框格可辨。远处植栽、临时设施留待环境阶段。')
]
def panel(canvas,image,x,y,w,h):
    tile=Image.new('RGB',(w,h),'#e0ded7');im=image.copy();im.thumbnail((w,h),Image.Resampling.LANCZOS)
    tile.paste(im,((w-im.width)//2,(h-im.height)//2));canvas.paste(tile,(x,y))
with tempfile.TemporaryDirectory() as work:
    tmp=Path(work)
    for num,title,code,cam,subject,caption in rows:
        folder=dest/'参考机位' if cam.startswith('R') else root/'渲染'
        model=Image.open(next(folder.glob(cam+'_*.png')))
        ref=source(code,tmp)
        canvas=Image.new('RGB',(1920,918),'#f5f3ec');d=ImageDraw.Draw(canvas)
        d.text((46,32),title,font=font(53),fill='#202e2e')
        d.text((48,108),subject,font=font(25),fill='#52625d')
        d.line((48,162,1872,162),fill='#a5ada5',width=2)
        d.text((48,182),'现场  /  '+code,font=font(22),fill='#3a514c')
        d.text((973,182),'Blender  /  '+cam+'  近似机位',font=font(22),fill='#3a514c')
        panel(canvas,ref,48,229,897,555);panel(canvas,model,975,229,897,555)
        d.text((48,816),caption,font=font(24),fill='#293d39')
        canvas.save(dest/(num+'_'+title+'.jpg'),quality=92,subsampling=0)
    if args.contours:
        import cv2,numpy as np
        img=source('P24',tmp).resize((1080,1440),Image.Resampling.LANCZOS)
        mask=np.zeros((1440,1080),dtype=np.uint8)
        for face in json.loads(args.contours.read_text()):cv2.fillPoly(mask,[np.array(face,dtype=np.int32)],255)
        outlines,_=cv2.findContours(mask,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
        over=np.array(img);solid=mask>0;over[solid]=over[solid]*.92+np.array([38,166,144])*.08
        cv2.drawContours(over,outlines,-1,(33,171,145),4)
        plate=Image.new('RGB',(1080,1552),'#f5f3ec');plate.paste(Image.fromarray(over),(0,0))
        d=ImageDraw.Draw(plate);d.text((28,1462),'山峰剧场  /  P24    青线为模型投影外轮廓',font=font(29),fill='#253934')
        d.text((28,1510),'原照片画幅 · 近似站位 · 未对轮廓进行形变配准',font=font(20),fill='#53645e')
        plate.save(dest/'12_剧场轮廓叠加.jpg',quality=92)
