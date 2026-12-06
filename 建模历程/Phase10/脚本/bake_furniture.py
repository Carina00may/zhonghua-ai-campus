"""Per-vertex diffuse accessibility on the reusable reading furniture. Preserve the source colours and indices."""
from pathlib import Path
import json,struct,math
import bpy,numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
D=Path(__file__).resolve().parents[1];f=D/'实时/reading.glb';raw=f.read_bytes();l=struct.unpack_from('<I',raw,12)[0];d=json.loads(raw[20:20+l]);b=bytearray(raw[28+l:]);stats=[]
def acc(i):
 a=d['accessors'][i];v=d['bufferViews'][a['bufferView']];dt={5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']];channels={'VEC3':3,'SCALAR':1}[a['type']];return np.ndarray((a['count'],channels),dtype=dt,buffer=b,offset=v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',np.dtype(dt).itemsize*channels),np.dtype(dt).itemsize)).copy()
directions=[(math.cos(i*2.4)*math.sqrt(1-h*h),math.sin(i*2.4)*math.sqrt(1-h*h),h) for i in range(13) for h in [(i+.55)/13.1]]
for m in d['meshes']:
 for prim in m['primitives']:
    attrs=prim['attributes']
    if '_ACCESSIBILITY' in attrs:continue
    pos=acc(attrs['POSITION']);norm=acc(attrs['NORMAL']);face=acc(prim['indices']).reshape((-1,3));tree=BVHTree.FromPolygons(pos.tolist(),face.tolist(),all_triangles=True);values=[]
    for point,normal in zip(pos,norm):
        n=Vector(normal).normalized();u=n.cross(Vector((0,1,0)) if abs(n.y)<.92 else Vector((1,0,0))).normalized();v=n.cross(u);p=Vector(point)+n*.003
        occl=0
        for x,y,z in directions:
            _,_,_,dist=tree.ray_cast(p,u*x+v*y+n*z,.65)
            if dist!=None:occl+=(1-dist/.65)**.85
        values.append(round(255*(1-occl/len(directions))))
    offset=len(b);b.extend((np.array(values,dtype='<f4')/255).tobytes())
    d['bufferViews'].append(dict(buffer=0,byteOffset=offset,byteLength=len(values)*4,target=34962))
    d['accessors'].append(dict(bufferView=len(d['bufferViews'])-1,componentType=5126,count=len(values),type='SCALAR'))
    attrs['_ACCESSIBILITY']=len(d['accessors'])-1;stats.append([m['name'],len(values),min(values),max(values)])
d['buffers'][0]['byteLength']=len(b);s=json.dumps(d,ensure_ascii=False,separators=(',',':')).encode();s+=b' '*((-len(s))%4)
f.write_bytes(struct.pack('<4sIIII',b'glTF',2,28+len(s)+len(b),len(s),0x4e4f534a)+s+struct.pack('<I4s',len(b),b'BIN\0')+b)
(D/'核验/家具顶点遮蔽.json').write_text(json.dumps(stats,ensure_ascii=False))
