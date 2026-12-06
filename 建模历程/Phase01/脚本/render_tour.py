"""Render the saved 480-frame camera arc to a silent H.264 preview."""
from pathlib import Path
import bpy
s=bpy.context.scene
s.camera=next(o for o in s.objects if o.name.startswith('巡游'))
s.render.engine='BLENDER_WORKBENCH'
sh=s.display.shading
sh.light='STUDIO';sh.studio_light='paint.sl';sh.color_type='MATERIAL'
sh.show_shadows=True;sh.shadow_intensity=.35;sh.show_cavity=True;sh.cavity_type='WORLD'
sh.cavity_ridge_factor=1.1;sh.cavity_valley_factor=1.35
sh.show_specular_highlight=False
s.display.render_aa='8'
s.render.resolution_x=1104;s.render.resolution_y=690;s.render.resolution_percentage=100
s.render.image_settings.file_format='FFMPEG';s.render.ffmpeg.format='MPEG4';s.render.ffmpeg.codec='H264';s.render.ffmpeg.constant_rate_factor='HIGH';s.render.ffmpeg.ffmpeg_preset='GOOD'
s.render.filepath=str(Path(bpy.data.filepath).parent/'预览'/'校园缓弧巡游')
bpy.ops.render.render(animation=True)
