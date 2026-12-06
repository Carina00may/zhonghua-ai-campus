"""Sample identified surfaces in local photographs and keep display observations separate from rendering parameters."""
from pathlib import Path
import json,sys
import numpy as np
from PIL import Image,ImageDraw,ImageFont
out=Path(__file__).resolve().parents[1]; raw=Path(sys.argv[1]) if len(sys.argv)>1 else out/'资料/取样底片'
# Centres and half-widths are normalized in the referenced photograph.
groups={
 '元培砂骨料':[('p18',.46,.48,.012),('p16',.16,.47,.018),('V3_141',.77,.44,.06)],
 '厥文混凝土':[('p1',.77,.50,.026),('p33',.46,.62,.035),('w089',.32,.60,.009)],
 '起孟绿钢':[('p44',.82,.48,.013),('p45',.77,.44,.012),('V1_053',.55,.535,.014)],
 '思危灰铝':[('p2',.60,.35,.015),('p31',.42,.35,.012),('V2_029',.67,.64,.013)],
 '炎培矿物墙':[('p14',.53,.43,.024),('p6',.71,.36,.015),('V1_013',.26,.45,.025)],
 '公寓暖骨料':[('p25',.54,.47,.015),('p42',.43,.45,.013),('p34',.47,.56,.017)],
 '剧场石材':[('p5',.45,.48,.044),('p4',.52,.40,.029),('V1_101',.62,.45,.04)],
 '操场跑道':[('p7',.38,.89,.03),('w089',.49,.85,.023),('p11',.71,.54,.018)],
 '步道石板':[('p36',.62,.80,.042),('p40',.46,.82,.06),('p16',.78,.77,.035)],
 '休眠草坪':[('p39',.40,.81,.10),('p26',.22,.87,.045),('p40',.79,.64,.012)],
 '生长季草坪':[('w092',.76,.73,.035),('w103',.63,.66,.034),('V3_037',.47,.76,.04)],
 '朱雀河水':[('w046',.66,.81,.025),('w018',.37,.54,.018)],
 '入口墙面':[('w055',.61,.72,.025),('hero0',.62,.80,.012),('w039',.79,.56,.035)],
 '教室与馆内木面':[('w061',.32,.57,.013),('w071',.68,.76,.018),('w034',.62,.70,.012)],
 '邻楼窗玻璃':[('p18',.66,.33,.015),('p3',.64,.48,.015),('p42',.73,.37,.010)],
 '路面及门前沥青':[('hero0',.49,.94,.048),('p36',.38,.87,.027)],
}
def file(k):
 if k.startswith('V'):return out/'资料/实拍帧'/(k+'.jpg')
 return raw/(k+'.jpg')
obs={}
for group,rois in groups.items():
 samples=[]
 for k,x,y,r in rois:
  im=np.asarray(Image.open(file(k)).convert('RGB'),dtype=float)/255;h,w=im.shape[:2]
  # Cap the correction to avoid neutralizing colored subjects. Exposure of the camera is unknown.
  n=im[::8,::8].reshape(-1,3);v=n.mean(1);ch=n.max(1)-n.min(1);neutrals=n[(v>.30)&(v<.87)&(ch<.088)]
  gray=np.median(neutrals,0) if len(neutrals)>12 else np.ones(3);gain=np.clip(gray.mean()/np.maximum(gray,.01),.94,1.06)
  patch=im[int(h*(y-r)):int(h*(y+r))+1,int(w*(x-r)):int(w*(x+r))+1];med=np.median(patch.reshape(-1,3),0)
  samples.append(dict(source=k,region=[x,y,r],raw=(med*255).round().astype(int).tolist(),neutralGain=gain.round(4).tolist(),corrected=np.minimum(255,255*med*gain).round().astype(int).tolist()))
 obs[group]=samples
