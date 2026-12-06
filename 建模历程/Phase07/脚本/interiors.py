"""Run in Blender 4.3 with the phase-six file open. Shapely 2 provides polygon differences."""
import bpy, math, os, sys, json
from collections import defaultdict
from pathlib import Path
from mathutils import Vector
OUT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(OUT/'脚本'))
if os.environ.get('CAMPUS_GEOMETRY_LIBS'): sys.path.insert(0,os.environ['CAMPUS_GEOMETRY_LIBS'])
from shapely.geometry import Polygon
from shapely.ops import unary_union
from geometry import Builder,frame,edges
from furniture_specs import furniture_parts
s=bpy.context.scene
s.frame_set(1)
data=json.loads((OUT/'参考/校园轮廓.json').read_text())
assets={a['id']:a for a in data['assets']}
original={o['id']:o for o in s.objects if o.get('id') in assets}
def save(folder,name,value):
    (OUT/folder/name).write_text(json.dumps(value,ensure_ascii=False,indent=1))
def coll(name,parent):
    c=bpy.data.collections.new(name);parent.children.link(c);return c
top=coll('07 · 室内与灯具',s.collection)
library=bpy.data.collections.new('07 · 家具原型')
def mat(name,hexcolor,rough,metal=0):
    rgb=[int(hexcolor[i:i+2],16)/255 for i in (0,2,4)]
    color=tuple(((v+.055)/1.055)**2.4 if v>.04045 else v/12.92 for v in rgb)+(1,)
    m=bpy.data.materials.new('07 '+name);m.diffuse_color=color;m.use_nodes=True
    b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=color;b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    return m
plaster=mat('内墙暖灰','bdbbb2',.82);reveal=mat('室内梁柱','a8a79f',.77)
floor=mat('餐厅楼板','a7a69d',.68);wood=mat('白蜡木层压板','c9bba2',.57)
green=mat('餐桌绿脚','3d7658',.46,.31);yellow=mat('餐椅黄色粉末涂层','e0b950',.48,.18)
steel=mat('设备灰钢','575e5c',.4,.43);felt=mat('活动家具织物','78887c',.91)
chalk=mat('深色教学板','3a514a',.81);oak=mat('体育木地板','b18c68',.49)
line=mat('场地浅线','dfd9c4',.65);counter=mat('服务台面','aaa9a2',.39,.14)
lamps=[mat('线灯'+str(i),'f3dec1',.36) for i in range(3)]
for i,m in enumerate(lamps):
    bs=m.node_tree.nodes['Principled BSDF'];bs.inputs['Emission Color'].default_value=(1,.79,.53,1);bs.inputs['Emission Strength'].default_value=.45+i*.16
standins={}
parts=furniture_parts(wood,green,steel,counter,yellow,felt)
def make_prototype(key,items):
    vs=[];fs=[];indices=[];mats=[]
    for m,x,y,z,w,d,h in items:
        if m not in mats:mats.append(m)
        n=len(vs);vs.extend((x+a*w/2,y+b*d/2,z+c*h) for c in (0,1) for a,b in [(-1,-1),(1,-1),(1,1),(-1,1)])
        fs.extend(tuple(n+i for i in f) for f in [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]);indices.extend([mats.index(m)]*6)
    me=bpy.data.meshes.new('07 原型 '+key);me.from_pydata(vs,[],fs);me.update()
    for m in mats:me.materials.append(m)
    for p,i in zip(me.polygons,indices):p.material_index=i
    ob=bpy.data.objects.new(key,me);s.collection.objects.link(ob)
    mod=ob.modifiers.new('边缘圆角','BEVEL');mod.width=.012 if '椅' in key else .007;mod.segments=2
    bpy.context.view_layer.objects.active=ob;bpy.ops.object.modifier_apply(modifier=mod.name)
    s.collection.objects.unlink(ob);library.objects.link(ob);ob.asset_mark();standins[key]=ob
for key,items in parts.items():make_prototype(key,items)
views={}; placements=defaultdict(list); lights=[];core=[];audit={};volumes=defaultdict(list)
def roompose(F,u,v,z,U,V,Z):
    def coord(x,y,h):
        a,b=F(x,y);return [round(a,4),h,round(-b,4)]
    return [coord(u,v,z),coord(U,V,Z)]
