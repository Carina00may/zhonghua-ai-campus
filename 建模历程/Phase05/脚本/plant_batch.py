"""Consolidate leaf-colour draws into one vertex-coloured glTF primitive per plant prototype."""
from pathlib import Path
import json,struct
import numpy as np
out=Path(__file__).resolve().parents[1];path=out/'实时/planting.glb'
b=path.read_bytes();size=struct.unpack_from('<I',b,12)[0];j=json.loads(b[20:20+size]);buf=bytearray(b[28+size:]);a=j['accessors'];v=j['bufferViews'];mats=j['materials']
if any(m['name']=='05 植被叶色' for m in mats):raise SystemExit
idx=len(mats);mats.append({'name':'05 植被叶色','doubleSided':True,'pbrMetallicRoughness':{'metallicFactor':0,'roughnessFactor':.79}})
dt={5126:'<f4',5123:'<u2',5125:'<u4',5121:'u1'};dims={'SCALAR':1,'VEC3':3,'VEC4':4}
def read(i):
 ac=a[i];vw=v[ac['bufferView']];n=dims[ac['type']];dtype=np.dtype(dt[ac['componentType']])
 return np.ndarray((ac['count'],n),dtype=dtype,buffer=buf,offset=ac.get('byteOffset',0)+vw.get('byteOffset',0),strides=(vw.get('byteStride',dtype.itemsize*n),dtype.itemsize)).copy()
def add(ar,t,component,target):
 buf.extend(b'\0'*(-len(buf)%4));vi=len(v);data=ar.astype(dt[component]).tobytes();v.append({'buffer':0,'byteOffset':len(buf),'byteLength':len(data),'target':target});buf.extend(data)
 ac={'bufferView':vi,'count':len(ar),'type':t,'componentType':component}
 if t=='VEC3' and component==5126:ac.update(min=ar.min(axis=0).tolist(),max=ar.max(axis=0).tolist())
 if component==5121:ac['normalized']=True
 a.append(ac);return len(a)-1
stats=[]
for mesh in j['meshes']:
 prims=mesh['primitives'];leaves=[pr for pr in prims if any(k in mats[pr['material']]['name'] for k in ['叶色','芒草','铺地草叶','草花浅黄'])]
 if len(leaves)<2:continue
 ps=[];ns=[];cs=[];ix=[];n=0
 for pr in leaves:
  pos=read(pr['attributes']['POSITION']);ps.append(pos);ns.append(read(pr['attributes']['NORMAL']));ix.append(read(pr['indices']).astype(np.uint32)+n);n+=len(pos)
  c=mats[pr['material']]['pbrMetallicRoughness']['baseColorFactor'];cs.append(np.tile(np.round(np.array(c)*255),(len(pos),1)))
 merged={'attributes':{'POSITION':add(np.concatenate(ps),'VEC3',5126,34962),'NORMAL':add(np.concatenate(ns),'VEC3',5126,34962),'COLOR_0':add(np.concatenate(cs),'VEC4',5121,34962)},'indices':add(np.concatenate(ix),'SCALAR',5125 if n>65535 else 5123,34963),'material':idx}
 mesh['primitives']=[pr for pr in prims if pr not in leaves]+[merged];stats.append((mesh['name'],len(prims),len(mesh['primitives'])))
# Drop geometry streams made obsolete by the merge. Preserve all instance and image streams.
refs=set()
for mesh in j['meshes']:
 for pr in mesh['primitives']:refs.update(pr['attributes'].values());refs.add(pr['indices'])
for node in j['nodes']:refs.update(node.get('extensions',{}).get('EXT_mesh_gpu_instancing',{}).get('attributes',{}).values())
ren={old:i for i,old in enumerate(sorted(refs))}
for mesh in j['meshes']:
 for pr in mesh['primitives']:
  pr['attributes']={k:ren[i] for k,i in pr['attributes'].items()};pr['indices']=ren[pr['indices']]
for node in j['nodes']:
 ext=node.get('extensions',{}).get('EXT_mesh_gpu_instancing')
 if ext:ext['attributes']={k:ren[i] for k,i in ext['attributes'].items()}
j['accessors']=[a[i] for i in sorted(refs)];views={ac['bufferView'] for ac in j['accessors']}|{im['bufferView'] for im in j.get('images',[])}
remap={old:k for k,old in enumerate(sorted(views))};data=bytearray();new=[]
for i in sorted(views):
 vw=dict(v[i]);start=vw.get('byteOffset',0);data+=b'\0'*(-len(data)%4);vw['byteOffset']=len(data);data+=buf[start:start+vw['byteLength']];new.append(vw)
for ac in j['accessors']+j.get('images',[]):ac['bufferView']=remap[ac['bufferView']]
j['bufferViews']=new;j['buffers'][0]['byteLength']=len(data);blob=json.dumps(j,separators=(',',':'),ensure_ascii=False).encode();blob+=b' '*(-len(blob)%4);data+=b'\0'*(-len(data)%4)
path.write_bytes(struct.pack('<4sIIII',b'glTF',2,len(blob)+len(data)+28,len(blob),0x4e4f534a)+blob+struct.pack('<II',len(data),0x004e4942)+data)
(out/'核验/植被合批.json').write_text(json.dumps(stats,ensure_ascii=False,indent=2))