# Target lightness and chroma are selected by surface class. RGB reflectance cannot be measured from an uncalibrated JPEG.
definitions=[
 ('P2 教学楼砂色端墙','元培砂骨料','B6A690',.72,.03),('P2 暖砂色露骨料','公寓暖骨料','AA9987',.77,.02),('P2 清水混凝土','厥文混凝土','CCC9C0',.78,0),('T3 哑光混凝土','厥文混凝土','C6C4BB',.76,0),('P2 餐厅绿窗框','起孟绿钢','34765A',.46,.11),('07 餐桌绿脚','起孟绿钢','47876C',.53,.12),('04 · 活动厅深灰钢材','思危灰铝','657173',.44,.55),('P2 阳极氧化铝','思危灰铝','A7ACAA',.38,.72),('P2 深灰窗框','思危灰铝','535C60',.48,.52),('P2 浅灰矿物墙面','炎培矿物墙','D4D1CA',.79,.01),('T3 横纹浅米灰石板','剧场石材','C7C1B6',.66,.01),('P2 浅米灰水平石材','剧场石材','C3BDB2',.71,0),('T3 蓝绿色跑道','操场跑道','637679',.91,0),('P2 浅灰板铺步道','步道石板','BAB9B0',.77,0),('04 · 公寓门前细缝灰石板','步道石板','AEAFA7',.78,.01),('P2 广场灰砖','步道石板','A9A9A3',.82,0),('04 · 道路沥青','路面及门前沥青','777A79',.88,0),('P2 草坪','生长季草坪','848D5C',.94,0),('04 · 秋草与裸土','休眠草坪','A39766',.97,0),('04 · 朱雀河浅波','朱雀河水','64766A',.20,.16),('P2 浅灰屋面','炎培矿物墙','BEBFB7',.82,.03),('04 · 灰褐树皮','公寓暖骨料','726C5C',.94,0),('04 · 香槟色阳台护栏','公寓暖骨料','AF9C79',.46,.55),('T3 炭灰座椅软包 · 方案色','思危灰铝','4C5352',.96,0),('07 白蜡木层压板','教室与馆内木面','CBB28E',.57,.01),('04 · 餐厅抛光水磨石','步道石板','B7B4AB',.34,.02),('04 · 思危厅抛光石地坪','步道石板','AFB0AA',.42,.01)]
palette={}
for mat,g,h,rough,metal in definitions:
 rgb=np.array([int(h[i:i+2],16) for i in (0,2,4)],dtype=float);m=np.median([x['corrected'] for x in obs[g]],0);m=m*(rgb.mean()/max(1,m.mean()))
 rgb=np.clip(.86*rgb+.14*m,0,255).round().astype(int)
 palette[mat]={'srgb':'#'+''.join(f'{v:02X}' for v in rgb),'roughness':rough,'metalness':metal,'observations':g}
(out/'实时/材质基准.json').write_text(json.dumps(palette,ensure_ascii=False,indent=1))
(out/'资料/实拍色样.json').write_text(json.dumps(obs,ensure_ascii=False,indent=1))
labels={'元培楼':'元培砂骨料','思危楼':'思危灰铝','起孟楼':'起孟绿钢','厥文楼':'厥文混凝土','炎培楼':'炎培矿物墙','芒种楼':'公寓暖骨料','谷雨楼':'公寓暖骨料','山峰剧场':'剧场石材','西段公寓乙':'公寓暖骨料','操场':'操场跑道','校门':'入口墙面','元培楼草坪':'休眠草坪','朱雀河':'朱雀河水','道路':'步道石板'}
s=Image.new('RGB',(980,68+len(labels)*47),'#f4f1e7');d=ImageDraw.Draw(s);font=ImageFont.truetype('/System/Library/Fonts/STHeiti Medium.ttc',19)
d.text((19,18),'校园实拍色样  /  同类表面的不同光线',font=font,fill='#233c32')
for i,(l,g) in enumerate(labels.items()):
 y=62+i*47;d.text((20,y),l,font=font,fill='#233c32')
 for j,v in enumerate(obs[g]):
  x=195+j*249;d.rectangle((x,y,x+102,y+30),fill=tuple(v['corrected']));d.text((x+110,y+3),v['source'],fill='#233c32',font=font)
s.save(out/'资料/校园实景色卡.jpg',quality=93)