def new(code):
    global key,b,c,used,poly,ring
    key=code;c=coll(assets[key]['name']+' · 室内',top);root=bpy.data.objects.new(key+' · 内装',None);root['id']=key;c.objects.link(root);b=Builder(root)
    ring=assets[key]['footprints_m'][0];poly=Polygon(ring,assets[key]['courtyards_m']).buffer(-.35);used=defaultdict(list)
def end():
    b.finish()
    for o in b.root.children:o['phase']=7;o['依据']='尺寸与排布为视觉推断';core.append(o)
    audit[key]=dict(新增固定构件批次数=len(b.root.children),家具实例数=len(placements[key]))
def edge(i):return list(edges(ring))[i][1:]
def rect(F,a,v,A,V):return Polygon([F(a,v),F(A,v),F(A,V),F(a,V)])
def box(n,m,F,a,v,A,V,z,Z):b.box(n,m,F,a,v,A,V,z,Z)
def put(kind,F,u,v,z,angle=0):
    x,y=F(u,v);a,b0=F(u+1,v);rot=math.atan2(b0-y,a-x)+angle
    ob=bpy.data.objects.new(kind,standins[kind].data);c.objects.link(ob);ob.location=(x,y,z);ob.rotation_euler.z=rot;ob['依据']='家具原型参照及布置推断见核验清单'
    placements[key].append([kind,round(x,4),round(z,4),round(-y,4),round(rot,6)])
def lamp(F,u,v,h,i,power=155):
    box('室内线形灯',lamps[i%3],F,u-.78,v-.052,u+.78,v+.052,h,h+.05)
    x,y=F(u,v);lights.append(dict(building=key,pos=[x,h-.12,-y],group=i%3,power=power))
    d=bpy.data.lights.new('07 室内漫射','AREA');o=bpy.data.objects.new('07 '+key+' 室内漫射',d);c.objects.link(o);o.location=(x,y,h-.08);d.shape='RECTANGLE';d.size=2.7;d.size_y=1.25;d.color=(1,.83,.63);d.energy=power*.65
    for fr,p in [(1,.65),(25,.68),(49,.63),(73,1.),(6001,.35)]:
        d.energy=power*p;d.keyframe_insert('energy',frame=fr)
def bank(F,a,A,v,z,h,kind,idx,depth=6):
    back=v+depth;mid=(a+A)/2
    if kind!='餐饮' or idx%4==0:
        box('开间分隔墙',plaster,F,a,v+(3.8 if kind=='餐饮' else .4),a+.15,back,z,h)
    box('内廊墙与门洞',plaster,F,a+.15,back-.15,A-1.42,back,z,h)
    box('门洞过梁',plaster,F,A-1.42,back-.15,A-.15,back,z+2.22,h)
    box('门侧衬板',wood,F,A-1.55,back-.17,A-1.43,back+.005,z,z+2.22)
    box('吊顶横梁',reveal,F,a,v+.14,a+.27,back-.18,h-.22,h)
    box('室内柱列',reveal,F,a+.21,v+.11,a+.52,v+.45,z,h-.22)
    box('吊顶板',plaster,F,a+.28,v+.14,A-.12,back-.22,h-.082,h)
    lamp(F,mid,v+2.65,h-.15,idx)
    if kind=='教学':
        box('教学板与收边',chalk,F,a+.16,v+1.02,a+.22,v+3.7,z+.91,z+2.05)
        for u in [a+2.15,a+4.15,a+6.15]:
            if u>A-1:continue
            for dy in (1.8,3.85):
                put('教学双桌',F,u,v+dy,z,math.pi/2);put('教学椅',F,u+.64,v+dy,z,-math.pi/2)
    elif kind=='实训':
        for u in (a+2.3,A-2.45):put('实训工作台',F,u,v+2.1,z,math.pi/2)
        box('实训储物柜',wood,F,a+.45,back-.84,a+2.95,back-.29,z,z+1.35)
    elif kind=='餐饮':
        for u in (a+2.0,A-2.1):
            for dy in (1.4,3.9):
                put('餐桌',F,u,v+dy,z)
                for dx in (-.40,.40):
                    for sign in (-1,1):put('餐椅',F,u+dx,v+dy+.54*sign,z,0 if sign>0 else math.pi)
    else:
        put('公共座椅',F,mid,back-.8,z);put('阅览桌',F,mid,v+2,z)
    volumes[key].append([list(F(a,v)),list(F(A,v)),list(F(A,back)),list(F(a,back)),z,h])
