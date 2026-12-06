import sys
from pathlib import Path
sys.dont_write_bytecode=True;sys.path.insert(0,str(Path(__file__).resolve().parent))
from common import *
import buildings,grounds,planting,details,views
assert Path(bpy.data.filepath).name=='Zhonghua_Campus_Phase03_patch02.blend'
buildings.dwellings();buildings.hall_end();buildings.siwei()
grounds.setup();grounds.refine();buildings.teaching_front();buildings.short_end();grounds.surround();buildings.dining();details.field();details.facilities()
bpy.context.view_layer.update()
planting.plant();views.cameras()
from bridge_walk import add_bridge_walk
add_bridge_walk()
from finish import finish
finish()
from context import update
update()
from interior_review import update as review_interiors
review_interiors()
from entry_paving import update as update_entry_paving
update_entry_paving()
from groundcover import new_patch
new_patch()
from aerial import set_angle
set_angle()
sc['phase']='04 · 全局实景校准与公共空间'
sc['excluded_area']='外围未确认用地见99_Unverified；东侧田径场为本阶段复核范围'
sc['asset_aliases']=json.dumps({a['name']:[a['id'],*a.get('aliases',[])] for a in data['assets']},ensure_ascii=False)
sc.render.engine='CYCLES';sc.cycles.samples=40;sc.cycles.use_denoising=True;sc.render.resolution_x=2560;sc.render.resolution_y=1440;sc.render.resolution_percentage=100
sc.render.filepath='//渲染/';sc.view_settings.exposure=.15
for ob in sc.objects:
    if ob.type=='MESH' and ('04 · ' in ob.users_collection[0].name or ob.get('component') in ('短端清水墙垛','入口翼通高墙垛','活动厅通透桁架弦杆')):ob['phase']=4
# Keep all original stage view layers. Default to the complete campus, unrestricted clipping in viewport.
for a in bpy.context.screen.areas:
    if a.type=='VIEW_3D':a.spaces.active.clip_end=3500;a.spaces.active.region_3d.view_perspective='CAMERA'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.object.select_all(action='DESELECT')
bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'Zhonghua_Campus_Phase04.blend'),compress=True)
