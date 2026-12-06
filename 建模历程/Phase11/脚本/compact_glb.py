"""Strip superseded vertex streams from static campus partitions, preserving every referenced byte."""
import json,struct
from pathlib import Path
D=Path(__file__).resolve().parents[1];stats={}
for filename in ['公共家具','家具轮廓','plaza','teaching','west','entrance','dock']:
    p=D/'实时'/(filename+'.glb');raw=p.read_bytes();sz=struct.unpack_from('<I',raw,12)[0]
    d=json.loads(raw[20:20+sz]);buf=raw[28+sz:]
    assert not any(key in d for key in ('animations','skins'))
    accessor_refs=[]
    for mesh in d['meshes']:
        for prim in mesh['primitives']:
            assert 'extensions' not in prim
            accessor_refs.extend((prim['attributes'],k) for k in prim['attributes'])
            if 'indices' in prim:accessor_refs.append((prim,'indices'))
            for target in prim.get('targets',[]):accessor_refs.extend((target,k) for k in target)
    for n in d['nodes']:
        inst=n.get('extensions',{}).get('EXT_mesh_gpu_instancing',{}).get('attributes',{})
        accessor_refs.extend((inst,k) for k in inst)
    used=sorted({obj[k] for obj,k in accessor_refs});remap={old:new for new,old in enumerate(used)}
    for obj,k in accessor_refs:obj[k]=remap[obj[k]]
    d['accessors']=[d['accessors'][i] for i in used]
    assert all('sparse' not in a for a in d['accessors'])
    targets=[a for a in [*d['accessors'],*d.get('images',[])] if 'bufferView' in a]
    used=sorted({a['bufferView'] for a in targets});remap={};out=bytearray();views=[]
    for old in used:
        view=d['bufferViews'][old].copy();assert not view.get('extensions') and view['buffer']==0
        start=view.pop('byteOffset',0);data=buf[start:start+view['byteLength']]
        out.extend(b'\0'*(-len(out)%4));view['byteOffset']=len(out);out.extend(data)
        remap[old]=len(views);views.append(view)
    for a in targets:a['bufferView']=remap[a['bufferView']]
    d['bufferViews']=views;out.extend(b'\0'*(-len(out)%4));d['buffers'][0]['byteLength']=len(out)
    s=json.dumps(d,ensure_ascii=False,separators=(',',':')).encode();s+=b' '*(-len(s)%4)
    result=struct.pack('<4sIIII',b'glTF',2,28+len(s)+len(out),len(s),0x4e4f534a)+s+struct.pack('<I4s',len(out),b'BIN\0')+out
    stats[filename]=[len(raw),len(result)]
    tmp=p.with_suffix('.tmp');tmp.write_bytes(result);tmp.replace(p)
(D/'核验/分区压缩字节.json').write_text(json.dumps(stats,ensure_ascii=False,indent=1))
