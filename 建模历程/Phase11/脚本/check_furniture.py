"""Check constructed furniture against the other pieces and the actual building surfaces."""
from pathlib import Path
import json
import bpy
import numpy as np
from mathutils.bvhtree import BVHTree

stage = Path(__file__).resolve().parents[1]
furniture = bpy.data.collections['Juewen_Furniture']

def world_geometry(obj):
    vertices = [obj.matrix_world @ vertex.co for vertex in obj.data.vertices]
    points = np.asarray(vertices)
    faces = [list(face.vertices) for face in obj.data.polygons]
    return obj, points.min(0), points.max(0), BVHTree.FromPolygons(vertices, faces)

def intersects(first, second):
    depth = np.minimum(first[2], second[2]) - np.maximum(first[1], second[1])
    return bool(np.all(depth >= .001) and first[3].overlap(second[3]))

items = [world_geometry(obj) for obj in furniture.objects]
excluded = {furniture.name, 'Juewen_Collision', 'Juewen_Section'}
building = [world_geometry(obj) for group in bpy.data.collections
            if group.name.startswith('Juewen_') and group.name not in excluded
            for obj in group.objects if obj.type == 'MESH']
pairs, structural, offsets = [], [], {}
for index, item in enumerate(items):
    name = item[0].name
    floor_z = .18 if item[1][2] < 3 else 4.20
    offsets.setdefault(name.split('.')[0], []).append(round(item[1][2] - floor_z, 5))
    pairs.extend([name, other[0].name] for other in items[index+1:] if intersects(item, other))
    structural.extend([name, other[0].name] for other in building if intersects(item, other))
report = {
    'count': len(items), 'structuralMeshes': len(building),
    'furnitureIntersections': pairs, 'buildingIntersections': structural,
    'minimumGroundOffsetsM': {name: [min(values), max(values)] for name, values in offsets.items()}
}
(stage/'核验/家具与结构实面检查.json').write_text(json.dumps(report, ensure_ascii=False, indent=2))
assert not pairs and not structural
assert all(abs(value)<.001 for values in offsets.values() for value in values)
