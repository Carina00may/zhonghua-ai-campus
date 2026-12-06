"""Camera exposure compensation and seasonal sward material controls for the editable still setup."""
from pathlib import Path
import bpy,json
D=Path(__file__).resolve().parents[1];sc=bpy.context.scene;bpy.context.preferences.filepaths.save_version=0
daylight={'一层休闲厅':.76,'二层图书馆':1.48,'餐厅内部':.77,'思危楼活动厅':.56,'剧场观众厅':.31}
for row in json.loads((D/'实时/摄影机位.json').read_text()):
    c=bpy.data.objects['10 '+row['name']];c['摄影曝光补偿_EV']=daylight.get(row['name'],0.)
for name in ['P2 草坪']+['10 修剪草叶 '+str(i) for i in range(3)]:
    m=bpy.data.materials[name];nt=m.node_tree;bs=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED');inp=bs.inputs['Base Color'];tone=nt.nodes.new('ShaderNodeMixRGB');tone.name='休眠期叶色';tone.blend_type='MULTIPLY'
    if inp.is_linked:nt.links.new(inp.links[0].from_socket,tone.inputs[1])
    else:tone.inputs[1].default_value=inp.default_value
    tone.inputs[2].default_value=(1.45,1.09,.73,1);tone.inputs[0].default_value=0;dr=tone.inputs[0].driver_add('default_value').driver;var=dr.variables.new();var.name='season';var.targets[0].id_type='SCENE';var.targets[0].id=sc;var.targets[0].data_path='["秋色"]';dr.expression='min(1,season*1.3)';nt.links.new(tone.outputs[0],inp)
    if name!='P2 草坪':
        trans=nt.nodes.new('ShaderNodeBsdfTranslucent');nt.links.new(tone.outputs[0],trans.inputs[0]);mix=nt.nodes.new('ShaderNodeMixShader');mix.inputs[0].default_value=.23;nt.links.new(bs.outputs[0],mix.inputs[1]);nt.links.new(trans.outputs[0],mix.inputs[2]);o=next(n for n in nt.nodes if n.type=='OUTPUT_MATERIAL');nt.links.new(mix.outputs[0],o.inputs['Surface'])
text=bpy.data.texts.new('10 建筑摄影.py')
text.write("""# 在文本编辑器中运行后，用 campus_photo('二层图书馆') 切换校准机位。
import bpy,json
def campus_photo(name):
    s=bpy.context.scene
    row=next(r for r in json.loads(bpy.data.texts['10 机位参数.json'].as_string()) if r['name']==name)
    env={};exec(bpy.data.texts['07 环境预设.py'].as_string(),env)
    env['environment'](row['season'],row['hour'],row['weather'],.16)
    s.camera=bpy.data.objects['10 '+name]
    s.view_settings.exposure=.1+s.camera['摄影曝光补偿_EV']
bpy.app.driver_namespace['campus_photo']=campus_photo
""")
bpy.data.texts.new('10 机位参数.json').write((D/'实时/摄影机位.json').read_text())
# Export a self-contained material library without a link back to this scene from animation drivers.
mats=set();palette=json.loads((D/'实时/材质基准.json').read_text())
for m in list(bpy.data.materials):
    if m.name not in palette and not m.name.startswith('10 '):continue
    dup=m.copy();dup.name='材质库 · '+m.name
    if dup.node_tree and dup.node_tree.animation_data:dup.node_tree.animation_data_clear()
    mats.add(dup)
bpy.data.libraries.write(str(D/'资产/校园校准材质库.blend'),mats,fake_user=True,compress=True)
for m in mats:bpy.data.materials.remove(m)
bpy.ops.wm.save_as_mainfile(filepath=str(D/'Zhonghua_Campus_Phase10.blend'),compress=True)