def modules(F,L,z,h,kind,v,start=1.5,stop=None,forbid=None,depth=6):
    span=8.3 if kind!='休闲' else 7.5
    for j in range(max(0,int(((stop or L)-start)/span))):
        a=start+j*span;A=a+span;foot=rect(F,a,v,A,v+depth+.4)
        if not poly.covers(foot) or any(foot.intersection(p).area>.11 for p in used[round(z,2)]) or (forbid is not None and foot.intersects(forbid)):continue
        bank(F,a,A,v,z,h,kind,j+int(z),depth);used[round(z,2)].append(foot)
def slab_region(n,m,shape,z,h):
    for p in getattr(shape,'geoms',[shape]):
        if p.geom_type!='Polygon' or p.area<.25:continue
        q=p.simplify(.009,preserve_topology=True)
        b.slab(n,m,list(q.exterior.coords)[:-1],z,h,[list(r.coords)[:-1] for r in q.interiors])
# The classroom wing has a through arcade, a stepped roof and a stair opening.
new('ZHC-001');G,L=edge(7);limits=rect(G,13.7,-1,51.4,19)
for k in range(4):
    z=.105+k*(17.65-.105)/4+.21;h=.105+(k+1)*(17.65-.105)/4-.05
    for i in (7,1,0,5,2,4):
        F,l=edge(i);avoid=limits if k in (0,3) else rect(G,40,.1,46.5,8.7)
        modules(F,l,z,h,'教学',1.85 if i!=2 else 3.5,forbid=avoid)
F,L=edge(1);views[key]=roompose(F,9.07,7.05,6.13,3.15,3.19,5.43)
end()
new('ZHC-005')
for k in range(4):
    z=.105+k*(17.95-.105)/4+.21;h=.105+(k+1)*(17.95-.105)/4-.045
    for i in (0,2,3,1,4):
        F,L=edge(i);modules(F,L,z,h,'实训',3.0 if k==0 else 1.15)
# Camera inside the upper workshop bay, looking diagonally across its benches.
views[key]=[[41.451826648924055,6.39625,16.09734785836552],[46.1385226778174,5.81625,12.274316426012991]]
end()
new('ZHC-003');G,L=edge(3);P,S=edge(5)
pool=rect(P,(S-24.4)/2-3,1.75,(S+24.4)/2+2.55,20.24)
public=rect(P,1.98,17.15,S-1.9,27.7)
for k,(z,h) in enumerate([(.18,4.39),(4.56,8.43),(8.62,11.98),(12.16,17.29)]):
    shade=rect(G,-2,-3,L+2,13.63 if k==3 else 5.59)
    # Subtract existing gallery/deck faces at this storey, including the offset levels of the regular wing.
    if k:
        occupied=[]
        for o in original[key].children:
            if o.type!='MESH' or not any(n in o.name for n in ('楼面','楼板','廊板','上盖','顶板','露台')):continue
            for f in o.data.polygons:
                if f.normal.z<.89:continue
                vs=[o.matrix_world@o.data.vertices[i].co for i in f.vertices]
                if abs(vs[0].z-z)>.96:continue
                shape=Polygon([(p.x,p.y) for p in vs]);occupied.append(shape.buffer(.012))
        shape=Polygon(ring).buffer(-.55).difference(unary_union(occupied+[shade]))
        if k==1:shape=shape.difference(pool.union(public))
        slab_region('补全餐厅楼板',floor,shape,z-.185,z)
    forbidden=pool.union(public) if k<2 else None
    for i in (3,7,0,6,5):
        F,l=edge(i);v=(14.08 if k==3 else 6.49) if i==3 else 3.67
        # Regular gallery decks have slightly different elevations. Seat only on the infill floor.
        modules(F,l,z,h,'餐饮',v,forbid=forbidden)
    if k==0:
        box('备餐台柜身',reveal,G,4.0,14.5,12.2,15.35,z,z+.91)
        box('不锈钢出餐台面',counter,G,3.90,14.43,12.3,15.42,z+.91,z+.97)
