"""Transfer evaluated detail into existing glTF nodes. Preserve transforms, baked colours and material bindings."""
import json, struct, copy
from pathlib import Path
import numpy as np
from mathutils.kdtree import KDTree
D=Path(__file__).resolve().parents[1]
class Glb:
    def __init__(self,path):
        raw=path.read_bytes();size=struct.unpack_from('<I',raw,12)[0]
        self.doc=json.loads(raw[20:20+size]);self.bin=bytearray(raw[28+size:])
    def array(self,i):
        a=self.doc['accessors'][i];v=self.doc['bufferViews'][a['bufferView']]
        n={'VEC4':4,'SCALAR':1,'VEC3':3,'VEC2':2}[a['type']]
        dt=np.dtype({5126:'<f4',5123:'<u2',5125:'<u4',5121:'u1',5122:'<i2',5120:'i1'}[a['componentType']])
        return np.ndarray((a['count'],n),dtype=dt,buffer=self.bin,offset=v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',dt.itemsize*n),dt.itemsize)).copy()
    def add(self,data,a,index=False):
        while len(self.bin)%4:self.bin.append(0)
        offset=len(self.bin);self.bin.extend(data.tobytes());v=self.doc['bufferViews'];v.append(dict(buffer=0,byteOffset=offset,byteLength=data.nbytes,target=34963 if index else 34962))
        row={k:a[k] for k in ['type','componentType','normalized'] if k in a}
        if 'min' in a:row.update(min=data.min(axis=0).tolist(),max=data.max(axis=0).tolist())
        row.update(count=len(data),bufferView=len(v)-1);self.doc['accessors'].append(row);return len(self.doc['accessors'])-1
    def save(self,path):
        while len(self.bin)%4:self.bin.append(0)
        self.doc['buffers'][0]['byteLength']=len(self.bin);s=json.dumps(self.doc,ensure_ascii=False,separators=(',',':')).encode();s+=b' '*(-len(s)%4)
        path.write_bytes(struct.pack('<4sIIII',b'glTF',2,28+len(s)+len(self.bin),len(s),0x4e4f534a)+s+struct.pack('<I4s',len(self.bin),b'BIN\0')+self.bin)
def meshes(g):
    return {n['name']:g.doc['meshes'][n['mesh']]['primitives'] for n in g.doc['nodes'] if 'mesh' in n}
detail=Glb(D/'资产/近景构件.glb');chairs=Glb(D/'资产/餐厅原型.glb')
reeds=Glb(D/'资产/岸缘草叶.glb')
notes=[]
for file in ['公共家具','家具轮廓','plaza','teaching','west','site','entrance','dock','室内结构','juewen','theatre']:
    g=Glb(D.parent/'Phase10/实时'/(file+'.glb'));furn='家具' in file
    changed=[]
    for name,original in meshes(g).items():
        reed=file=='dock' and name=='朱雀河低岸草丛'
        src=reeds if reed else chairs if furn else detail;detail_prims=meshes(src)
        key=name+('__LOD' if file=='家具轮廓' and name=='餐椅' else '__11')
        if key not in detail_prims or (file=='家具轮廓' and name!='餐椅'):continue
        plist=detail_prims[key];new=[];old=original[0]['attributes'];prev=g.array(old['POSITION'])
        coords=np.concatenate([src.array(p['attributes']['POSITION']) for p in plist])
        if not furn and max(np.max(abs(coords.min(0)-prev.min(0))),np.max(abs(coords.max(0)-prev.max(0))))>.12:
            notes.append([file,name,'坐标系与编辑母本不同，保留原导出']);continue
        for p in plist:
            attrs=p['attributes']
            out={k:g.add(src.array(i),src.doc['accessors'][i]) for k,i in attrs.items()}
            if not furn and not reed:
                missing=set(old)-set(out)
                if missing:
                    tree=KDTree(len(prev))
                    for i,pt in enumerate(prev):tree.insert(pt,i)
                    tree.balance()
                    nearest=[tree.find(pt)[1] for pt in src.array(attrs['POSITION'])]
                    for k in missing:
                        i=old[k];out[k]=g.add(g.array(i)[nearest],g.doc['accessors'][i])
                mat=original[0]['material']
            else:
                m=src.doc['materials'][p['material']];names=[m2['name'] for m2 in g.doc['materials']]
                if m['name'] not in names:g.doc['materials'].append(copy.deepcopy(m))
                mat=next(i for i,m2 in enumerate(g.doc['materials']) if m2['name']==m['name'])
            i=p['indices'];new.append(dict(attributes=out,indices=g.add(src.array(i),src.doc['accessors'][i],True),material=mat))
        original[:]=new;changed.append(name)
    if changed:g.save(D/'实时'/(file+'.glb'))
    notes.append([file,changed])
(D/'核验/几何同步.json').write_text(json.dumps(notes,ensure_ascii=False,indent=1))
