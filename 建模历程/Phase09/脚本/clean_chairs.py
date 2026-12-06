"""Remove inherited zero-area chair faces in Phase09 copies and their matching GLBs."""
import bpy,bmesh,struct,json
import numpy as np
from pathlib import Path
out=Path(__file__).resolve().parents[1];report={}
for file in [out/'Zhonghua_Campus_Phase09.blend',out/'资产/公共家具.blend']:
    bpy.ops.wm.open_mainfile(filepath=str(file));changed={}
    for me in bpy.data.meshes:
        if not any(n in me.name for n in ['教学椅','餐椅']):continue
        bm=bmesh.new();bm.from_mesh(me);bad=[f for f in bm.faces if f.calc_area()<1e-12]
        if bad:
            changed[me.name]=len(bad);bmesh.ops.delete(bm,geom=bad,context='FACES');bm.to_mesh(me);me.update()
        bm.free()
    if changed:
        bpy.context.preferences.filepaths.save_version=0;bpy.ops.wm.save_as_mainfile(filepath=str(file),compress=True)
    report[file.name]=changed
for n in ['公共家具.glb','家具轮廓.glb']:
    p=out/'实时'/n;b=p.read_bytes();ln=struct.unpack_from('<I',b,12)[0];j=json.loads(b[20:20+ln]);buf=bytearray(b[28+ln:])
    def arr(idx):
        a=j['accessors'][idx];v=j['bufferViews'][a['bufferView']];k={'SCALAR':1,'VEC3':3}[a['type']]
        return np.frombuffer(buf,{5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']],a['count']*k,v.get('byteOffset',0)+a.get('byteOffset',0)).copy().reshape(-1,k)
    removed=0
    for node in j['nodes']:
        if 'mesh' not in node or not any(w in node['name'] for w in ['教学椅','餐椅']):continue
        for prim in j['meshes'][node['mesh']]['primitives']:
            idx=prim['indices'];tri=arr(idx).reshape(-1,3);pos=arr(prim['attributes']['POSITION'])[tri]
            use=np.linalg.norm(np.cross(pos[:,1]-pos[:,0],pos[:,2]-pos[:,0]),axis=1)>2e-12
            if np.all(use):continue
            packed=tri[use].ravel();removed+=int((~use).sum());base=dict(j['accessors'][idx]);buf.extend(bytes(-len(buf)%4));offset=len(buf);buf.extend(packed.tobytes());base.update(count=packed.size,min=[int(packed.min())],max=[int(packed.max())],byteOffset=0,bufferView=len(j['bufferViews']));j['bufferViews'].append(dict(buffer=0,byteOffset=offset,byteLength=packed.nbytes,target=34963));prim['indices']=len(j['accessors']);j['accessors'].append(base)
    if removed:
        j['buffers'][0]['byteLength']=len(buf);raw=json.dumps(j,separators=(',',':'),ensure_ascii=False).encode();raw+=b' '*(-len(raw)%4);buf.extend(bytes(-len(buf)%4))
        p.write_bytes(struct.pack('<4sIIII',b'glTF',2,28+len(raw)+len(buf),len(raw),0x4e4f534a)+raw+struct.pack('<II',len(buf),0x004e4942)+buf)
    report[n]=removed
(out/'核验/家具退化面清理.json').write_text(json.dumps(report,indent=2,ensure_ascii=False))