for u in (8,15,23):lamp(P,u,25.1,4.16,int(u),105)
views[key]=roompose(G,2.13,9.22,1.80,22.3,7.58,1.19)
dining_view=views[key]
end()
new('ZHC-002')
def pixel(x,y):
    scale=data['calibration']['metres_per_reference_pixel'];return ((x-1180)*scale,(555-y)*scale)
for west,points in [(False,[(912,450),(1010,469),(1000,573),(899,563)]),(True,[(755,402),(882,437),(849,516),(750,426)])]:
    ring=[pixel(*p) for p in points];poly=Polygon(ring).buffer(-.30)
    for z,h in ([(5.46,12.0)] if west else [(5.46,10.87),(11.14,assets[key]['design_height_m']-.3)]):
        for i in (0,1,3):
            F,L=edge(i);modules(F,L,z,h,'休闲',1.75,depth=4.8,forbid=rect(*([edge(2)[0],edge(2)[1]*.48-5.6,.1,edge(2)[1]*.48+5.6,6.7])) if west else None)
    if not west:
        F,L=edge(0)
        for u in (L*.30,L*.65):lamp(F,u,6.4,3.39,int(u))
        # Freestanding neutral display panel, as visible behind the glazing in the 56.1 s frame.
        box('活动展示双面板',plaster,F,L*.31,6.5,L*.31+3.3,6.64,.50,1.83)
        for u in (L*.31+.16,L*.31+3.06):box('展架底脚',steel,F,u,6.34,u+.08,6.83,.18,.50)
        views[key]=json.loads((OUT/'实时/公共空间机位.json').read_text())['思危楼活动厅']
end()
new('ZHC-004');r=ring;L=math.dist(r[0],r[3]);D=math.dist(r[0],r[1]);F=frame(r[0],math.atan2(r[3][1]-r[0][1],r[3][0]-r[0][0]));cx=L*.49;cy=D*.5
box('球馆木地板',oak,F,4.4,5,L-4.4,D-5,.181,.224)
for sign in (-1,1):
    x=cx+14*sign;y=cy+7.5*sign
    box('场线',line,F,x-.024,cy-7.5,x+.024,cy+7.5,.225,.229)
    box('场线',line,F,cx-13.975,y-.024,cx+13.975,y+.024,.225,.229)
    box('球架底座',steel,F,x+sign*1.8-.48,cy-.59,x+sign*1.8+.48,cy+.59,.224,.59)
    b.beam('篮架斜臂',steel,(*F(x+sign*1.8,cy),.57),(*F(x-sign*.45,cy),3.4),.14,.12)
    x-=sign*.48;box('篮板',plaster,F,x-.035,cy-.90,x+.035,cy+.90,2.92,3.97)
    points=[(*F(x-sign*.29+.22*math.cos(j*math.tau/20),cy+.22*math.sin(j*math.tau/20)),3.05) for j in range(20)]
    for a,p in zip(points,points[1:]+points[:1]):b.beam('篮圈',steel,a,p,.022)
for j in range(3):
    box('侧线阶梯看台',reveal,F,16.4,5+j*.81,51.4,5.8+j*.81,.224,.224+(3-j)*.35)
for u in (10,23,36,49,62):
    for v in (10,D-10):lamp(F,u,v,16.88,int(u),900)
