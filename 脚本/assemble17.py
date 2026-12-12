"""Merge flat static Blender deltas into Phase16 GLBs, keeping the original meshopt streams intact."""
import json
import struct
import sys
from pathlib import Path

codec = 'EXT_meshopt_compression'


def read(path):
    raw = path.read_bytes()
    end = 20 + struct.unpack_from('<I', raw, 12)[0]
    return json.loads(raw[20:end]), raw[end+8:]


class Package:
    def __init__(self):
        self.doc = dict(asset={'version':'2.0'}, scene=0, scenes=[{'nodes':[]}])
        self.binary = bytearray()
        self.fallback = 0
        self.external = []

    def add(self, path, omit):
        src, binary = read(path)
        cache = {}
        assert len(src['scenes']) == 1 and not src.get('animations')
        def copy(kind, i):
            key = kind, i
            if key in cache:
                return cache[key]
            item = src[kind][i]
            output = self.doc.setdefault(kind, [])
            dest = cache[key] = len(output)
            output.append(item)
            if kind == 'nodes':
                assert 'children' not in item and 'extensions' not in item
                if 'mesh' in item:item['mesh'] = copy('meshes', item['mesh'])
            elif kind == 'meshes':
                for prim in item['primitives']:
                    prim['attributes'] = {k:copy('accessors',v) for k,v in prim['attributes'].items()}
                    for k,t in [('indices','accessors'),('material','materials')]:
                        if k in prim: prim[k] = copy(t, prim[k])
            elif kind in ('accessors','images') and 'bufferView' in item:
                item['bufferView'] = copy('bufferViews',item['bufferView'])
            elif kind == 'materials':
                def textures(data):
                    for k,v in data.items():
                        if k.endswith('Texture') and isinstance(v,dict):
                            v['index'] = copy('textures',v['index'])
                        elif isinstance(v,dict):textures(v)
                textures(item)
            elif kind == 'textures':
                item['source'] = copy('images',item['source'])
                if 'sampler' in item:item['sampler'] = copy('samplers',item['sampler'])
            elif kind == 'bufferViews':
                physical = item.get('extensions',{}).get(codec,item)
                if physical['buffer'] >= 2:
                    external=src['buffers'][physical['buffer']]
                    assert 'uri' in external and physical is item
                    if external not in self.external:self.external.append(external)
                    physical['buffer']=2+self.external.index(external)
                    return dest
                assert physical['buffer'] == 0
                start = physical.get('byteOffset',0)
                physical['byteOffset'] = len(self.binary)
                self.binary.extend(binary[start:start+physical['byteLength']])
                self.binary.extend(bytes(-len(self.binary)%4))
                if physical is not item:
                    assert item['buffer']==1
                    item['byteOffset'] = self.fallback
                    self.fallback += (item['byteLength']+3)//4*4
            return dest
        seen=set()
        for i in src['scenes'][0]['nodes']:
            name=src['nodes'][i]['name']
            if name in omit:seen.add(name)
            else:self.doc['scenes'][0]['nodes'].append(copy('nodes',i))
        assert seen==set(omit), (path,set(omit)-seen)
        for key in ('extensionsUsed','extensionsRequired'):
            if key in src:self.doc[key]=sorted(set(self.doc.get(key,[]))|set(src[key]))

    def save(self,path):
        self.doc['buffers']=[{'byteLength':len(self.binary)}]
        if self.fallback:
            self.doc['buffers'].append({'byteLength':self.fallback,'extensions':{codec:{'fallback':True}}})
        assert not self.external or self.fallback
        self.doc['buffers'].extend(self.external)
        meta=json.dumps(self.doc,ensure_ascii=False,separators=(',',':')).encode()
        meta+=b' '*(-len(meta)%4)
        path.write_bytes(struct.pack('<4s4I',b'glTF',2,28+len(meta)+len(self.binary),len(meta),0x4e4f534a)+meta+
                         struct.pack('<I4s',len(self.binary),b'BIN\0')+self.binary)

if __name__ == '__main__':
    baseline, deltas, target = map(Path, sys.argv[1:4])
    removed = json.loads((deltas/'removed.json').read_text())
    for path in sorted(deltas.glob('*.glb')):
        result=Package()
        result.add(baseline/path.name, removed.get(path.stem,[]))
        result.add(path,[])
        result.save(target/path.name)
