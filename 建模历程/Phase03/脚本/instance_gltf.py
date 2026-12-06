"""Coalesce linked seat mesh nodes emitted by Blender 4.3 into EXT_mesh_gpu_instancing."""
from pathlib import Path
import json,struct
def pack(path):
    raw=path.read_bytes();size=struct.unpack_from('<I',raw,12)[0]
    doc=json.loads(raw[20:20+size]);buf=bytearray(raw[28+size:]);nodes=doc['nodes']
    seat=next(n for n in nodes if n.get('name')=='Theatre_Seats')
    ids=seat['children'];chairs=[nodes[i] for i in ids]
    assert len(set(n['mesh'] for n in chairs))==1 and all(set(n).issubset({'name','translation','mesh','extras'}) for n in chairs)
    transform=[n.get('translation',[0,0,0]) for n in chairs];off=len(buf)
    for t in transform:buf.extend(struct.pack('<3f',*t))
    vi=len(doc['bufferViews']);doc['bufferViews'].append(dict(buffer=0,byteOffset=off,byteLength=len(buf)-off))
    ai=len(doc['accessors']);doc['accessors'].append(dict(bufferView=vi,componentType=5126,count=len(ids),type='VEC3',min=list(map(min,zip(*transform))),max=list(map(max,zip(*transform)))))
    first=chairs[0];first.pop('translation',None);first['name']='Seat_LOD1_instances';first['extensions']={'EXT_mesh_gpu_instancing':{'attributes':{'TRANSLATION':ai}}}
    skip=set(ids[1:]);seat['children']=ids[:1]
    remap={i:j for j,i in enumerate(k for k in range(len(nodes)) if k not in skip)}
    doc['nodes']=[n for i,n in enumerate(nodes) if i not in skip]
    for n in doc['nodes']:
        if 'children' in n:n['children']=[remap[i] for i in n['children']]
    for scene in doc['scenes']:scene['nodes']=[remap[i] for i in scene['nodes']]
    for key in ('extensionsUsed','extensionsRequired'):doc.setdefault(key,[]).append('EXT_mesh_gpu_instancing')
    doc['buffers'][0]['byteLength']=len(buf)
    j=json.dumps(doc,ensure_ascii=False,separators=(',',':')).encode();j+=b' '*(-len(j)%4);buf+=b'\0'*(-len(buf)%4)
    path.write_bytes(struct.pack('<4sIIII',b'glTF',2,28+len(j)+len(buf),len(j),0x4e4f534a)+j+struct.pack('<II',len(buf),0x004e4942)+buf)
if __name__=='__main__':
    for name in ('Interior','山峰剧场'):pack(Path(__file__).resolve().parents[1]/'实时'/(name+'.glb'))
