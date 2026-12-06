"""Site joinery and the sign which is legible in P33; all values are photographic estimates."""
import bpy,math
from pathlib import Path
from mathutils import Vector,Euler
from theatre import material
from geometry import edges

def site(p):
    m=material('剧场广场扇形石铺','9a9690',.81,grain=.0016,scale=170)
    tree=m.node_tree;nodes=tree.nodes;links=tree.links
    tc=next(o for o in nodes if o.type=='TEX_COORD');sep=nodes.new('ShaderNodeSeparateXYZ');links.new(tc.outputs['Object'],sep.inputs[0])
    def op(kind,a,b=None):
        n=nodes.new('ShaderNodeMath');n.operation=kind
        for i,v in enumerate((a,b)):
            if v is None:continue
            if isinstance(v,(int,float)):n.inputs[i].default_value=v
            else:links.new(v,n.inputs[i])
        return n.outputs[0]
    # Staggered fan centres, 0.10 m stone courses. Rotate the local paver direction over each fan.
    x=sep.outputs[0];y=sep.outputs[1];row=op('FLOOR',op('DIVIDE',y,1.15))
    dx=op('SUBTRACT',op('FLOORED_MODULO',op('ADD',x,op('MULTIPLY',row,.92)),1.84),.92)
    dy=op('ADD',op('FLOORED_MODULO',y,1.15),.54)
    radius=op('SQRT',op('ADD',op('MULTIPLY',dx,dx),op('MULTIPLY',dy,dy)))
    v=nodes.new('ShaderNodeCombineXYZ');links.new(op('MULTIPLY',op('ARCTAN2',dx,dy),radius),v.inputs[0]);links.new(radius,v.inputs[1])
    brick=nodes.new('ShaderNodeTexBrick');links.new(v.outputs[0],brick.inputs[0]);brick.inputs['Scale'].default_value=1;brick.inputs['Brick Width'].default_value=.16;brick.inputs['Row Height'].default_value=.105;brick.inputs['Mortar Size'].default_value=.0038;brick.inputs['Mortar Smooth'].default_value=.6
    for slot,col in [('Color1',(.31,.29,.26,1)),('Color2',(.47,.46,.43,1)),('Mortar',(.15,.145,.132,1))]:brick.inputs[slot].default_value=col
    bs=nodes['Principled BSDF'];links.new(brick.outputs[0],bs.inputs['Base Color'])
    bump=nodes.new('ShaderNodeBump');bump.inputs['Distance'].default_value=.004;bump.inputs['Strength'].default_value=.35;bump.invert=True;links.new(brick.outputs['Fac'],bump.inputs['Height']);links.new(bump.outputs[0],bs.inputs['Normal'])
    p.m['fan']=m;p.m['grass']=bpy.data.materials['P2 草坪']
    p.slab('Exterior','广场扇形石铺 · P06 V1','fan',[(7,47.5),(60,47.5),(60,48.03),(78.5,48.03),(78.5,-4),(88,-4),(88,66),(7,66)],.063,.099)
    ring=[(13,54.0),(42,54),(46.1,54.45),(49.4,55.3),(52.3,56.8),(54.9,58.6),(56.6,61.1),(57.2,63.6),(13,63.6)]
    p.slab('Exterior','剧场与文体中心间草缘 · P05','grass',ring,.10,.154)
    for u in (18,33,48):
        p.box('Exterior','草坪边低位灯体 · P06','metal',u,54.0,u+.16,54.16,.15,.52)
        p.box('Exterior','低位灯磨砂面','lamp',u+.015,53.993,u+.145,54.006,.44,.495)

def signed_entry(assets,roots):
    r=roots['ZHC-007'];_,G,L=list(edges(assets['ZHC-007']['footprints_m'][0]))[4];u=L*.27-2.24
    pos=Vector((*G(u,-.20),1.53));a=Vector(G(1,0))-Vector(G(0,0));theta=math.atan2(a.y,a.x)
    bpy.ops.mesh.primitive_cube_add(size=1,location=pos);plate=bpy.context.object;plate.name='P33 女生公寓入口铭牌';plate.rotation_euler.z=theta;plate.scale=(.40,.036,.21);plate.data.materials.append(bpy.data.materials['P2 浅灰烤漆金属'])
    font=next((Path(f) for f in ['/System/Library/Fonts/PingFang.ttc','/System/Library/Fonts/STHeiti Medium.ttc'] if Path(f).exists()),None)
    if font:
        txt=bpy.data.curves.new('已读门牌','FONT');txt.font=bpy.data.fonts.load(str(font));txt.body='女生公寓';txt.size=.071;txt.align_x='CENTER';txt.align_y='CENTER'
        ob=bpy.data.objects.new('P33 女生公寓 · 可读字样',txt);r.users_collection[0].objects.link(ob);ob.location=(*G(u,-.222),1.53);ob.rotation_euler=Euler((math.pi/2,0,theta),'XYZ');txt.materials.append(bpy.data.materials['P2 深灰窗框'])
        bpy.ops.object.select_all(action='DESELECT');ob.select_set(True);bpy.context.view_layer.objects.active=ob;bpy.ops.object.convert(target='MESH')
        ob.parent=r;ob.location-=r.location
    plate.users_collection[0].objects.unlink(plate);r.users_collection[0].objects.link(plate);plate.parent=r;plate.location-=r.location
