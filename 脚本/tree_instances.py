"""Transfer Blender's final tree translations to the existing instanced glTF, soil and stakes."""
import json,math,struct
from pathlib import Path
root=Path(__file__).resolve().parents[1]
previous=root.parent/'Phase11/实时/planting.glb'
blob=previous.read_bytes()
js_size=struct.unpack_from('<I',blob,12)[0]
doc=json.loads(blob[20:20+js_size]);binary=bytearray(blob[28+js_size:])
moves=json.loads((root/'核验/起孟楼外乔木移栽.json').read_text())
def gl(v):return (v[0],v[2],-v[1])
def values(index):
    a=doc['accessors'][index];view=doc['bufferViews'][a['bufferView']]
    assert a['componentType']==5126 and a['type']=='VEC3'
    base=view.get('byteOffset',0)+a.get('byteOffset',0);stride=view.get('byteStride',12)
    return [(base+i*stride,struct.unpack_from('<3f',binary,base+i*stride)) for i in range(a['count'])]
def adjust(index,matches,delta):
    rows=values(index)
    for off,v in rows:
        if matches(v):struct.pack_into('<3f',binary,off,*(x+d for x,d in zip(v,delta)))
    a=doc['accessors'][index]
    if 'min' in a or 'max' in a:
        xyz=list(zip(*(v for _,v in values(index))))
        a['min']=[min(k) for k in xyz];a['max']=[max(k) for k in xyz]
    return sum(matches(v) for _,v in rows)
confirm=[]
for m in moves:
    old,new=gl(m['before']),gl(m['after']);delta=tuple(n-o for o,n in zip(old,new));count=0;fixtures={}
    for node in doc['nodes']:
        attrs=node.get('extensions',{}).get('EXT_mesh_gpu_instancing',{}).get('attributes',{})
        if '落叶乔木' in node.get('name','') and 'TRANSLATION' in attrs:
            index=attrs['TRANSLATION']
            if any(math.dist(old,v)<.001 for _,v in values(index)):
                count+=adjust(index,lambda v:math.dist(old,v)<.001,delta)
        if node.get('name') in m['fixtureVertices']:
            fixtures[node['name']]=sum(adjust(p['attributes']['POSITION'],lambda v:math.hypot(v[0]-old[0],v[2]-old[2])<.99,delta) for p in doc['meshes'][node['mesh']]['primitives'])
    assert count==1 and all(bool(fixtures[n])==bool(nv) for n,nv in m['fixtureVertices'].items()),(count,fixtures)
    confirm.append({'instance':m['object'],'changedInstances':count,'runtimePosition':new,'movedFixtureVertices':fixtures})
data=json.dumps(doc,ensure_ascii=False,separators=(',',':')).encode();data+=b' '*(-len(data)%4)
out=struct.pack('<4sIIII',b'glTF',2,28+len(data)+len(binary),len(data),0x4e4f534a)+data+struct.pack('<II',len(binary),0x004e4942)+binary
(root/'实时/planting.glb').write_bytes(out)
(root/'核验/乔木实时实例校对.json').write_text(json.dumps(confirm,ensure_ascii=False,indent=2))
