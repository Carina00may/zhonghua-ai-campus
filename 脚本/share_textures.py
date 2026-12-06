"""Move byte-identical embedded image buffers into content-addressed shared resources."""
import hashlib
import json
import struct
from collections import defaultdict
from pathlib import Path

web = Path(__file__).resolve().parents[1] / '实时'
images = defaultdict(list)
models = {}
for path in sorted(web.glob('*.glb')):
    raw = path.read_bytes()
    end = 20 + struct.unpack_from('<I', raw, 12)[0]
    doc = json.loads(raw[20:end])
    binary = raw[end+8:]
    models[path] = (doc, binary)
    for image in doc.get('images', []):
        if 'bufferView' not in image:
            continue
        index = image['bufferView']
        view = doc['bufferViews'][index]
        if view['buffer'] != 0:
            continue
        start = view.get('byteOffset', 0)
        data = binary[start:start+view['byteLength']]
        digest = hashlib.sha256(data).hexdigest()
        extension = {'image/jpeg': 'jpg', 'image/png': 'png'}[image['mimeType']]
        images[(digest,extension)].append((path,index))

changed = defaultdict(dict)
for (digest,extension), occurrences in images.items():
    if len(occurrences) < 2:
        continue
    name = 'texture-' + digest[:16] + '.' + extension
    for path,index in occurrences:
        changed[path][index] = name

for path, shared in changed.items():
    doc, original = models[path]
    packed = bytearray()
    for i,view in enumerate(doc['bufferViews']):
        # Compressed views refer to the virtual fallback buffer. The extension
        # stores the actual encoded bytes in buffer 0.
        physical = view.get('extensions',{}).get('EXT_meshopt_compression',view)
        if physical['buffer'] != 0:
            continue
        start = physical.get('byteOffset',0)
        data = original[start:start+physical['byteLength']]
        assert len(data) == physical['byteLength']
        if i in shared:
            target = web/shared[i]
            if target.exists():
                assert target.read_bytes() == data
            else:
                target.write_bytes(data)
            physical.update(buffer=len(doc['buffers']),byteOffset=0)
            doc['buffers'].append({'uri':target.name,'byteLength':len(data)})
        else:
            physical['byteOffset'] = len(packed)
            packed.extend(data)
            packed.extend(bytes(-len(packed)%4))
            assert packed[physical['byteOffset']:physical['byteOffset']+len(data)] == data
    doc['buffers'][0]['byteLength'] = len(packed)
    header = json.dumps(doc,ensure_ascii=False,separators=(',',':')).encode()
    header += b' '*(-len(header)%4)
    path.write_bytes(struct.pack('<4s4I',b'glTF',2,28+len(header)+len(packed),len(header),0x4e4f534a)
                     +header+struct.pack('<I4s',len(packed),b'BIN\0')+packed)
    print(path.name, len(original)-len(packed))
