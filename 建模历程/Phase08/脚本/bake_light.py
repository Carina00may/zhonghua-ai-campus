"""Bake coarse hemispherical access into a metric volume, excluding glass and planting."""
import bpy, math
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree
root=Path(__file__).resolve().parents[1]
verts=[];faces=[]
for group in ['03_Yuanpei','04_Siwei','05_Qimeng','06_Juewen','07_Yanpei','08_Mangzhong','09_Guyu','21_WestResidence','Theatre_Exterior','Theatre_Roof','Theatre_Lobby','Theatre_Auditorium','Theatre_Structure']+[c.name for c in bpy.data.collections if c.name.endswith(' · 室内')]:
    for ob in bpy.data.collections[group].objects:
        if ob.type!='MESH' or ob.hide_render or ob.name.startswith('07家具') or '窗后遮挡' in ob.name:continue
        if len(ob.data.vertices)>120000 or ob.data.users>20:continue
        base=len(verts);verts.extend(ob.matrix_world@v.co for v in ob.data.vertices)
        for f in ob.data.polygons:
            m=ob.data.materials[f.material_index] if ob.data.materials else None
            if m and ('玻璃' in m.name or '灯' in m.name):continue
            faces.append([base+i for i in f.vertices])
tree=BVHTree.FromPolygons(verts,faces)
width,depth,levels=192,152,14
data=bytearray()
directions=[Vector((math.cos(i*2.39996)*math.sqrt(1-z*z),math.sin(i*2.39996)*math.sqrt(1-z*z),z)) for i in range(12) for z in [(i+.6)/12.2]]
for level in range(levels):
    for iz in range(depth):
        for ix in range(width):
            at=Vector((-246+(ix+.5)*2.5,144-(iz+.5)*2.5,(level+.5)*2))
            occlusion=0
            for direction in directions:
                _,_,_,dist=tree.ray_cast(at,direction,14)
                if dist is not None:occlusion+=(1-dist/14)**1.5
            data.append(round(255*occlusion/len(directions)))
(root/'实时/建筑遮蔽.bin').write_bytes(data)
print('BAKE',len(data),len(faces))
