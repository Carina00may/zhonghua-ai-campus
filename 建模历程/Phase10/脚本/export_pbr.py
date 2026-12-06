"""Update portable glTF PBR factors without resampling UV, normals, indices or image buffers."""
from pathlib import Path
import json,struct
D=Path(__file__).resolve().parents[1];src=D.parent/'Phase09/实时'
palette=json.loads((D/'实时/材质基准.json').read_text());changes={}
def linear(s):
 return [((n+.055)/1.055)**2.4 if n>.04045 else n/12.92 for n in (int(s[i:i+2],16)/255 for i in (1,3,5))]
for original in src.glob('*.glb'):
 b=original.read_bytes();j=struct.unpack_from('<I',b,12)[0];doc=json.loads(b[20:20+j]);log=[]
 for m in doc.get('materials',[]):
  n=m['name'];p=m.setdefault('pbrMetallicRoughness',{});factor=p.get('baseColorFactor',[1,1,1,1]);r=palette.get(n)
  if r:
   p.update(baseColorFactor=linear(r['srgb'])+[factor[-1]],metallicFactor=r['metalness'],roughnessFactor=r['roughness']);log.append(n)
  if '低铁' in n or '淡青建筑玻璃' in n:
   p.update(roughnessFactor=.14 if '淡青' in n else .09,metallicFactor=.035);log.append(n)
 if original.name=='site.glb':
  old={i for i,n in enumerate(doc['nodes']) if '主入口校名墙' in n.get('name','') or '中文校名' in n.get('name','')}
  for node in [*doc['scenes'],*doc['nodes']]:
   for key in ['nodes','children']:
    if key in node:node[key]=[i for i in node[key] if i not in old]
 changes[original.name]=log
 t=json.dumps(doc,ensure_ascii=False,separators=(',',':')).encode();t+=b' '*((-len(t))%4);binary=b[20+j:]
 (D/'实时'/original.name).write_bytes(struct.pack('<4sIIII',b'glTF',2,20+len(t)+len(binary),len(t),0x4e4f534a)+t+binary)
(D/'核验/分区材质导出.json').write_text(json.dumps(changes,ensure_ascii=False,indent=1))
