"""Intersect actual woody faces with building glass panes in the assembled Blender master."""
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree
import bpy
import json

root = Path(__file__).resolve().parents[1]
graph = bpy.context.evaluated_depsgraph_get()
woods, windows = [], []

def describe(obj, indices):
    evaluated = obj.evaluated_get(graph)
    corners = [evaluated.matrix_world @ Vector(c) for c in evaluated.bound_box]
    return {'object': evaluated, 'indices':indices, 'min':[min(c[i] for c in corners) for i in range(3)],'max':[max(c[i] for c in corners) for i in range(3)]}

for obj in bpy.context.scene.objects:
    if obj.type != 'MESH':
        continue
    names = [m.name if m else '' for m in obj.data.materials]
    wood = {i for i,m in enumerate(names) if any(k in m for k in ('树干','树皮','木质化枝梢'))}
    pane = {i for i,m in enumerate(names) if '玻璃' in m and '篮板' not in m}
    if wood:
        woods.append(describe(obj,wood))
    if pane and obj.name.startswith(('ZHC-','SF','T3','THEATRE','剧场')):
        windows.append(describe(obj,pane))

def tree(node):
    if 'bvh' not in node:
        obj=node['object'];mesh=obj.to_mesh();mesh.calc_loop_triangles()
        vertices=[obj.matrix_world @ v.co for v in mesh.vertices]
        faces=[p.vertices[:] for p in mesh.loop_triangles if p.material_index in node['indices']]
        node['bvh']=BVHTree.FromPolygons(vertices,faces,all_triangles=True) if faces else None
        obj.to_mesh_clear()
    return node['bvh']

pairs=0;intersections=[]
for wood in woods:
    for window in windows:
        if any(wood['max'][i]<window['min'][i] or window['max'][i]<wood['min'][i] for i in range(3)):
            continue
        pairs+=1
        a,b=tree(wood),tree(window)
        hits=a.overlap(b) if a and b else []
        if hits:
            intersections.append({'wood':wood['object'].name,'pane':window['object'].name,'intersectingTrianglePairs':len(hits)})
report={'woodyMeshes':len(woods),'buildingGlassMeshes':len(windows),'candidatePairs':pairs,'intersections':intersections}
(root/'核验/树枝与建筑玻璃.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
print(report)
