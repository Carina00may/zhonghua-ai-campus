"""Derive the real-time asset in memory after opening the stand-alone high-detail theatre."""
import bpy,bmesh,sys,math,json
import numpy as np
from pathlib import Path
out=Path(__file__).resolve().parents[1];dst=out/'实时';sc=bpy.context.scene
assert '山峰剧场_Phase03.blend'==Path(bpy.data.filepath).name
mats={m.name:m for m in bpy.data.materials};coll=bpy.data.collections['Theatre_Seats']
proto=next(o for o in coll.objects if o.type=='MESH').data
# Low-detail shared chair: simplified padded back retains its wrap and four grounded legs.
v=[];fs=[];mi=[]
def prism(rings,idx):
    start=len(v);n=len(rings[0]);v.extend(q for r in rings for q in r);last=start+(len(rings)-1)*n
    faces=[tuple(reversed(range(start,start+n))),tuple(range(last,last+n))]
    for k in range(len(rings)-1):
        a=start+k*n;faces.extend((a+j,a+(j+1)%n,a+n+(j+1)%n,a+n+j) for j in range(n))
    fs.extend(faces);mi.extend([idx]*len(faces))
def box(x,y,z,w,d,h,idx):
    prism([[(x+a*w,y+b*d,z+c*h) for a,b in [(-.5,-.5),(.5,-.5),(.5,.5),(-.5,.5)]] for c in [0,1]],idx)
box(-.04,0,.378,.41,.445,.11,0)
prism([[(.167-.118*abs(t)**2.7+x+lean,t*.238,z) for x,lean,z in [(-.035,0,.40),(.035,0,.40),(.035,.07,.88),(-.035,.07,.88)]] for t in [-1,-.67,-.33,0,.33,.67,1]],0)
for y in (-.235,.235):
    box(-.035,y,.595,.34,.04,.06,0);box(.047,y,.39,.04,.036,.22,2)
for x in (-.14,.134):
    for y in (-.178,.178):box(x,y,0,.044,.04,.39,1)
v=[(x,y*1.10,z) for x,y,z in v]
low=bpy.data.meshes.new('Seat_LOD1');low.from_pydata(v,[],fs);low.update()
for m in proto.materials:low.materials.append(m)
for f,i in zip(low.polygons,mi):f.material_index=i
bm=bmesh.new();bm.from_mesh(low);bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);bm.to_mesh(low);bm.free()
for o in coll.objects:
    if o.type=='MESH':o.data=low
# Normal tiles are baked numerically from periodic analytic height fields in metric local UV.
def tile(kind):
    size=256;y,x=np.mgrid[:size,:size]*2*np.pi/size
    if kind=='stone':h=.12*np.sin(9*x+7*y)*np.sin(5*y)+.08*np.cos(17*x-11*y)
    elif kind=='wood':h=.16*np.sin(2*x+34*y+.6*np.sin(3*x))+.10*np.sin(53*y)
    else:h=.17*np.sin(32*x)*np.cos(32*y)+.13*np.sin(32*y)
    gy,gx=np.gradient(h);n=np.dstack((-gx,-gy,np.ones_like(gx)));n/=np.linalg.norm(n,axis=2,keepdims=True)
    rgb=n*.5+.5;rgba=np.dstack((rgb,np.ones_like(gx))).astype('float32')
    im=bpy.data.images.new('T3_normal_'+kind,width=size,height=size,alpha=False);im.colorspace_settings.name='Non-Color';im.pixels.foreach_set(rgba.ravel());im.pack();return im
tiles={k:tile(k) for k in ('stone','wood','cloth')}
for m in list(bpy.data.materials):
    if not m.use_nodes:continue
    bs=m.node_tree.nodes.get('Principled BSDF')
    if not bs:continue
    for key in ('Base Color','Roughness','Normal'):
        for l in list(bs.inputs[key].links):m.node_tree.links.remove(l)
    glass='玻璃' in m.name
    if glass:
        bs.inputs['Alpha'].default_value=.20;bs.inputs['Transmission Weight'].default_value=0;bs.inputs['Base Color'].default_value=(.46,.60,.61,1)
        bs.inputs['Roughness'].default_value=.18
    else:bs.inputs['Base Color'].default_value=m.diffuse_color
    k='stone' if '石板' in m.name or '水平石材' in m.name else 'wood' if '木面' in m.name else 'cloth' if '软包' in m.name else ''
    if k:
        nt=m.node_tree;tex=nt.nodes.new('ShaderNodeTexImage');tex.image=tiles[k];nm=nt.nodes.new('ShaderNodeNormalMap');nm.inputs['Strength'].default_value=.42;nt.links.new(tex.outputs['Color'],nm.inputs['Color']);nt.links.new(nm.outputs[0],bs.inputs['Normal'])
