"""Pack repeated glTF root transforms by shared mesh and a 70 m cell, preserving world transforms."""
import json,struct,math
from pathlib import Path
def pack(path):
    raw=path.read_bytes();n=struct.unpack_from('<I',raw,12)[0];doc=json.loads(raw[20:20+n]);buf=bytearray(raw[28+n:])
    if 'EXT_mesh_gpu_instancing' in doc.get('extensionsUsed',[]):return
    nodes=doc['nodes'];ids=doc['scenes'][0]['nodes']
    assert sorted(ids)==list(range(len(nodes))) and not any('children' in n for n in nodes)
    groups={}
    for i,n in enumerate(nodes):
        pos=n.get('translation',[0,0,0]);groups.setdefault((n['mesh'],math.floor(pos[0]/70),math.floor(pos[2]/70)),[]).append(i)
    dst=[]
    def add(arr):
        d=len(arr[0]);at=len(buf)
        for a in arr:buf.extend(struct.pack('<'+'f'*d,*a))
        vi=len(doc['bufferViews']);doc['bufferViews'].append(dict(buffer=0,byteOffset=at,byteLength=len(buf)-at, target=34962))
        doc['accessors'].append(dict(bufferView=vi,componentType=5126,count=len(arr),type='VEC'+str(d),min=list(map(min,zip(*arr))),max=list(map(max,zip(*arr)))))
        return len(doc['accessors'])-1
    for (mesh,x,z),idx in groups.items():
        if len(idx)==1:dst.append(nodes[idx[0]]);continue
        attrs={key.upper():add([nodes[i].get(key,default) for i in idx]) for key,default in [('translation',[0,0,0]),('rotation',[0,0,0,1]),('scale',[1,1,1])]}
        dst.append(dict(name=f'{nodes[idx[0]]["name"]} [{x},{z}]',mesh=mesh,extensions={'EXT_mesh_gpu_instancing':{'attributes':attrs}}))
    doc['nodes']=dst;doc['scenes'][0]['nodes']=list(range(len(dst)))
    for key in ('extensionsUsed','extensionsRequired'):doc.setdefault(key,[]).append('EXT_mesh_gpu_instancing')
    doc['buffers'][0]['byteLength']=len(buf);j=json.dumps(doc,ensure_ascii=False,separators=(',',':')).encode();j+=b' '*(-len(j)%4);buf+=b'\x00'*(-len(buf)%4)
    path.write_bytes(struct.pack('<4sIIII',b'glTF',2,28+len(j)+len(buf),len(j),0x4e4f534a)+j+struct.pack('<II',len(buf),0x004e4942)+buf)
if __name__=='__main__':pack(Path(__file__).resolve().parents[1]/'实时/planting.glb')
