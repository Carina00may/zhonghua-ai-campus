"""Split the existing flat, static Juewen GLB into its shell and indoor details."""
import copy
import json
import struct
import sys
from pathlib import Path


def subset(original, binary, nodes):
    result = {'asset':original['asset'], 'scene':0, 'scenes':[{'nodes':list(range(len(nodes)))}],
              'nodes':copy.deepcopy(nodes), 'buffers':[{'byteLength':0}]}
    remaps = {}
    packed = bytearray()

    def take(kind, index):
        table = remaps.setdefault(kind,{})
        if index in table:
            return table[index]
        items = result.setdefault(kind,[])
        item = copy.deepcopy(original[kind][index])
        table[index] = dest = len(items)
        items.append(item)
        if kind=='meshes':
            for primitive in item['primitives']:
                primitive['attributes']={k:take('accessors',v) for k,v in primitive['attributes'].items()}
                primitive['indices']=take('accessors',primitive['indices'])
                primitive['material']=take('materials',primitive['material'])
        elif kind=='accessors' or kind=='images':
            item['bufferView']=take('bufferViews',item['bufferView'])
        elif kind=='bufferViews':
            assert item['buffer']==0
            off=item.get('byteOffset',0)
            item['byteOffset']=len(packed)
            packed.extend(binary[off:off+item['byteLength']])
            packed.extend(bytes(-len(packed)%4))
        elif kind=='materials':
            # Current authored materials reference colour textures and optional emission strength.
            pbr=item['pbrMetallicRoughness']
            for k,v in pbr.items():
                if k.endswith('Texture'):
                    v['index']=take('textures',v['index'])
            for k,v in item.items():
                if k.endswith('Texture'):
                    v['index']=take('textures',v['index'])
            for ext in item.get('extensions',{}):
                if ext not in result.setdefault('extensionsUsed',[]):
                    result['extensionsUsed'].append(ext)
        elif kind=='textures':
            item['source']=take('images',item['source'])
            item['sampler']=take('samplers',item['sampler'])
        return dest

    for n in result['nodes']:
        assert 'children' not in n and 'skin' not in n
        n['mesh']=take('meshes',n['mesh'])
    result['buffers'][0]['byteLength']=len(packed)
    header=json.dumps(result,ensure_ascii=False,separators=(',',':')).encode()
    header+=b' '*(-len(header)%4)
    return (struct.pack('<4s4I',b'glTF',2,28+len(header)+len(packed),len(header),0x4e4f534a)
            +header+struct.pack('<I4s',len(packed),b'BIN\0')+packed)


def split(directory):
    source=directory/'juewen.glb'
    raw=source.read_bytes()
    end=20+struct.unpack_from('<I',raw,12)[0]
    model=json.loads(raw[20:end])
    assert 'extensionsRequired' not in model and 'animations' not in model
    assert model['scenes'][0]['nodes']==list(range(len(model['nodes'])))
    core=[]
    details=[]
    for n in model['nodes']:
        name=n['name']
        # Support for all three floors, stairs, real walls and lobby pillars is resident.
        if name.startswith('ZHC-004') or any(f in name for f in ['承重柱','公共楼板','楼梯踏步','梯段扶手','门厅与梁']):
            core.append(n)
        else:
            details.append(n)
    assert core and details and any(n['name']=='L3_球场木地板' for n in details)
    assert any(n['name']=='ZHC-004 | 大跨首层基板' for n in core)
    (directory/'juewen-shell.glb').write_bytes(subset(model,raw[end+8:],core))
    source.write_bytes(subset(model,raw[end+8:],details))


if __name__=='__main__':
    split(Path(sys.argv[1]))
