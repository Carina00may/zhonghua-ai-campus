"""Measure final wheel contact and the opening camera in the packed campus."""
import bpy
import json
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree

root = Path(__file__).resolve().parents[1]
graph = bpy.context.evaluated_depsgraph_get()
instance = bpy.data.objects['小知 · 入口展示位']
ground = bpy.data.objects['STREET · 层海路街段'].evaluated_get(graph)
road_inverse = ground.matrix_world.inverted()
camera = Vector((75.71, -155.89, 1.03))
wheel_contacts = []
nearest_robot_surface = float('inf')
for part in instance.instance_collection.all_objects:
    if part.type != 'MESH':
        continue
    obj = part.evaluated_get(graph)
    transform = instance.matrix_world @ obj.matrix_world
    mesh = obj.to_mesh()
    vertices = [transform @ v.co for v in mesh.vertices]
    tree = BVHTree.FromPolygons(vertices, [p.vertices[:] for p in mesh.polygons])
    _, _, _, distance = tree.find_nearest(camera)
    nearest_robot_surface = min(nearest_robot_surface, distance)
    if part.name.startswith('包胶驱动轮'):
        lowest = min(vertices, key=lambda v: v.z)
        origin = road_inverse @ (lowest + Vector((0, 0, .2)))
        direction = (road_inverse.to_3x3() @ Vector((0, 0, -1))).normalized()
        hit, point, _, _ = ground.ray_cast(origin, direction)
        assert hit, part.name
        surface = ground.matrix_world @ point
        wheel_contacts.append({'wheel': part.name, 'wheelBottomM': round(lowest.z, 6), 'roadHeightM': round(surface.z, 6), 'offsetMm': round(1000 * (lowest.z - surface.z), 3)})
    obj.to_mesh_clear()
assert len(wheel_contacts) == 4 and all(abs(w['offsetMm']) < 1 for w in wheel_contacts)
road_hit, road_point, _, _ = ground.ray_cast(road_inverse @ camera, (road_inverse.to_3x3() @ Vector((0, 0, -1))).normalized())
assert road_hit and nearest_robot_surface > .30
result = {'scene': Path(bpy.data.filepath).name, 'wheels': wheel_contacts, 'openingCameraRoadClearanceM': round(camera.z - (ground.matrix_world @ road_point).z, 4), 'nearestRobotSurfaceToOpeningCameraM': round(nearest_robot_surface, 4)}
(root / '核验/机器人落地与特写.json').write_text(json.dumps(result, ensure_ascii=False, indent=2))
print('Verified wheel contact and camera', result)
