"""Editable wind and autumn tint for shared tree prototypes, stationary at the reference setting."""
import bpy,math
from pathlib import Path
from mathutils import Vector
out=Path(__file__).resolve().parents[1];s=bpy.context.scene
s['风力']=0.;s['秋色']=0.
for key in ('风力','秋色'):s.id_properties_ui(key).update(min=0.,max=1.,soft_min=0.,soft_max=1.)
def controlled(socket,path,key,expr):
    fc=socket.driver_add(path);d=fc.driver;v=d.variables.new();v.name='amount';v.targets[0].id_type='SCENE';v.targets[0].id=s;v.targets[0].data_path='["'+key+'"]';d.expression=expr
for i,me in enumerate(sorted((m for m in bpy.data.meshes if m.name.startswith('落叶乔木') and '近景' in m.name),key=lambda x:x.name)):
    ob=next((o for o in s.objects if o.type=='MESH' and o.data==me),None)
    if not ob:continue
    ob.shape_key_add(name='实拍静态');sk=ob.shape_key_add(name='枝梢顺风偏转')
    for v,p in zip(me.vertices,sk.data):
        z=max(0,v.co.z-.22);p.co=v.co+Vector((z*z*.065,z*z*.015,0))
    controlled(sk,'value','风力',f'amount*(0.5+0.5*sin(frame*0.065+{i:.1f}))')
for m in bpy.data.materials:
    if '叶色' not in m.name:continue
    nt=m.node_tree;b=nt.nodes.get('Principled BSDF')
    if not b:continue
    mx=nt.nodes.new('ShaderNodeMixRGB');mx.label='秋色控制';mx.location=(-150,160);mx.inputs[0].default_value=0.;mx.inputs[1].default_value=b.inputs[0].default_value;mx.inputs[2].default_value=(.31,.20,.061,1)
    controlled(mx.inputs[0],'default_value','秋色','amount')
    nt.links.new(mx.outputs[0],b.inputs[0])
    for tr in [n for n in nt.nodes if n.type=='BSDF_TRANSLUCENT']:nt.links.new(mx.outputs[0],tr.inputs[0])
# Keep the reproduction pose for presentation and the opening daylight throughout the shot sequence.
owners=[s.world.node_tree]+[o for o in s.objects if o.type=='LIGHT']+[o.data for o in s.objects if o.type=='LIGHT']
for owner in owners:
    an=owner.animation_data
    if an and an.action:
        for fc in an.action.fcurves:
            val=fc.evaluate(1);k=fc.keyframe_points.insert(6001,val);k.interpolation='CONSTANT'
s.frame_set(1);bpy.context.preferences.filepaths.save_version=0
# Libraries stay portable without a cross-file driver to this campus Scene.
# The static asset library carries the same still pose; animated controls live in the high-detail source.
bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath,compress=True)
