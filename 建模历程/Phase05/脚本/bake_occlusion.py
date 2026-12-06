"""Bake short-range occlusion against opaque campus geometry into glTF vertex colour."""
import bpy,json,struct,math,time
from pathlib import Path
import numpy as np
from mathutils import Vector,Matrix,Quaternion
from mathutils.bvhtree import BVHTree
out=Path(__file__).resolve().parents[1]
vs=[];fs=[];sc=bpy.context.scene
for o in sc.objects:
    if o.type!='MESH' or o.hide_render or 'lod_mesh' in o or o.name.startswith(('落叶','Seat','座椅')) or o.data.users>40:continue
    if not o.data.materials or any(m and any(w in m.name for w in ('玻璃','水面','朱雀河','池水')) for m in o.data.materials):continue
    if not(o.name.startswith(('ZHC-','SITE04','LAND','PUBLIC','STREET','BR-','FIX04')) or any(c.name.startswith('Theatre_') for c in o.users_collection)):continue
    k=len(vs);vs.extend(o.matrix_world@v.co for v in o.data.vertices);fs.extend(tuple(i+k for i in p.vertices) for p in o.data.polygons)
tree=BVHTree.FromPolygons(vs,fs);del vs,fs
cache={};stats={}
def shade(p,n):
    key=tuple(round(c*5) for c in p)+tuple(round(c*3) for c in n)
    if key in cache:return cache[key]
    p=p+n*.026
    t=n.cross(Vector((1,0,0)) if abs(n.x)<.8 else Vector((0,1,0))).normalized();b=n.cross(t)
    reach=4.2;weight=0
    for i in range(7):
        z=.16+.8*(i/6);r=math.sqrt(1-z*z);azi=i*2.39996
        d=n*z+t*(r*math.cos(azi))+b*(r*math.sin(azi));_,_,index,length=tree.ray_cast(p,d,reach)
        if index is not None:weight+=(1-.55*length/reach)
    v=round(255*(1-.65*weight/7));cache[key]=v;return v
for f in (out/'实时').glob('*.glb'):
    raw=f.read_bytes();size=struct.unpack_from('<I',raw,12)[0];doc=json.loads(raw[20:20+size]);buf=bytearray(raw[28+size:]);acc=doc['accessors'];views=doc['bufferViews'];t0=time.monotonic();count=0
    def array(i):
        a=acc[i];v=views[a['bufferView']];return np.ndarray((a['count'],3),dtype='<f4',buffer=buf,offset=v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',12),4)).copy()
    seen=set();shared={i:sum(n.get('mesh')==i for n in doc['nodes']) for i in range(len(doc['meshes']))}
    for o in doc['nodes']:
        i=o.get('mesh')
        if i is None or i in seen or shared[i]>1 or o.get('extensions') or 'children' in o:continue
        seen.add(i);rot=o.get('rotation',[0,0,0,1]);rot=Quaternion([rot[3],*rot[:3]])
        world=Matrix.LocRotScale(Vector(o.get('translation',[0,0,0])),rot,Vector(o.get('scale',[1,1,1])))
        normal=world.to_3x3().inverted_safe().transposed()
        for pr in doc['meshes'][i]['primitives']:
            at=pr['attributes'];name=doc['materials'][pr['material']]['name']
            if 'COLOR_0' in at or 'NORMAL' not in at or any(k in name for k in ['玻璃','叶','树皮','草花','芒草','水','灯面']):continue
            if f.stem=='planting':continue
            ps=array(at['POSITION']);ns=array(at['NORMAL']);values=bytearray()
            for p,n in zip(ps,ns):
                p=world@Vector(p);n=(normal@Vector(n)).normalized();v=shade(Vector((p.x,-p.z,p.y)),Vector((n.x,-n.z,n.y)));values.extend((v,v,v,255))
            buf+=b'\0'*(-len(buf)%4);vi=len(views);views.append({'buffer':0,'byteOffset':len(buf),'byteLength':len(values),'target':34962});buf+=values
            at['COLOR_0']=len(acc);acc.append({'bufferView':vi,'componentType':5121,'normalized':True,'count':len(ps),'type':'VEC4'});count+=len(ps)
    if count:
        doc['buffers'][0]['byteLength']=len(buf);j=json.dumps(doc,ensure_ascii=False,separators=(',',':')).encode();j+=b' '*(-len(j)%4);buf+=b'\0'*(-len(buf)%4)
        f.write_bytes(struct.pack('<4sIIII',b'glTF',2,28+len(j)+len(buf),len(j),0x4e4f534a)+j+struct.pack('<II',len(buf),0x004e4942)+buf)
    stats[f.stem]={'vertices':count,'seconds':round(time.monotonic()-t0,2)};print(f.stem,stats[f.stem],flush=True)
(out/'核验/顶点遮蔽烘焙.json').write_text(json.dumps(stats,indent=2))
