from pathlib import Path
import json,html
D=Path(__file__).resolve().parents[1];P=json.loads((D/'实时/材质基准.json').read_text());ref=D/'资料'
def row(mat,status):return dict(material=mat,srgb=P.get(mat,{}).get('srgb',mat),basis=status)
fields=['外墙','结构 / 混凝土','金属','窗框','玻璃','地面','屋顶','可见室内','植物关系']
b={}
def group(name,refs,tup):
    b[name]=dict(sources=refs,roles=dict(zip(fields,[row(*r) for r in tup])))
direct='实拍支持';related='同类参照';est='暂估'
wall='P2 浅灰矿物墙面';sand='P2 教学楼砂色端墙';con='P2 清水混凝土';stone='T3 横纹浅米灰石板';al='P2 阳极氧化铝';steel='04 · 活动厅深灰钢材';green='P2 餐厅绿窗框';frame='P2 深灰窗框';roof='P2 浅灰屋面';road='P2 浅灰板铺步道';grass='P2 草坪';warm='P2 暖砂色露骨料';wood='07 白蜡木层压板';floor='04 · 餐厅抛光水磨石';track='T3 蓝绿色跑道'
def v(name,refs,codes,levels):
    group(name,refs,[(code,[direct,related,est][i]) for code,i in zip(codes,levels)])
v('元培楼','P16–20、P39、V3 连续镜头',[sand,sand,al,frame,'#C3D2CC',road,roof,wood,grass],[0,0,1,0,0,0,2,1,0])
v('思危楼','P0、P2、P31、V2 连桥与内院',[wall,con,steel,frame,'#B9CDCA','04 · 思危厅抛光石地坪',roof,wood,grass],[0,1,0,0,0,1,2,1,0])
v('起孟楼','P3、P43–48、V1 入口与池厅',[wall,con,green,green,'#AFC7C0',floor,roof,'#D8B757',grass],[0,0,0,0,0,0,2,0,0])
v('厥文楼','P1、P7、P33、上观图书馆与球场照片',[con,con,al,frame,'#BDCEC8','09 公共地面细粒石',roof,wood,track],[0,0,1,0,0,1,2,0,0])
v('炎培楼','P6、P11、P14、V1 前半程',[wall,con,al,frame,'#C2CFCA',road,roof,wood,grass],[0,1,1,0,0,0,2,2,0])
v('芒种楼','P12、P34–37，入口与阳台',[warm,con,'04 · 香槟色阳台护栏',frame,'#B9C8C1','04 · 公寓门前细缝灰石板',roof,wood,grass],[0,1,0,0,0,0,2,2,0])
v('谷雨楼','P13、P23–25、P42，外梯和正式入口',[warm,con,'04 · 香槟色阳台护栏',frame,'#BEC9C3','04 · 公寓门前细缝灰石板',roof,wood,grass],[0,0,0,0,0,0,2,1,0])
v('山峰剧场','P4、P5、P27–30，设计方工程页',[stone,con,al,frame,'#CBD3CE','P2 浅米灰水平石材',roof,'T3 炭灰座椅软包 · 方案色',grass],[0,1,1,0,0,0,1,2,0])
v('操场及体育设施','P7、P11、P21、P32',[con,con,al,frame,'#C2D2CF',track,roof,wood,grass],[1,1,1,2,2,0,2,1,0])
v('入口与校名墙','校方首页、上观双语校名近照',['#D4CFBC','#D4CFBC','#9A9FA0','#414B4D','#54635E','04 · 道路沥青','#C4C2B6','#D02435',grass],[0,0,0,0,1,0,1,0,0])
b['厥文楼']['roles']['地面']['srgb']='#AFAAA0';b['入口与校名墙']['roles']['可见室内']['basis']='标志红色嵌面；门卫室内待核'
(ref/'逐栋色彩依据.json').write_text(json.dumps(b,ensure_ascii=False,indent=1))
htmlout=['<!doctype html><html lang=zh-CN><meta charset=utf-8><meta name=viewport content="width=device-width"><title>校园材质色板</title><style>body{margin:4vw;background:#f3f0e8;color:#25382d;font:15px/1.6 system-ui,sans-serif}h1,h2{font-family:"Songti SC",serif}h1{font-size:40px}h2{margin:30px 0 0}section{border-top:1px solid #bdc2af;margin:22px 0;padding:1px 0}p{margin:5px 0}.samples{display:grid;grid-template-columns:repeat(auto-fit,minmax(106px,1fr));gap:8px}.sample{display:grid;font-size:12px}.chip{height:44px;margin:5px 0;border:1px solid #9da495}small{color:#525e52}</style><h1>校园材质色板</h1><p>色块表示展示用 sRGB 基础色或综合色样。玻璃色随透射、视角和天空变化。实拍支持表示有对应表面，同类参照表示借用相邻或同材部位，暂估表示缺少直接照片。</p>']
for name,data in b.items():
 htmlout+=['<section><h2>'+name+'</h2><p>'+data['sources']+'</p><div class=samples>']
 for field,r in data['roles'].items():
    htmlout+=[f'<div class=sample><b>{field}</b><span class=chip style="background:{r["srgb"]}"></span><span>{r["srgb"]}</span><small>{r["basis"]}</small></div>']
 htmlout+=['</div></section>']
(ref/'逐栋材质色板.html').write_text(''.join(htmlout)+'</html>')
