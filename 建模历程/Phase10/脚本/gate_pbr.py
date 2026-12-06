"""The procedural shuttering node is not serializable in glTF. Supply its measured midtone to GLB consumers."""
import json,struct
from pathlib import Path
D=Path(__file__).resolve().parents[1];f=D/'实时/entrance.glb';raw=f.read_bytes();j=struct.unpack_from('<I',raw,12)[0];d=json.loads(raw[20:20+j])
for m in d['materials']:
 if m['name']=='10 校门 · 浅灰清水混凝土':m['pbrMetallicRoughness']['baseColorFactor']=[((v/255+.055)/1.055)**2.4 for v in (212,207,188)]+[1]
t=json.dumps(d,ensure_ascii=False,separators=(',',':')).encode();t+=b' '*((-len(t))%4);tail=raw[20+j:];f.write_bytes(struct.pack('<4sIIII',b'glTF',2,20+len(t)+len(tail),len(t),0x4e4f534a)+t+tail)
