"""Helpers for the lighting and camera racks; embedded in the .blend for the Text Editor."""
import bpy
MODES={'晴天':1,'阴天':25,'黄金时刻':49,'蓝调':73}
def lighting(name):
    bpy.context.scene.frame_set(MODES[name])
def stage(display=True):
    sc=bpy.context.scene
    for ob in sc.objects:
        if ob.type=='LIGHT' and ob.name.startswith('台口展示光'):
            ob.hide_render=not display;ob.hide_viewport=not display
def camera(name):
    ob=bpy.data.objects[name]
    if ob.type!='CAMERA':raise ValueError(name)
    bpy.context.scene.camera=ob
