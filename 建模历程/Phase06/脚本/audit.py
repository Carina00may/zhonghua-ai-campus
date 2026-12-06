import bpy,json,collections
from pathlib import Path
from mathutils import Vector
out=Path(bpy.data.filepath).parents[1]/'Phase06'
s=bpy.context.scene
faces={};dups=collections.Counter();names=collections.Counter()
for o in s.objects:
 if o.type!='MESH' or o.hide_render or not o.visible_get(view_layer=s.view_layers['完整']) or any(q in o.name for q in ['席位','落叶乔木','草叶','地被','观赏草','幼树']) or 'lod_mesh' in o:continue
 coords=[tuple(round(v,4) for v in o.matrix_world@p.co) for p in o.data.vertices]
 for p in o.data.polygons:
  if p.area<.000001:continue
  k=tuple(sorted(coords[i] for i in p.vertices))
  if k in faces:
   n,normal=faces[k];dot=(o.matrix_world.to_3x3()@p.normal).normalized().dot(normal)
   if dot>.999:dups[(n,o.name)]+=1
  else:faces[k]=(o.name,(o.matrix_world.to_3x3()@p.normal).normalized())
print('DUP',dups.most_common(40),flush=True)
(out/'核验'/('修复后面片审计.json' if 'Phase06' in Path(bpy.data.filepath).stem else '面片审计.json')).write_text(json.dumps([[a,b,n] for (a,b),n in dups.most_common()],ensure_ascii=False,indent=1))
print('CAMERAS',[o.name for o in s.objects if o.type=='CAMERA' and any(x in o.name for x in ('入口','厅','走廊','构造','V2I','P41','桁架','池','门','内景'))])
print('BLEND',len(s.objects),s.cycles.samples,s.cycles.use_animated_seed,s.view_settings.exposure,s.camera.name,s.frame_current,flush=True)
