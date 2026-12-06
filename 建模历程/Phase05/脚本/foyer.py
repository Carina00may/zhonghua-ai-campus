"""Calibrate foyer light after the first HD proof. Only the theatre's glazed foyer is affected."""
from pathlib import Path
import bpy
from mathutils import Vector
s=bpy.context.scene;out=Path(__file__).resolve().parents[1]
m=bpy.data.materials['T3 低铁中空玻璃'].copy();m.name='05 · 前厅低铁玻璃'
nt=m.node_tree;b=nt.nodes['Principled BSDF'];b.inputs['Roughness'].default_value=.023
paths=nt.nodes.new('ShaderNodeLightPath');tr=nt.nodes.new('ShaderNodeBsdfTransparent');tr.inputs[0].default_value=(.91,.94,.925,1)
mix=nt.nodes.new('ShaderNodeMixShader');nt.links.new(paths.outputs['Is Shadow Ray'],mix.inputs[0]);nt.links.new(b.outputs[0],mix.inputs[1]);nt.links.new(tr.outputs[0],mix.inputs[2]);nt.links.new(mix.outputs[0],nt.nodes['Material Output'].inputs[0])
paths.location=(-50,-320);tr.location=(110,-180);mix.location=(540,90);nt.nodes['Material Output'].location=(780,90)
for ob in bpy.data.collections['Theatre_Facade'].objects:
    if ob.type=='MESH':
        for slot in ob.material_slots:
            if slot.material and slot.material.name=='T3 低铁中空玻璃':slot.material=m
parent=bpy.data.objects['Theatre_Lighting']
for i,y in enumerate([8,18,30]):
    d=bpy.data.lights.new('公共楼梯侧窗漫射','AREA');o=bpy.data.objects.new(d.name,d);bpy.data.collections['05 · 公共空间照明'].objects.link(o);o.parent=parent
    o.location=(78.35,y,2.05);o.rotation_euler=Vector((-1,.06,.13)).to_track_quat('-Z','Y').to_euler();d.shape='RECTANGLE';d.size=6;d.size_y=2.3;d.color=(.91,.95,1);o.visible_glossy=False;o.visible_transmission=False;o.visible_camera=False;d.specular_factor=0;d.transmission_factor=0
    for fr,energy in [(1,900),(25,1050),(49,490),(73,84)]:
        d.energy=energy;d.keyframe_insert('energy',frame=fr)
    for fc in d.animation_data.action.fcurves:
        for k in fc.keyframe_points:k.interpolation='CONSTANT'
s.frame_set(1);bpy.context.preferences.filepaths.save_version=0
bpy.data.libraries.write(str(out/'资产/校园表面.blend'),set(bpy.data.materials),fake_user=True,compress=True)
bpy.data.libraries.write(str(out/'资产/镜头与光照.blend'),{s.world}|{o for o in s.objects if o.type in ('CAMERA','LIGHT')},fake_user=True,compress=True)
bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath,compress=True)
