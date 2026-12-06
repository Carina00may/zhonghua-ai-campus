import bpy,json,math
from pathlib import Path
from mathutils import Vector
out=Path(bpy.data.filepath).parent;result={}
for name,reg in [('玻璃','公共主入口 固定玻璃'),('楼梯栏杆','楼梯斜扶手'),('隔墙','前厅与座厅间隔墙'),('公共厅长凳','ZHC-003 | P41 公共休息长凳面'),('活动厅方凳','ZHC-002 | 公共活动厅方凳'),('池水','ZHC-003 | P44 水面')]:
 o=bpy.data.objects[reg];pts=[]
 for f in o.data.polygons:
  p=o.matrix_world@f.center;n=(o.matrix_world.to_3x3()@f.normal).normalized()
  if name=='池水' and n.z>.9 or name!='池水' and abs(n.z)<.5:
   pts.append([[p.x,p.z,-p.y],[n.x,n.z,-n.y]])
 result[name]=pts[:1500]
(out/'核验/碰撞取样位置.json').write_text(json.dumps(result,ensure_ascii=False))
