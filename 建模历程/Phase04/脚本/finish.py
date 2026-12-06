"""Resolve contact and route QC findings; export the route samples used by the browser."""
import bpy, bmesh, sys, json, math
from mathutils import Vector
from pathlib import Path
out=Path(__file__).resolve().parents[1]
def finish():
    s=bpy.context.scene
    c=bpy.data.collections['04 · 实景种植']
    coords=[(12,64),(21,34),(29,32),(37,30),(-101,-38)]
    for o in c.objects:
        if o.type!='MESH':continue
        if o.name.startswith('落叶乔木') and any(abs(o.location.x-x)+abs(o.location.y-y)<.001 for x,y in coords):o.location.z=.090
        if any(k in o.name for k in ('植穴土面','三点树撑')):
            for v in o.data.vertices:
                if any((v.co.x-x)**2+(v.co.y-y)**2<1.04 for x,y in coords):v.co.z-=.057
    for n in ('男生公寓','中文校名'):
        m=bpy.data.meshes.get(n)
        if m:
            bm=bmesh.new();bm.from_mesh(m);bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.calc_area()<1e-12],context='FACES_ONLY');bm.to_mesh(m);bm.free();m.update()
    o=bpy.data.objects['04 漫游 操场西缘'];pts=json.loads(o['walk_points'])
    # Stay on the public-facing edge of the track, beside the lighting mast.
    dx=.9*math.cos(math.radians(-15));dy=.9*math.sin(math.radians(-15))
    pts=[[x+dx,y+dy] for x,y in pts];o['walk_points']=json.dumps(pts)
    for fc in o.animation_data.action.fcurves:
        if fc.data_path=='location' and fc.array_index<2:
            for p in fc.keyframe_points:p.co.y+=(dx,dy)[fc.array_index]
    s.frame_set(1)
    routes=[]
    for o in s.objects:
        if 'walk_points' in o:
            raw=json.loads(o['walk_points']);zs=json.loads(o['walk_eye_z']) if 'walk_eye_z' in o else [1.79]*len(raw)
            routes.append({'name':o.name.replace('04 漫游 ',''),'points':[[x,z,-y] for (x,y),z in zip(raw,zs)]})
    (out/'实时/walks.json').write_text(json.dumps(routes,ensure_ascii=False))
if __name__=='__main__':
    finish();bpy.context.preferences.filepaths.save_version=0;bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath,compress=True)
