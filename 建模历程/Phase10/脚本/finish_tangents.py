"""Generate the missing metric bark UVs and precompute tangent frames for every normal-mapped GLB primitive."""
from pathlib import Path
import json,struct,numpy as np
D=Path(__file__).resolve().parents[1];reports=[]
components={5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}
for path in sorted((D/'实时').glob('*.glb')):
    raw=path.read_bytes();l=struct.unpack_from('<I',raw,12)[0];j=json.loads(raw[20:20+l]);binary=bytearray(raw[28+l:]);n_uv=n_t=0
    def read(idx):
        a=j['accessors'][idx];v=j['bufferViews'][a['bufferView']];dt=np.dtype(components[a['componentType']]);channels={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
        return np.ndarray((a['count'],channels),dtype=dt,buffer=binary,offset=v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',dt.itemsize*channels),dt.itemsize)).copy()
    def append(data,typ):
        offset=len(binary);binary.extend(data.astype('<f4').tobytes());j['bufferViews'].append(dict(buffer=0,byteOffset=offset,byteLength=len(binary)-offset,target=34962))
        j['accessors'].append(dict(bufferView=len(j['bufferViews'])-1,componentType=5126,count=len(data),type=typ));return len(j['accessors'])-1
    for mesh in j['meshes']:
        for p in mesh['primitives']:
            m=j['materials'][p.get('material',0)]
            if 'normalTexture' not in m or p.get('mode',4)!=4:continue
            a=p['attributes'];pos=read(a['POSITION']).astype(float);n=read(a['NORMAL']).astype(float);L=len(pos)
            if 'TEXCOORD_0' not in a:
                # World-metre scale for the reused trunk prototypes. Existing hard face edges carry separate normals.
                u=np.where(abs(n[:,0])>abs(n[:,2]),pos[:,2],pos[:,0])/.64
                v=np.where(abs(n[:,1])>.88,pos[:,2],pos[:,1])/.92
                a['TEXCOORD_0']=append(np.stack([u,v],axis=1),'VEC2');n_uv+=1
            if 'TANGENT' in a:continue
            uv=read(a['TEXCOORD_0']).astype(float);ind=read(p['indices']).reshape(-1,3) if 'indices' in p else np.arange(L).reshape(-1,3)
            x,y,z=ind.T;e1=pos[y]-pos[x];e2=pos[z]-pos[x];d1=uv[y]-uv[x];d2=uv[z]-uv[x];det=d1[:,0]*d2[:,1]-d1[:,1]*d2[:,0]
            inv=np.divide(1.,det,out=np.zeros_like(det),where=abs(det)>1e-10)
            tu=(e1*d2[:,1,None]-e2*d1[:,1,None])*inv[:,None];tv=(e2*d1[:,0,None]-e1*d2[:,0,None])*inv[:,None]
            tan=np.zeros((L,3));bitan=np.zeros_like(tan)
            for corner in [x,y,z]:np.add.at(tan,corner,tu);np.add.at(bitan,corner,tv)
            n/=np.maximum(1e-12,np.linalg.norm(n,axis=1,keepdims=True));tan-=n*np.sum(tan*n,axis=1,keepdims=True)
            lengths=np.linalg.norm(tan,axis=1);deg=lengths<1e-8
            if deg.any():
                basis=np.eye(3)[np.argmin(abs(n[deg]),axis=1)];tan[deg]=np.cross(n[deg],basis)
            tan/=np.maximum(1e-12,np.linalg.norm(tan,axis=1,keepdims=True));sign=np.where(np.sum(np.cross(n,tan)*bitan,axis=1)<0,-1.,1.)
            a['TANGENT']=append(np.column_stack([tan,sign]),'VEC4');n_t+=1
    if n_uv or n_t:
        j['buffers'][0]['byteLength']=len(binary);s=json.dumps(j,ensure_ascii=False,separators=(',',':')).encode();s+=b' '*((-len(s))%4)
        path.write_bytes(struct.pack('<4sIIII',b'glTF',2,28+len(s)+len(binary),len(s),0x4e4f534a)+s+struct.pack('<I4s',len(binary),b'BIN\0')+binary)
        reports.append(dict(file=path.name,barkUVs=n_uv,tangentFrames=n_t))
if reports:(D/'核验/UV与切线修复.json').write_text(json.dumps(reports,ensure_ascii=False,indent=1))
