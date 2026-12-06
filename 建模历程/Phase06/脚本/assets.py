"""Patch index accessors of the four audited frame batches, without requantizing attributes."""
import json,struct,collections
from pathlib import Path
import numpy as np
out=Path(__file__).resolve().parents[1];src=out.parent/'Phase05/实时'
affected=json.loads((out/'核验/面片审计.json').read_text());log={}
for file in ['west','teaching','plaza']:
 raw=(src/(file+'.glb')).read_bytes();size=struct.unpack_from('<I',raw,12)[0];doc=json.loads(raw[20:20+size]);binary=bytearray(raw[28+size:])
 def accessor(index):
  a=doc['accessors'][index];v=doc['bufferViews'][a['bufferView']];t={5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']];channels={'VEC3':3,'SCALAR':1}[a['type']];n=a['count']
  return np.ndarray((n,channels),dtype=t,buffer=binary,offset=v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',channels*np.dtype(t).itemsize),np.dtype(t).itemsize)).copy()
 nodes={n.get('name'):n for n in doc['nodes']}
 for a,b,_ in affected:
  if b not in nodes:continue
  seen=set();total=0
  for name in dict.fromkeys([a,b]):
   m=doc['meshes'][nodes[name]['mesh']]
   for p in m['primitives']:
    pos=np.rint(accessor(p['attributes']['POSITION'])*10000).astype('i8').tolist()
    idx=p['indices'];face=accessor(idx).reshape(-1,3);keep=[]
    for tri in face:
     key=[tuple(pos[i]) for i in tri];k=min(tuple(key[i:]+key[:i]) for i in range(3))
     if name==b and k in seen:total+=1
     else:keep.append(tri)
     seen.add(k)
    if len(keep)==len(face):continue
    ix=np.asarray(keep,dtype=face.dtype).ravel()
    binary.extend(b'\0'*(-len(binary)%4));off=len(binary);binary.extend(ix.tobytes())
    doc['bufferViews'].append(dict(buffer=0,byteOffset=off,byteLength=ix.nbytes,target=34963))
    acc=dict(doc['accessors'][idx],bufferView=len(doc['bufferViews'])-1,byteOffset=0,count=len(ix),min=[int(ix.min())],max=[int(ix.max())]);doc['accessors'].append(acc);p['indices']=len(doc['accessors'])-1
  log[b]=total
 binary.extend(b'\0'*(-len(binary)%4));doc['buffers'][0]['byteLength']=len(binary);js=json.dumps(doc,ensure_ascii=False,separators=(',',':')).encode();js+=b' '*(-len(js)%4)
 (out/'实时'/(file+'.glb')).write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(js)+len(binary),len(js),b'JSON')+js+struct.pack('<I4s',len(binary),b'BIN\0')+binary)
(out/'核验/实时重合三角形.json').write_text(json.dumps(log,ensure_ascii=False,indent=2))
