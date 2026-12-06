"""Run with the completed master open. The export only changes the in-memory scene."""
import bpy,bmesh,json
from pathlib import Path
out=Path(bpy.data.filepath).parent
sc=bpy.context.scene
roots={ob.get('id'):ob for ob in sc.objects if ob.get('id')}
for ob in list(sc.objects):
    if 'enabled_for_navigation' in ob and ob.get('asset_id') in roots:
        w=ob.matrix_world.copy();ob.parent=roots[ob['asset_id']];ob.matrix_world=w
        ob['role']='entry_candidate'
for ob in list(sc.objects):
    component=ob.get('component','')
    if 'runtime_proxy' in ob:
        if not ob['runtime_proxy']:
            bpy.data.objects.remove(ob,do_unlink=True);continue
        ob.hide_render=False;ob.hide_viewport=False
    if ob.type in ('CAMERA','LIGHT','CURVE') or any(c.name.startswith('99_') for c in ob.users_collection) or ob.get('asset_id')=='STUDIO' or component in {'菱形钢丝网','拉手支座','入口拉手','压条与胶缝','细栏条','栏杆横档','后台门拉手'}:
        bpy.data.objects.remove(ob,do_unlink=True);continue
    if '植栽冠幅' in ob.name:
        mod=ob.modifiers.new('树冠简化','DECIMATE');mod.ratio=.25
    if component=='独立中空玻璃外片':
        mesh=ob.data; bm=bmesh.new();bm.from_mesh(mesh);bm.faces.ensure_lookup_table()
        remove=[face for face in bm.faces if face.index%6!=2]
        bmesh.ops.delete(bm,geom=remove,context='FACES');bm.to_mesh(mesh);bm.free();mesh.update()
# Portable base-colour/metal/rough equivalents; detailed procedural shaders remain in the offline file.
for mat in bpy.data.materials:
    if not mat.use_nodes:continue
    bs=mat.node_tree.nodes.get('Principled BSDF')
    if not bs:continue
    if mat.name.startswith('P2 '):
        for node in list(mat.node_tree.nodes):
            if node not in (bs,mat.node_tree.nodes.get('Material Output')):mat.node_tree.nodes.remove(node)
        glass='低铁建筑玻璃' in mat.name
        bs.inputs['Base Color'].default_value=(.67,.78,.74,1) if glass else mat.diffuse_color
        bs.inputs['Roughness'].default_value=mat.roughness
        if glass:
            # Broad viewer support, without nested transmission across neighbouring rooms.
            bs.inputs['Transmission Weight'].default_value=0
            bs.inputs['Alpha'].default_value=.31
            mat.surface_render_method='BLENDED';mat.use_backface_culling=False
bpy.ops.export_scene.gltf(filepath=str(out/'实时/Zhonghua_Campus_Phase02.glb'),export_format='GLB',export_apply=True,export_extras=True,export_animations=False,export_yup=True)
