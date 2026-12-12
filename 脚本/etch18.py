"""Project authored mesh edges for two inline, network-free transition drawings."""
import bpy,math,re
from pathlib import Path
root=Path(__file__).resolve().parents[1]
def trace(prefix,parts,view,limit):
    segments=set()
    for obj in bpy.context.scene.objects:
        if not obj.name.startswith(prefix) or not any(s in obj.name for s in parts) or obj.type!='MESH':continue
        for edge in obj.data.edges:
            a,b=[obj.matrix_world@obj.data.vertices[i].co for i in edge.vertices]
            if (a-b).length<limit:continue
            ends=tuple(sorted(tuple(round(t,1) for t in view(p)) for p in (a,b)))
            if ends[0]!=ends[1]:segments.add(ends)
    ps=[p for edge in segments for p in edge]
    xmin,xmax=min(p[0] for p in ps),max(p[0] for p in ps)
    ymin,ymax=min(p[1] for p in ps),max(p[1] for p in ps)
    scale=min(99/(xmax-xmin),49/(ymax-ymin))
    def project(p):return (round(55+(p[0]-(xmin+xmax)/2)*scale),round(32-(p[1]-(ymin+ymax)/2)*scale))
    strokes=set(tuple(sorted([project(a),project(b)])) for a,b in segments)
    return ''.join(f'M{a[0]} {a[1]}L{b[0]} {b[1]}' for a,b in sorted(strokes) if a!=b)
html=root/'实时/campus.html';s=html.read_text()
for kind,args in [('yuanpei',('ZHC-001',('翼端砂色实墙','草坪侧连桥带窗','贯通架空方柱','连桥屋面斜采光顶'),lambda p:(-p.y+.16*p.x,p.z+.05*p.x),.80)),('yanpei',('ZHC-005',('楼梯整板木侧墙','中庭清水圆柱'),lambda p:(p.x+.65*p.y,p.z+.12*p.y),1.5))]:
    markup=f'<g class="{kind}"><path d="{trace(*args)}"/></g>'
    old=rf'<g class="{kind}">.*?</g>'
    s=re.sub(old,markup,s) if re.search(old,s) else s.replace('<g class="library">',markup+'\n <g class="library">')
html.write_text(s)
