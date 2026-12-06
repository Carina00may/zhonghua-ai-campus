"""All dimensions use object coordinates in metres. No bitmap or external HDRI."""
import math
import bpy


def linear(hexcode):
    def channel(i):
        x=int(hexcode[i:i+2],16)/255
        return ((x+.055)/1.055)**2.4 if x>.04045 else x/12.92
    return tuple(channel(i) for i in (0,2,4))+(1,)


def surface(name,color,rough=.65,metal=0,grain=0,scale=110,pattern=None,course=.32,length=1.32):
    mat=bpy.data.materials.new('P2 '+name); mat.use_nodes=True
    mat.diffuse_color=linear(color);mat.roughness=rough;mat.metallic=metal
    tree=mat.node_tree;n=tree.nodes;link=tree.links.new
    bs=n.get('Principled BSDF');bs.inputs['Base Color'].default_value=linear(color)
    bs.inputs['Roughness'].default_value=rough;bs.inputs['Metallic'].default_value=metal
    def node(kind,x,y,label):
        o=n.new(kind);o.location=(x,y);o.label=label;return o
    if grain:
        co=node('ShaderNodeTexCoord',-1100,0,'局部米制坐标')
        noise=node('ShaderNodeTexNoise',-700,-220,'颗粒 / 米');noise.inputs['Scale'].default_value=scale;noise.inputs['Detail'].default_value=2.5
        link(co.outputs['Object'],noise.inputs[0])
        bump=node('ShaderNodeBump',-230,-200,'毫米级表面起伏');bump.inputs['Strength'].default_value=.24;bump.inputs['Distance'].default_value=grain
        link(noise.outputs[0],bump.inputs['Height']);link(bump.outputs[0],bs.inputs['Normal'])
        ramp=node('ShaderNodeValToRGB',-450,25,'反射粗糙度')
        for e,v in zip(ramp.color_ramp.elements,(max(.04,rough-.1),min(.98,rough+.12))): e.color=(v,v,v,1)
        link(noise.outputs[0],ramp.inputs[0]);link(ramp.outputs[0],bs.inputs['Roughness'])
        # Low-frequency tint varies gently within each material.
        variation=node('ShaderNodeTexNoise',-650,260,'自然色差')
        variation.inputs['Scale'].default_value=2.4 if pattern!='草地' else .22
        link(co.outputs['Object'],variation.inputs[0])
        tint=node('ShaderNodeValToRGB',-400,300,'同色阶变化')
        for e,f in zip(tint.color_ramp.elements,(.85,1.10) if pattern!='草地' else (.52,1.32)):
            e.color=tuple(min(1,c*f) for c in linear(color)[:3])+(1,)
        link(variation.outputs[0],tint.inputs[0]); link(tint.outputs[0],bs.inputs['Base Color'])
        if pattern in ('石材','铺装','模板'):
            vec=co.outputs['Object']
            if pattern!='铺装':
                rot=node('ShaderNodeVectorRotate',-940,580,'墙面走向')
                rot.rotation_type='Z_AXIS';rot.inputs['Angle'].default_value=math.radians(42 if pattern=='石材' else 0)
                link(vec,rot.inputs['Vector']);sep=node('ShaderNodeSeparateXYZ',-750,600,'局部墙轴'); link(rot.outputs[0],sep.inputs[0])
                add=node('ShaderNodeMath',-570,610,'两组正交立面');add.operation='ADD'
                link(sep.outputs[0],add.inputs[0]);link(sep.outputs[1],add.inputs[1])
                proj=node('ShaderNodeCombineXYZ',-390,620,'竖向铺砌坐标');link(add.outputs[0],proj.inputs['X']);link(sep.outputs[2],proj.inputs['Y']);vec=proj.outputs[0]
            joint=node('ShaderNodeTexBrick',-150,450,'错缝饰面' if pattern!='模板' else '模板分缝')
            joint.offset=.5 if pattern!='模板' else 0
            for key,val in [('Scale',1),('Mortar Size',.0028 if pattern!='铺装' else .004),('Mortar Smooth',.6),('Brick Width',length),('Row Height',course)]:joint.inputs[key].default_value=val
            joint.inputs['Color1'].default_value=linear(color);link(tint.outputs[0],joint.inputs['Color2'])
            joint.inputs['Mortar'].default_value=tuple(v*.57 for v in linear(color)[:3])+(1,)
            link(vec,joint.inputs['Vector']);link(joint.outputs['Color'],bs.inputs['Base Color'])
            seam=node('ShaderNodeBump',70,-40,'接缝压深');seam.invert=True;seam.inputs['Distance'].default_value=.0025;seam.inputs['Strength'].default_value=.42
            link(joint.outputs['Fac'],seam.inputs['Height']);link(bump.outputs[0],seam.inputs['Normal']);link(seam.outputs[0],bs.inputs['Normal'])
    bs.location=(300,130);n.get('Material Output').location=(660,130)
    mat['texture_source']='本工程原创程序节点；无外部贴图';mat.asset_mark()
    return mat


def palette(cfg):
    mats={}
    for key,args in {
        'precast':('清水混凝土','bcbab1',.66,0,.001,140,'模板',1.8,3.6),
        'light':('浅灰矿物墙面','d8d5cd',.76,0,.0009,170),
        'aggregate':('暖砂色露骨料','a89986',.77,0,.003,210),
        'sand':('教学楼砂色端墙','b09e87',.73,0,.0025,180),
        'stone':('浅米灰水平石材','bfb6a5',.69,0,.0014,160,'石材',cfg['stone_course'],cfg['stone_length']),
        'roof':('浅灰屋面','a9a9a3',.84,0,.002,90),
        'floor':('公共空间地坪','aba79c',.57,0,.001,160),
        'inner':('室内暖白','cec9bc',.86,0,.0006,140),
        'al':('阳极氧化铝','a7abad',.32,.72),
        'steel':('细拉丝不锈钢','a5a7a4',.34,.80),
        'carbon':('深灰窗框','535955',.38,.58),
        'gasket':('窗扇密封胶条','343834',.83),
        'mint':('餐厅绿窗框','418568',.40,.53),
        'ochre':('暖金窗框','9f854c',.43,.48),
        'cool':('青灰窗框','627d75',.40,.55),
        'white':('浅灰烤漆金属','d5d8d5',.43,.46),
        'lawn':('草坪','738454',.93,0,.003,85,'草地'),
        'pave':('广场灰砖','9d9b95',.83,0,.0015,140,'铺装',.21,.42),
        'path':('浅灰板铺步道','b2aca0',.77,0,.001,145,'铺装',.58,1.12),
        'leaf':('树冠灰绿','758163',.88,0,.001,125),
        'bark':('树干','746553',.89,0,.003,180)
    }.items():
        mats[key]=surface(*args)
    glass=surface('中性低铁建筑玻璃','eef5f1',.045)
    bs=glass.node_tree.nodes['Principled BSDF'];bs.inputs['IOR'].default_value=1.50;bs.inputs['Transmission Weight'].default_value=.98
    glass.diffuse_color=(.31,.43,.42,1)
    mats['glass']=glass
    return mats
