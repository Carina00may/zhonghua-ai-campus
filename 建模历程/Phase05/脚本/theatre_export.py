"""Build the room only when exporting its on-demand browser package."""
from pathlib import Path
import bpy,bmesh,sys,json
out=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(out.parent/'Phase04/脚本'))
from instance import pack
# Use the Phase03 chair builder, which preserves the seat envelope and curved back.
base=(out.parent/'Phase03/脚本/export.py').read_text()
def make_region():
    sc=bpy.context.scene
    ns={'bpy':bpy,'bmesh':bmesh}
    exec(base[base.index('mats='):base.index('# Normal tiles')],ns)
    low=ns['low'];uv=low.uv_layers.new(name='metric')
    for face in low.polygons:
        ax=max(range(3),key=lambda d:abs(face.normal[d]));i,j=[(1,2),(0,2),(0,1)][ax]
        for loop in face.loop_indices:
            p=low.vertices[low.loops[loop].vertex_index].co;uv.data[loop].uv=(p[i]/.096,p[j]/.096)
    bpy.ops.object.select_all(action='DESELECT')
    for key in ['Lobby','Interior','Auditorium','Stage','Seats','Lighting']:
        for o in bpy.data.collections['Theatre_'+key].objects:
            if o.type=='MESH' and not o.hide_render:o.select_set(True)
    dst=out/'实时/theatre.glb'
    bpy.ops.export_scene.gltf(filepath=str(dst),use_selection=True,export_format='GLB',export_animations=False,export_lights=False,export_cameras=False,export_gpu_instances=True,export_yup=True)
    pack(dst)
    poses={}
    from mathutils import Vector
    for label,key in [('门厅','05_前厅公共楼梯'),('观众厅','06_观众厅全景'),('舞台','08_舞台回望')]:
        o=bpy.data.objects[key];p=o.matrix_world.translation;q=p+o.matrix_world.to_quaternion()@Vector((0,0,-4))
        poses[label]=[[v.x,v.z,-v.y] for v in [p,q]]
    (out/'实时/interior.json').write_text(json.dumps(poses,ensure_ascii=False))
