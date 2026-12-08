"""Split the two flat, textured-by-vertex-colour legacy packages without re-encoding vertices."""
import copy
import json
import struct
from collections import defaultdict
from pathlib import Path

web=Path(__file__).resolve().parents[1]/'实时'
codec='EXT_meshopt_compression'

def split(source,classify):
    raw=(web/source).read_bytes()
    end=20+struct.unpack_from('<I',raw,12)[0]
    gltf=json.loads(raw[20:end])
    binary=memoryview(raw)[end+8:]
    assert not gltf.get('textures') and gltf['scenes'][0]['nodes']==list(range(len(gltf['nodes'])))
    groups=defaultdict(list)
    for node in gltf['nodes']:
        assert 'children' not in node
        if 'mesh' in node: groups[classify(node)].append(node)
    for file,nodes in groups.items():
        doc={k:copy.deepcopy(gltf[k]) for k in ('asset','extensionsUsed','extensionsRequired','materials')}
        doc.update(scene=0,scenes=[{'nodes':list(range(len(nodes)))}],nodes=copy.deepcopy(nodes))
        data=bytearray()
        fallback=0
        remap=defaultdict(dict)
        def take(kind,i):
            nonlocal fallback
            if i in remap[kind]:return remap[kind][i]
            items=doc.setdefault(kind,[])
            n=remap[kind][i]=len(items)
            obj=copy.deepcopy(gltf[kind][i])
            items.append(obj)
            if kind=='meshes':
                for p in obj['primitives']:
                    p['indices']=take('accessors',p['indices'])
                    p['attributes']={k:take('accessors',v) for k,v in p['attributes'].items()}
            elif kind=='accessors':
                obj['bufferView']=take('bufferViews',obj['bufferView'])
            else:
                span=obj.get('extensions',{}).get(codec,obj)
                off=span.get('byteOffset',0)
                span['byteOffset']=len(data)
                data.extend(binary[off:off+span['byteLength']])
                data.extend(bytes(-len(data)%4))
                if span is not obj:
                    obj['byteOffset']=fallback
                    fallback+=(obj['byteLength']+3)//4*4
            return n
        for n in doc['nodes']:
            if 'mesh' in n:n['mesh']=take('meshes',n['mesh'])
        doc['buffers']=[{'byteLength':len(data)},{'byteLength':fallback,'extensions':{codec:{'fallback':True}}}]
        header=json.dumps(doc,separators=(',',':'),ensure_ascii=False).encode()
        header+=b' '*(-len(header)%4)
        (web/file).write_bytes(struct.pack('<4s4I',b'glTF',2,28+len(header)+len(data),len(header),0x4e4f534a)+header+struct.pack('<I4s',len(data),b'BIN\0')+data)
        print(file,len(nodes),len(data))
split('reading.glb',lambda n:'reading-lounge.glb' if n['translation'][1]<3 else 'reading-library.glb')
split('室内结构.glb',lambda n:'interior-'+n['extras']['buildingId']+'.glb')
