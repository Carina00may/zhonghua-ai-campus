"""Make the intermediate-distance furniture from the same unrounded source parts and material colors."""
import struct,json
from pathlib import Path
from furniture_specs import furniture_parts
out=Path(__file__).resolve().parents[1]
colors={'wood':'c9bba2','green':'3d7658','yellow':'e0b950','steel':'575e5c','felt':'78887c','counter':'aaa9a2'}
parts=furniture_parts('wood','green','steel','counter','yellow','felt')
buf=bytearray();acc=[];views=[];meshes=[];nodes=[]
def stream(a,kind,typ,count,fmt,lo=None,hi=None):
    buf.extend(bytes(-len(buf)%4));offset=len(buf);buf.extend(struct.pack('<'+str(len(a))+fmt,*a))
    views.append(dict(buffer=0,byteOffset=offset,byteLength=len(buf)-offset))
    ac=dict(bufferView=len(views)-1,componentType=kind,count=count,type=typ)
    if lo is not None:ac.update(min=lo,max=hi)
    if kind==5121:ac['normalized']=True
    acc.append(ac);return len(acc)-1
for name,pieces in parts.items():
    pos=[];normal=[];col=[];idx=[]
    for mat,x,y,z,w,d,h in pieces:
        corners=[(x+a*w/2,z+c*h,-y-b*d/2) for c in (0,1) for a,b in [(-1,-1),(1,-1),(1,1),(-1,1)]]
        rgb=tuple(int(colors[mat][i:i+2],16)/255 for i in (0,2,4))
        for face,n in zip([(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],[(0,-1,0),(0,1,0),(0,0,1),(1,0,0),(0,0,-1),(-1,0,0)]):
            j=len(pos);idx.extend(j+i for i in (0,1,2,0,2,3))
            for i in face:
                p=corners[i];pos.append(p);normal.extend(n);col.extend(round(255*((v+.055)/1.055)**2.4*(.85+.15*min(1,p[1]/.5))) for v in rgb)
    vert=stream([v for p in pos for v in p],5126,'VEC3',len(pos),'f',list(map(min,zip(*pos))),list(map(max,zip(*pos))))
    nor=stream(normal,5126,'VEC3',len(pos),'f')
    # glTF vertex attributes require a four-byte stride, use RGBA for normalized color.
    rgba=[val for j in range(0,len(col),3) for val in [*col[j:j+3],255]]
    color=stream(rgba,5121,'VEC4',len(pos),'B');ix=stream(idx,5123,'SCALAR',len(idx),'H')
    nodes.append(dict(name=name,mesh=len(meshes)));meshes.append(dict(primitives=[dict(attributes=dict(POSITION=vert,NORMAL=nor,COLOR_0=color),indices=ix,material=0)]))
buf.extend(bytes(-len(buf)%4))
doc=dict(asset={'version':'2.0'},scenes=[dict(nodes=list(range(len(nodes))))],scene=0,nodes=nodes,meshes=meshes,accessors=acc,bufferViews=views,buffers=[dict(byteLength=len(buf))],materials=[dict(name='共享家具饰面',pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.58))])
j=json.dumps(doc,separators=(',',':'),ensure_ascii=False).encode();j+=b' '*(-len(j)%4)
(out/'实时/家具轮廓.glb').write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(buf),len(j),b'JSON')+j+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