views[key]=roompose(F,8,10,2.1,cx,cy,2.4);end()
# Deepen existing window liners in both residences. Preserve the openings and all exterior walls.
suppressed=[]
for code in ('ZHC-006','ZHC-007','ZHC-P15'):
    new(code);es=list(edges(ring))
    if code!='ZHC-P15':
        for o in original[key].children:
            if '窗后遮挡' in o.name:suppressed.append(o.name);o.hide_render=True;o.hide_viewport=True
    else:
        for k in range(6):
            z=.12+17.95*k/6;slab_region('远景公寓楼板',floor,poly,z,z+.18)
    H=assets[key]['design_height_m']
    for i,F,L in es:
        levels=5 if code=='ZHC-007' and i!=4 else 6
        for k in range(levels):
            z=.315+k*(H-.12)/levels;h=.105+(k+1)*(H-.12)/levels
            span=L/max(1,round(L/4.9))
            for j in range(round(L/span)):
                a=j*span+.10;A=(j+1)*span-.12;back=3.72+.36*((i+j)%3)
                if not poly.covers(rect(F,a,1.05,A,back+.15)) or (k==0 and (j+i)%4==0):continue
                box('窗后房间后壁',plaster,F,a,back,A,back+.13,z,h-.12)
                box('窗后分户墙',reveal,F,a,1.18,a+.12,back,z,h-.12)
                if (i+j+k)%3==0:
                    box('窗侧书桌板',wood,F,a+.46,back-1.02,a+1.86,back-.42,z+.69,z+.75)
                    for u in (a+.5,a+1.71):box('书桌侧板',wood,F,u,back-1.0,u+.08,back-.44,z,z+.69)
                if (i+j+k)%6==0:lamp(F,(a+A)/2,back-1.2,h-.24,(j+k),80)
    i=2 if key.endswith('6') else 4 if key.endswith('7') else 2;F,L=edge(i);bay=L/max(1,round(L/4.9));j=max(1,int(L/bay)//2)
    views[key]=roompose(F,j*bay+1.34,3.17,4.92,j*bay+2.1,-2.3,4.71)
    end()
new('ZHC-008')
o=bpy.data.objects['Theatre_Lighting'];p=o.matrix_world
def TF(x,y):
    v=p@Vector((x,y,0));return (v.x,v.y)
for x,y in [(77,7.2),(77,10.2),(77,13.2)]:put('前厅沙发',TF,x,y,.19,math.pi/2)
views[key]=json.loads((OUT/'实时/interior.json').read_text())['门厅']
end()
# Optical constants for double glazing. Preserve the inherited shadow-ray transmission branch.
for m in bpy.data.materials:
    if not m.use_nodes or '玻璃' not in m.name:continue
    bs=next((n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'),None)
    if not bs:continue
    for k,val in [('IOR',1.515),('Transmission Weight',.95),('Metallic',0.),('Roughness',.045 if '前厅' in m.name else .075),('Base Color',(.88,.947,.917,1))]:
        bs.inputs[k].default_value=val
save('核验','增量资产统计.json',audit);save('核验','室内透视机位.json',views);save('实时','窗后机位.json',views)
save('实时','室内分区.json',dict(lights=lights,volumes=volumes,suppressed=suppressed))
# Furniture libraries carry the detailed mesh once. Runtime positions are grouped by district.
for code,items in placements.items():save('实时',code+'-furniture.json',items)
def select(obs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs:o.select_set(True)
def export(path,obs):
    select(obs);bpy.ops.export_scene.gltf(filepath=str(path),use_selection=True,export_format='GLB',export_animations=False,export_lights=False,export_cameras=False,export_extras=True)
libdir=OUT/'资产';libdir.mkdir(exist_ok=True)
bpy.data.libraries.write(str(libdir/'公共家具.blend'),{library},fake_user=True,compress=True)
for o in standins.values():s.collection.objects.link(o)
export(OUT/'实时/公共家具.glb',standins.values())
for o in standins.values():s.collection.objects.unlink(o)
export(OUT/'实时/室内结构.glb',core)
# Library objects remain available through the separate editable asset library.
s['第七阶段']='窗后室内、公共家具与室内灯组。家具排布及照明为展示推断。'
for k,pair in views.items():
    a,d=[Vector((r[0],-r[2],r[1])) for r in pair];cam=bpy.data.objects.new('07 '+assets[k]['name']+'室内',bpy.data.cameras.new(k));top.objects.link(cam);cam.location=a;cam.rotation_euler=(d-a).to_track_quat('-Z','Y').to_euler();cam.data.lens=20
for o in original['ZHC-001'].children:
    if '窗后浅层墙段' in o.name:o.hide_render=True;o.hide_viewport=True
s.camera=bpy.data.objects['04 05_起孟楼与广场'];select([]);s.frame_set(1)
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'Zhonghua_Campus_Phase07.blend'),compress=True)
