"""Validate GLB binary spans, image containment, per-region counts, and instancing payloads."""
from pathlib import Path
import json, struct, hashlib
out=Path(__file__).resolve().parents[1];report=[]
for p in sorted((out/'实时').glob('*.glb')):
    raw=p.read_bytes();magic,ver,total=struct.unpack_from('<4sII',raw);assert magic==b'glTF' and ver==2 and total==len(raw)
    ln,tag=struct.unpack_from('<I4s',raw,12);assert tag==b'JSON';j=json.loads(raw[20:20+ln]);nb,btag=struct.unpack_from('<I4s',raw,20+ln);assert btag==b'BIN\x00' and len(raw)==28+ln+nb
    assert not any('uri' in b for b in j['buffers']+j.get('images',[]))
    for buf in j['bufferViews']:assert buf.get('byteOffset',0)+buf['byteLength']<=nb
    A=j['accessors'];M=j['meshes'];N=j['nodes'];instances=0;tri=0
    for n in N:
        if 'mesh' not in n:continue
        ext=n.get('extensions',{}).get('EXT_mesh_gpu_instancing')
        count=A[ext['attributes']['TRANSLATION']]['count'] if ext else 1;instances+=count
        for prim in M[n['mesh']]['primitives']:
            if prim.get('mode',4)==4:tri+=count*(A[prim['indices']]['count']//3 if 'indices' in prim else A[prim['attributes']['POSITION']]['count']//3)
    report.append(dict(file=p.name,bytes=len(raw),sha256=hashlib.sha256(raw).hexdigest(),nodes=len(N),meshes=len(M),materials=len(j.get('materials',[])),textures=len(j.get('textures',[])),extensions=j.get('extensionsUsed',[]),instances=instances,triangles_expanded=tri,external_dependencies=0))
(out/'核验/GLB检查.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
