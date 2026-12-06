from common import *
def cameras():
    coll=cc('04 · 校园校验镜头')
    def new(n,p,q,lens,aspect=None):
        o=bpy.data.objects.get('04 '+n)
        if not o:
            o=bpy.data.objects.new('04 '+n,bpy.data.cameras.new(n));coll.objects.link(o)
        o.location=p;o.rotation_euler=(Vector(q)-Vector(p)).to_track_quat('-Z','Y').to_euler();o.data.lens=lens;o.data.clip_end=2000
        if aspect:o['aspect']=aspect
        return o
    F,L=edge('ZHC-003',5)
    new('P41I',(*F(7.65,26.85),1.79),(*F(9.35,19.1),1.69),16,[4,3])
    rr=[Vector(worldpixel(*p)) for p in [(912,450),(1010,469),(1000,573),(899,563)]];cen=sum(rr,Vector((0,0)))/4
    def xy(u,v):
        a=rr[0].lerp(rr[1],u);b=rr[3].lerp(rr[2],u)
        return cen+(a.lerp(b,v)-cen)*.78
    new('V2I',(*xy(.13,.27),1.75),(*xy(.93,.87),2.02),24,[16,9])
    new('06B_剧场与公共广场',(-17,-94,1.78),(3,-149,5.0),24)
    new('10B_从跑道回看校园',(*fieldF(23,37),2.6),(*jf(38,1.2),6.3),30)
def update():
    F,L=edge('ZHC-003',5);b=Builder(roots['ZHC-003'])
    for label,name,col,rough in [('P41 大厅水磨石地坪','餐厅抛光水磨石','7d7e7b',.25),('首层门厅地面','思危厅抛光石地坪','777b79',.185)]:
        m=material(name,col,rough);nt=m.node_tree;bs=nt.nodes.get('Principled BSDF');bs.inputs['Coat Weight'].default_value=.26;bs.inputs['Coat Roughness'].default_value=.17
        co=nt.nodes.new('ShaderNodeTexCoord');v=nt.nodes.new('ShaderNodeTexVoronoi');v.inputs['Scale'].default_value=275;nt.links.new(co.outputs['Object'],v.inputs[0])
        ramp=nt.nodes.new('ShaderNodeValToRGB');ramp.color_ramp.elements[0].color=linear('555957');ramp.color_ramp.elements[0].position=.22;ramp.color_ramp.elements[1].position=.75;ramp.color_ramp.elements[1].color=linear('a4a4a0')
        nt.links.new(v.outputs['Distance'],ramp.inputs[0]);nt.links.new(ramp.outputs[0],bs.inputs['Base Color'])
        node=next(o for o in sc.objects if o.name==('ZHC-003 | '+label if label.startswith('P41') else 'ZHC-002 | '+label));node.data.materials[0]=m
    surface=bpy.data.materials['04 · 餐厅抛光水磨石'];grey=old('清水混凝土');white=old('室内暖白')
    # Visible flight at the right of P41, adjacent to the existing observation gallery.
    for j in range(23):
        v=26.02-(j+1)*.276;z=.199+(j+1)*(4.45-.199)/23
        b.box('P41 公厅右侧可见梯段',grey,F,2.71,v,4.73,v+.277,max(.15,z-.27),z)
    b.box('P41 梯井外侧墙',grey,F,2.48,19.3,2.70,26.2,.19,4.98)
    b.box('P41 梯口侧墙',grey,F,4.74,19.5,4.93,24.60,.19,4.22)
    b.box('P41 梯口上缘',white,F,2.49,23.15,4.92,25.38,3.56,4.22)
    b.box('P41 梯口走道内墙',white,F,4.94,20.05,7.60,20.21,.20,4.18)
    b.finish()
    # Lower the freshly made ground-touching elements to the underlying pavement or soil.
    for o in sc.objects:
        if o.type=='MESH' and any(k in o.name for k in ('P47 首层柱','P48 端墙落地边柱','入口翼通高墙垛')):
            for v in o.data.vertices:
                if .115<v.co.z<.179:v.co.z=.088
            o.data.update()
    grade()
    cameras()

def grade():
    F,_=edge('ZHC-003',5)
    dv=Vector(F(0,-2.6))-Vector(F(0,0));du=Vector(F(3.45,0))-Vector(F(0,0))
    for o in roots['ZHC-003'].children:
        if o.type!='MESH':continue
        move=dv if any(k in o.name for k in ('P41 公厅右侧可见梯段','P41 梯井外侧墙','P41 梯口侧墙','P41 梯口上缘','P41 梯口走道内墙')) else du if any(k in o.name for k in ('P41 公共休息长凳面','P41 长凳落地支承')) else None
        if move is not None:
            for v in o.data.vertices:v.co.x+=move.x;v.co.y+=move.y
            o.data.update()
    for key in ('餐厅抛光水磨石','思危厅抛光石地坪'):
        m=bpy.data.materials['04 · '+key];cr=next(n for n in m.node_tree.nodes if n.type=='VALTORGB')
        cr.color_ramp.elements[0].color=linear('333833');cr.color_ramp.elements[1].color=linear('757976')
    bpy.data.objects['公共厅反射补光'].data.energy=390
    bpy.data.objects['思危楼天光补光'].data.energy=850
