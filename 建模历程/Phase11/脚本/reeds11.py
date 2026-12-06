"""Fold the five-vertex legacy reed cards around their original stems. The berth gap and root coordinates are preserved."""
import bpy,math,random
from pathlib import Path
from mathutils import Vector
D=Path(__file__).resolve().parents[1];o=bpy.data.objects['朱雀河低岸草丛'];old=o.data
if len(old.vertices)!=37520:raise RuntimeError('Run after refine11, before the reed update.')
tint=old.color_attributes['Tint'];verts=[];faces=[];colors=[];rng=random.Random(11024)
for i in range(0,len(old.vertices),5):
    v=[old.vertices[i+k].co for k in range(5)]
    root=(v[0]+v[1])*.5;knee=(v[2]+v[4])*.5;tip=v[3]
    theta=rng.uniform(0,2*math.pi);axis=Vector((math.cos(theta),math.sin(theta),0));fold=Vector((-axis.y,axis.x,0));width=rng.uniform(.012,.023)
    pts=[root-width*axis,root+fold*.003,root+width*axis,knee-width*.87*axis,knee+fold*.008,knee+width*.87*axis,tip]
    off=len(verts);verts.extend(pts);faces.extend([tuple(off+k for k in f) for f in [(0,1,4,3),(1,2,5,4),(3,4,6),(4,5,6)]])
    c=tint.data[i].color;fresh=rng.uniform(.74,1.06)
    for f in [.55,.62,.55,.94,1.1,.94,1.06]:colors.append((c[0]*f*.76*fresh,c[1]*f*1.04,c[2]*f*.82,1))
me=bpy.data.meshes.new('11 岸缘折脊草叶');me.from_pydata(verts,[],faces);me.update()
a=me.color_attributes.new(name='Tint',type='FLOAT_COLOR',domain='POINT');a.data.foreach_set('color',[x for row in colors for x in row])
m=bpy.data.materials.new('11 河岸草叶');m.use_nodes=True;b=m.node_tree.nodes.get('Principled BSDF');b.inputs['Roughness'].default_value=.88
vc=m.node_tree.nodes.new('ShaderNodeVertexColor');vc.layer_name='Tint';m.node_tree.links.new(vc.outputs['Color'],b.inputs['Base Color'])
me.materials.append(m);o.data=me
copy=bpy.data.objects.new('朱雀河低岸草丛__11',me);bpy.context.scene.collection.objects.link(copy)
bpy.ops.object.select_all(action='DESELECT');copy.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(D/'资产/岸缘草叶.glb'),use_selection=True,export_animations=False,export_format='GLB')
bpy.data.objects.remove(copy,do_unlink=True);bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(D/'Zhonghua_Campus_Phase11.blend'),compress=True)
