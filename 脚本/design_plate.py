from pathlib import Path
from PIL import Image,ImageDraw,ImageFont,ImageOps,ImageFilter
import numpy as np
D=Path(__file__).resolve().parents[1];V=D/'展示/机器人设计'
fontfile='/System/Library/Fonts/Supplemental/Songti.ttc'
def font(n):return ImageFont.truetype(fontfile,n)
out=Image.new('RGB',(1700,1160),'#f3f1e9');g=ImageDraw.Draw(out)
ink='#233e36';muted='#66766c'
def txt(x,y,s,n=25,color=ink):g.text((x,y),s,font=font(n),fill=color)
def pic(p,box):
    im=Image.open(p).convert('RGBA');im=im.crop(im.getchannel('A').getbbox());im.thumbnail((box[2],box[3]),Image.Resampling.LANCZOS);out.paste(im,(int(box[0]+(box[2]-im.width)/2),int(box[1]+box[3]-im.height)),im)
txt(78,56,'数字校园设计档案   /   校园向导',26);txt(1365,58,'ZHI–01',28);g.line((80,119,1620,119),fill='#acb3a5',width=2)
txt(80,146,'小知',88);txt(80,280,'四轮移动光学向导',34);txt(80,348,'墨绿底裙包住轮毂，白色外壳向上收拢。',26);txt(80,397,'独立光学匣容纳镜头、保护窗与两枚状态灯。',26)
txt(80,515,'传感器中心距地面',21,muted);txt(80,550,'655 mm',40)
txt(385,515,'外壳最高点',21,muted);txt(385,550,'747 mm',40)
pic(D/'实时/guide-portrait.png',(945,162,545,518))
g.line((80,710,1620,710),fill='#acb3a5',width=2)
for i,(view,title) in enumerate([('正面','正面　/　光学匣与显示窗'),('左侧','侧面　/　旋转镜座与轮组'),('后侧','后侧　/　传感器通气槽')]):
    x=80+i*530;pic(V/(view+'.png'),(x+55,742,365,285));txt(x+20,1064,title,24)
out.save(V/'小知工业设计图版.jpg',quality=94)
# Linework for the letter is extracted from the rendered product silhouette and optical edges.
im=Image.open(D/'实时/guide-portrait.png').convert('RGBA');im.thumbnail((280,300));white=Image.new('RGB',im.size,'white');white.paste(im,mask=im.getchannel('A'))
edges=np.asarray(white.convert('L').filter(ImageFilter.GaussianBlur(.65)).filter(ImageFilter.FIND_EDGES),dtype=float)
edges[[0,-1]]=0;edges[:,[0,-1]]=0
a=Image.fromarray(np.uint8(np.clip((edges-6)*4,0,230)));line=Image.new('RGBA',im.size,(49,77,62));line.putalpha(a);line.crop(line.getbbox()).save(D/'实时/guide-etching.png')
