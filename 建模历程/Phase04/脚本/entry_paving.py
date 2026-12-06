"""Correct the material break immediately outside the residence wings from P33 and P35–P37."""
from common import *
def update():
    r=roots.get('LAND04') or bpy.data.objects['实景地表与边界'];b=Builder(r)
    slab=surface('公寓门前细缝灰石板','aaa9a3',.78,grain=.002,scale=177,pattern='铺装',course=.34,length=.68);slab.name='04 · 公寓门前细缝灰石板'
    grass=old('草坪')
    for code,k,div in [('ZHC-006',2,11),('ZHC-007',4,6)]:
        F,L=edge(code,k)
        b.box('公寓入口前场矩形铺石',slab,F,L*.56,-13.55,L+8.30,-3.44,.112,.1355)
        b.box('宅间路至转角灰石收边',slab,F,L-.25,-6.45,L+8.3,.05,.11,.1345)
        if code.endswith('6'):
            poly=[(L-3.1,-8.30),(L-1.5,-9.20),(L+3.3,-9.40),(L+1.1,-8.30)]
            b.slab('P35 铺地旁窄植带',grass,[F(u,v) for u,v in poly],.134,.151)
            plant=cc('04 · 实景种植');R=random.Random(261)
            base=next(o for o in plant.objects if o.type=='MESH' and o.name.startswith('阔叶地被') and 'lod_mesh' in o)
            for j in range(92):
                u=R.uniform(L-3.1,L+3.3);v=R.uniform(-9.39,-8.30)
                if not contains((u,v),poly):continue
                cp=base.copy();plant.objects.link(cp);cp.location=(*F(u,v),.151);cp.scale=(R.uniform(.70,1.15),)*3;cp.rotation_euler.z=R.uniform(0,math.tau)
            arrow=next(o for o in sc.objects if '白色路向箭头' in o.name)
            vec=Vector(F(.88*(L/div),-1.57))-Vector(F(0,0))
            for vert in arrow.data.vertices:
                vert.co.x+=vec.x;vert.co.y+=vec.y;vert.co.z-=.046
            arrow.data.update()
    b.finish()
