"""Publish appendable assets from the verified master in a disposable Blender session."""
import json,bpy
from pathlib import Path
D=Path(__file__).resolve().parents[1];out=D/'资产';scene=bpy.context.scene
# Redirect seasonal driver inputs to a small independent control scene for portable libraries.
controls=bpy.data.scenes.new('11 资产季节控制')
for key in scene.keys():
    v=scene[key]
    if isinstance(v,(bool,str,int,float)):controls[key]=v
for store in [bpy.data.materials,bpy.data.node_groups,bpy.data.objects]:
    for item in store:
        for owner in [item,getattr(item,'node_tree',None)]:
            ad=getattr(owner,'animation_data',None)
            for f in ad.drivers if ad else []:
                for v in f.driver.variables:
                    for t in v.targets:
                        if t.id==scene:t.id=controls
def write(name,ids):bpy.data.libraries.write(str(out/(name+'.blend')),set(ids),fake_user=True,compress=True)
def group(name,objects):
    c=bpy.data.collections.new(name)
    for o in objects:c.objects.link(o)
    return c
gate=list(bpy.data.collections['10 入口 · 铭牌、门卫及门禁'].objects)
for o in bpy.data.collections['11 入口与首层顶棚 · 安装构件'].objects:
    if o.name.startswith('校门'):gate.append(o)
write('校门与双语铭牌',[group('11 校门及门卫',gate)])
write('双语铭牌',[o for o in gate if any(k in o.name for k in ['墙面','外缘','背面','字槽','标志','模板','落地'])])
write('草坪与修剪草叶',[bpy.data.collections['10 草坪 · 修剪草叶实例'],bpy.data.materials['P2 草坪']])
write('朱雀河赛艇与码头',[bpy.data.collections[n] for n in ['Zhuque_RacingShell','Zhuque_Dock']])
names=['餐椅','餐桌','教学双桌','教学椅','实训工作台','阅览桌','前厅沙发','公共座椅']
write('餐厅桌椅',[bpy.data.objects[n] for n in names[:2]])
write('公共家具',[group('11 公共家具原型',[bpy.data.objects[n] for n in names])])
with bpy.data.libraries.load(str(D.parent/'Phase10/资产/厥文楼三层资产.blend')) as (src,_):cols=src.collections[:]
write('厥文楼三层资产',[bpy.data.collections[n] for n in cols if n in bpy.data.collections])
palette=json.loads((D/'实时/材质基准.json').read_text())
write('校园校准材质库',[m for m in bpy.data.materials if m.name in palette or m.name.startswith(('10 ','11 ')) or m.name in ['枫木拼板与嵌线','T3 炭灰座椅软包 · 方案色','07 餐椅黄色粉末涂层','04 · 餐厅抛光水磨石','T3 厅壁哑光灰 · 方案色']])
