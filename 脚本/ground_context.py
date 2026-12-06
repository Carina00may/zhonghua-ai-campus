"""Project the actual canopy and path-light positions into the ground shader's two channels."""
import json,struct,math
from pathlib import Path
out=Path(__file__).resolve().parents[1]/'实时';blob=(out/'planting.glb').read_bytes();n=struct.unpack_from('<I',blob,12)[0];d=json.loads(blob[20:20+n]);data=blob[28+n:]
def translations(index):
    a=d['accessors'][index];v=d['bufferViews'][a['bufferView']];off=v.get('byteOffset',0)+a.get('byteOffset',0)
    return [struct.unpack_from('<3f',data,off+i*v.get('byteStride',12)) for i in range(a['count'])]
field=bytearray(320*320*2)
def splat(x,z,r,ch):
    u=(x+320)/2;v=(z+280)/2
    for i in range(max(0,int(u-r)),min(320,int(u+r)+1)):
        for j in range(max(0,int(v-r)),min(320,int(v+r)+1)):
            q=math.hypot(i+.5-u,j+.5-v)/r;idx=2*(j*320+i)+ch;field[idx]=max(field[idx],round(255*max(0,1-q*q)**2))
for node in d['nodes']:
    if '落叶乔木' not in node.get('name',''):continue
    tr=node.get('extensions',{}).get('EXT_mesh_gpu_instancing',{}).get('attributes',{}).get('TRANSLATION')
    for x,y,z in translations(tr) if tr is not None else [node.get('translation',(0,0,0))]:splat(x,z,3.6,0)
for x,y,z in json.loads((out/'路灯坐标.json').read_text()):splat(x,z,3.2 if y>1 else 1.8,1)
(out/'树冠与灯位.bin').write_bytes(field)
