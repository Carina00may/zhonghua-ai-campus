"""Model exterior land cover visible in the map and the published satellite view; refresh final contact details."""
from common import *
import numpy as np, bmesh
def update():
    # Fix the face orientation of the ten folded light housings and remove zero-area font triangles.
    for m in [m for m in bpy.data.meshes if m.name=='折面草坪灯']:
        for p in m.polygons:p.flip()
        m.update()
    for m in [m for m in bpy.data.meshes if m.name in ('男生公寓','中文校名')]:
        ix=[p.index for p in m.polygons if p.area<1e-12];bm=bmesh.new();bm.from_mesh(m);bm.faces.ensure_lookup_table()
        bmesh.ops.delete(bm,geom=[bm.faces[i] for i in ix],context='FACES_ONLY');bm.to_mesh(m);bm.free();m.update()
    # Register satellite to identifiable road intersections / bridge, stadium and residences.
    pts=[(229,224),(428,451),(593,244),(503,295),(443,283)]
    dest=[(-312.55,96.86),(25.34,-210.9),(298,119),(136.05,-10.99),(47.8,55.73)]
    A=np.linalg.lstsq(np.column_stack([pts,np.ones(len(pts))]),dest,rcond=None)[0]
    def mapxy(u,v):return tuple(np.array([u,v,1.])@A)
    env=bpy.data.objects['外围地形衔接'];b=Builder(env)
    def fieldmat(name,col):return material(name,col,.95,grain=.012,scale=11)
    soil=fieldmat('远景休耕田','909072');grass=fieldmat('远景草木地','758164');crop=fieldmat('远景分畦农田','92966a');water=bpy.data.materials['04 · 朱雀河浅波']
    def shape(label,poly,z,m):
        b.mesh(label,m,[(*mapxy(*p),z) for p in poly],[tuple(reversed(range(len(poly))))])
    shape('河以北农地地形',[(-300,-420),(1150,-420),(1150,269),(820,238),(698,226),(590,214),(431,202),(230,177),(-300,125)],-.29,soil)
    shape('东滩大道外侧地形',[(-320,11),(0,105),(80,124),(229,224),(428,451),(710,664),(1150,900),(-320,900)],-.19,grass)
    shape('东南外围地形',[(430,468),(445,432),(471,404),(508,380),(582,377),(817,387),(1160,408),(1180,905),(730,900)],-.24,soil)
    # Meander and parcels traced on the surrounding satellite reference; cadastral detail intentionally approximate.
    patches=[
        ([(138,0),(208,0),(158,81),(133,98),(96,80)],crop), ([(220,0),(306,0),(258,80),(198,135),(157,100)],soil),
        ([(341,0),(401,16),(365,73),(324,137),(280,180),(233,170)],crop), ([(386,45),(453,74),(402,169),(325,182)],grass),
        ([(460,92),(510,112),(491,202),(421,193)],grass), ([(601,114),(685,119),(689,211),(600,209)],crop),
        ([(719,126),(802,136),(806,218),(713,212)],crop), ([(119,244),(196,269),(272,335),(338,405),(320,427),(181,367)],soil),
        ([(15,325),(84,351),(29,435),(-19,422)],crop), ([(12,493),(96,423),(170,453),(112,558)],grass),
        ([(289,476),(339,461),(407,491),(355,541)],soil), ([(627,416),(670,401),(661,461),(630,488)],grass)]
    for poly,m in patches:shape('卫星可见外围农田',poly,-.145,m)
    shape('西南支流水面',[(-60,172),(65,186),(100,213),(122,258),(134,298),(168,356),(205,395),(260,422),(294,462),(254,444),(198,425),(155,403),(117,366),(96,314),(75,271),(59,231),(-60,200)],-.12,water)
    # Extend the main channel in its established local axis beyond both ends of the original cutout.
    p=np.array(worldpixel(-45,10));q=np.array(worldpixel(2300,218));v=(q-p)/np.linalg.norm(q-p);n=np.array([-v[1],v[0]])
    p=p-1100*v;q=q+1100*v
    b.mesh('朱雀河远端水面',water,[(*p,-.975),(*q,-.975),(*(q+n*47),-.975),(*(p+n*47),-.975)],[(0,1,2,3)])
    for a,h in [(0,-.165),(47,-.181)]:
        left=p+n*a;right=q+n*a;sgn=-1 if a==0 else 1
        b.mesh('岸线远端接续',grass,[(*left,h),(*right,h),(*(right+n*sgn*3),h),(*(left+n*sgn*3),h)],[(0,1,2,3) if sgn>0 else (3,2,1,0)])
    # Extend verified trunk-road axes beyond the edge of the guide.
    asp=bpy.data.materials['04 · 道路沥青']
    G=frame(worldpixel(2219,320),math.radians(84.8));b.box('北侧碧庭路延续',asp,G,160,-5.97,770,5.97,-.46,.067)
    G=frame(worldpixel(12,226),math.radians(-42.2));b.box('东滩大道西北延续',asp,G,-550,-13,0,2,-.47,.041)
    b.finish()
    # High-frequency turf grain plus sparse straw patches, with dimensions expressed in metres.
    m=old('草坪');nt=m.node_tree;bs=nt.nodes.get('Principled BSDF');co=nt.nodes.new('ShaderNodeTexCoord')
    noise=nt.nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=.64;noise.inputs['Detail'].default_value=5.5;noise.inputs['Roughness'].default_value=.72;nt.links.new(co.outputs['Object'],noise.inputs[0])
    cr=nt.nodes.new('ShaderNodeValToRGB');cr.color_ramp.elements[0].position=.22;cr.color_ramp.elements[0].color=linear('747647');cr.color_ramp.elements[1].position=.78;cr.color_ramp.elements[1].color=linear('b9aa71')
    fine=nt.nodes.new('ShaderNodeTexNoise');fine.inputs['Scale'].default_value=91;fine.inputs['Detail'].default_value=2.5;nt.links.new(co.outputs['Object'],fine.inputs[0])
    nt.links.new(noise.outputs[0],cr.inputs[0]);mix=nt.nodes.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[0].default_value=.26;nt.links.new(cr.outputs[0],mix.inputs[1]);nt.links.new(fine.outputs[0],mix.inputs[2]);nt.links.new(mix.outputs[0],bs.inputs['Base Color'])
    bump=nt.nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.31;bump.inputs['Distance'].default_value=.008;nt.links.new(fine.outputs[0],bump.inputs['Height']);nt.links.new(bump.outputs[0],bs.inputs['Normal'])
    # Narrow tawny ornamental beds beside the walk in P34; retain clear circulation and the open lawn.
    ccplant=cc('04 · 实景种植');parent=bpy.data.objects['实景种植'];R=random.Random(5589)
    from mathutils.bvhtree import BVHTree
    turfobs=[o for o in sc.objects if o.type=='MESH' and any('草坪' in m.name for m in o.data.materials if m)]
    faces=[];vs=[]
    for ob in turfobs:
        k=len(vs);vs.extend(ob.matrix_world@v.co for v in ob.data.vertices);faces.extend(tuple(k+i for i in p.vertices) for p in ob.data.polygons)
    terrain=BVHTree.FromPolygons(vs,faces)
    for i in range(175):
        p=np.array([-90.,48.])+np.array([.949,-.313])*R.uniform(1,46)+np.array([.313,.949])*R.uniform(2.3,3.65)
        hit,_,_,_=terrain.ray_cast((*p,.65),(0,0,-1),.60)
        if hit is None:continue
        sample=next(o for o in ccplant.objects if o.name.startswith('观赏草'+str(i%3+1)) and 'lod_mesh' in o);ob=sample.copy();ccplant.objects.link(ob);ob.parent=parent;ob.location=(*p,hit.z);ob.scale=(R.uniform(.67,1.12),)*3;ob.rotation_euler.z=R.random()*math.tau
    # Apply the EXIF-regularized P48 camera in the existing scene.
    from mathutils import Vector
    v=json.loads((OUT/'考据/相机拟合.json').read_text())['P48'];F,_=edge('ZHC-001',2);x,y,z,a,e,r,f=v['p'];a,e,r=map(math.radians,(a,e,r))
    ob=bpy.data.objects['04 P48'];ob.location=(*F(x,y),z)
    at=Vector((*F(x+math.sin(a)*math.cos(e),y+math.cos(a)*math.cos(e)),z+math.sin(e)))
    ob.rotation_euler=(at-ob.location).to_track_quat('-Z','Y').to_euler();ob.rotation_euler.rotate_axis('Z',r);ob.data.lens=36*f/v['wh'][0];ob['rms_reference_px']=v['rms_px']
def run():
    update();sc.frame_set(1);bpy.context.preferences.filepaths.save_version=0;bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath,compress=True)
if __name__=='__main__':run()