def uv(d):
    if d.uv_layers:return
    layer=d.uv_layers.new(name='metric')
    for p in d.polygons:
        n=p.normal;axis=max(range(3),key=lambda i:abs(n[i]));axes=[(1,2),(0,2),(0,1)][axis]
        for i in p.loop_indices:
            v=d.vertices[d.loops[i].vertex_index].co;layer.data[i].uv=(v[axes[0]],v[axes[1]])
# One UV atlas serves all three chair finishes. Share this image across primitive materials.
size=512;pix=np.ones((size,size,4),dtype=np.float32)
yy,xx=np.mgrid[:size,:size];u=xx/size;v=yy/size
for j,(base,variation) in enumerate([((.275,.268,.29),.04*np.cos(2*np.pi*83*u)*np.cos(2*np.pi*71*v)),((.54,.442,.32),.055*np.sin(2*np.pi*(v*26+.10*np.sin(2*np.pi*u*4)))),((.292,.30,.304),.012*np.sin(2*np.pi*91*v))]):
    x0=j*size//3;x1=(j+1)*size//3
    pix[:,x0:x1,:3]=np.array(base)[None,None,:]*(1+variation[:,x0:x1,None])
atlas=bpy.data.images.new('Seat_basecolor_atlas',width=size,height=size,alpha=False)
# Blender pixel arrays are scene-linear for a colour image.
pix[:,:,:3]=np.where(pix[:,:,:3]<=.04045,pix[:,:,:3]/12.92,((pix[:,:,:3]+.055)/1.055)**2.4)
atlas.pixels.foreach_set(pix.ravel());atlas.pack()
uv(low);au=low.uv_layers.new(name='SeatAtlas')
for f in low.polygons:
    axis=max(range(3),key=lambda k:abs(f.normal[k]));axes=[(1,2),(0,2),(0,1)][axis]
    for idx in f.loop_indices:
        co=low.vertices[low.loops[idx].vertex_index].co
        def norm(a):return max(.015,min(.985,(co[a]+.29)/.58 if a<2 else co[a]/.91))
        au.data[idx].uv=((f.material_index+norm(axes[0]))/3,norm(axes[1]))
for i,src in enumerate(list(low.materials)):
    mat=src.copy();mat.name='RT Seat '+src.name
    low.materials[i]=mat;nt=mat.node_tree;tex=nt.nodes.new('ShaderNodeTexImage');tex.image=atlas
    um=nt.nodes.new('ShaderNodeUVMap');um.uv_map='SeatAtlas';nt.links.new(um.outputs[0],tex.inputs[0]);nt.links.new(tex.outputs['Color'],nt.nodes['Principled BSDF'].inputs['Base Color'])
# Stone tile size is expressed in metres by UV0. Courses are staggered in a 2.96 x .72 metre tile.
size=512;y,x=np.mgrid[:size,:size];u=x/size;v=y/size;rng=np.random.default_rng(815)
joint=((y%256<3)|((x+128*(y//256))%256<2));t=.77+.022*np.sin(2*np.pi*(v*29+.35*np.sin(u*2*np.pi)))+.014*rng.normal(size=(size,size))-.105*joint
arr=np.ones((size,size,4),dtype=np.float32);arr[:,:,:3]=np.clip(t[:,:,None]*np.array([1.,.957,.879]),.01,.99)**2.2
im=bpy.data.images.new('Stone_courses_2960x720mm',width=size,height=size,alpha=False);im.pixels.foreach_set(arr.ravel());im.pack()
for mat in list(bpy.data.materials):
    if '浅米灰石板' not in mat.name and '水平石材' not in mat.name:continue
    nt=mat.node_tree;tex=nt.nodes.new('ShaderNodeTexImage');tex.image=im
    nt.links.new(tex.outputs['Color'],nt.nodes['Principled BSDF'].inputs['Base Color'])
    for obj in sc.objects:
        if obj.type!='MESH' or obj.data.get('metric_stone_uv') or not any(s.material==mat for s in obj.material_slots):continue
        d=obj.data;uv(d);layer=d.uv_layers.active
        for elem in layer.data:elem.uv=(elem.uv.x/2.96,elem.uv.y/.72)
        d['metric_stone_uv']=True

ext='Exterior Roof Structure Facade'.split();ins='Lobby Auditorium Seats Stage Interior Lighting'.split()
def export(name,groups):
    bpy.ops.object.select_all(action='DESELECT')
    for g in groups:
        c=bpy.data.collections['Theatre_'+g]
        for o in c.all_objects:
            if o.type not in ('MESH','EMPTY'):continue
            if o.type=='MESH':uv(o.data)
            o.select_set(True);par=o.parent
            while par:
                par.select_set(True);par=par.parent
    bpy.ops.export_scene.gltf(filepath=str(dst/(name+'.glb')),use_selection=True,export_format='GLB',export_extras=True,export_animations=False,export_lights=False,export_cameras=False,export_yup=True,export_gpu_instances=True)
export('山峰剧场',ext+ins);export('Exterior',ext);export('Interior',ins)
print('High seat polygons',len(proto.polygons),'low',len(low.polygons))
