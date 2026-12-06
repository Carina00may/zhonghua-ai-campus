"""Synchronize the editable Geometry Nodes point inputs with the validated 6-float interchange stream."""
import bpy,struct,os,json
from pathlib import Path
D=Path(__file__).resolve().parents[1];path=D/'实时/草坪点位.bin'
rows=list(struct.iter_unpack('<6f',path.read_bytes()))
if os.getenv('OMIT_EDGE_TIPS')=='1':
    bad=set(json.loads((D/'核验/草叶边界实面检查.json').read_text())['riskClumps'])
    rows=[v for i,v in enumerate(rows) if i not in bad];path.write_bytes(b''.join(struct.pack('<6f',*r) for r in rows))
for k in range(3):
    values=[v for v in rows if int(v[5])==k];geo=bpy.data.meshes.new('合法种植点 · 边缘复核 '+str(k));geo.from_pydata([(x,-nz,h) for x,h,nz,*_ in values],[],[]);geo.update()
    for n,data in [('yaw',[-v[3] for v in values]),('size',[v[4] for v in values])]:
        a=geo.attributes.new(n,'FLOAT','POINT');a.data.foreach_set('value',data)
    o=bpy.data.objects['草坪点集 '+str(k)];old=o.data;o.data=geo
    if not old.users:bpy.data.meshes.remove(old)
bpy.context.preferences.filepaths.save_version=0;bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath,compress=True)
