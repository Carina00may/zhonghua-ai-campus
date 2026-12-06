"""Keep grass instances outside the footprint of each new tree basin, in both assets."""
import bpy,struct,json,math
from pathlib import Path
D=Path(__file__).resolve().parents[1];s=bpy.context.scene
roots=json.loads((D/'核验/校园源模型增量.json').read_text())['roots']
src=D.parent/'Phase11/实时/草坪点位.bin';dst=D/'实时/草坪点位.bin'
base=list(struct.iter_unpack('<6f',src.read_bytes()))
def inside(row):
    x,_,nz,_,size,_=row
    return any(((x-a)/(r*1.1+.22*size))**2+((-nz-b)/(r*.86+.22*size))**2<1 for a,b,r in roots)
rows=[r for r in base if not inside(r)];dst.write_bytes(b''.join(struct.pack('<6f',*r) for r in rows))
for k in range(3):
    values=[v for v in rows if int(v[5])==k];data=bpy.data.meshes.new('12 草坪点集 '+str(k));data.from_pydata([(x,-nz,h) for x,h,nz,*_ in values],[],[]);data.update()
    for name,i,sign in [('yaw',3,-1),('size',4,1)]:data.attributes.new(name,'FLOAT','POINT').data.foreach_set('value',[sign*v[i] for v in values])
    o=bpy.data.objects['草坪点集 '+str(k)];old=o.data;o.data=data
    if not old.users:bpy.data.meshes.remove(old)
soil=bpy.data.objects['草院树盘 · 不规则露土边'];m=soil.data.materials[0].copy();m.name='12 树盘 · 暗褐壤土';soil.data.materials[0]=m
bs=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
bs.inputs['Base Color'].default_value=(.101,.079,.048,1);bs.inputs['Roughness'].default_value=.96;m.diffuse_color=(.101,.079,.048,1)
bpy.ops.object.select_all(action='DESELECT')
for o in bpy.data.collections['12 · 校园近景深化'].objects:o.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(D/'实时/细部12.glb'),use_selection=True,export_animations=False)
bpy.context.preferences.filepaths.save_version=0;bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath,compress=True)
(D/'核验/树盘与草簇.json').write_text(json.dumps(dict(treeBasins=len(roots),before=len(base),removed=len(base)-len(rows),after=len(rows)),indent=2))
