from common import *
from mathutils import Matrix
def cameras():
    coll=bpy.data.collections.new('04 · 校园校验镜头');sc.collection.children.link(coll)
    def new(name,pos,target,lens):
        d=bpy.data.cameras.new(name);o=bpy.data.objects.new('04 '+name,d);coll.objects.link(o)
        o.location=pos;o.rotation_euler=(Vector(target)-Vector(pos)).to_track_quat('-Z','Y').to_euler();d.lens=lens;d.clip_end=2500;return o
    for key,v in json.loads((OUT/'考据/相机拟合.json').read_text()).items():
        F=jf if v['frame']=='ZHC-004' else edge(v['frame'],4 if key=='P33' else 2)[0]
        x,y,z,az,el,roll,f=v['p'];a,b,r=map(math.radians,(az,el,roll));pos=Vector((*F(x,y),z))
        aim=Vector((*F(x+math.sin(a)*math.cos(b),y+math.cos(a)*math.cos(b)),z+math.sin(b)))
        o=new(key,pos,aim,36*f/v['wh'][0]);o.data.sensor_fit='HORIZONTAL';o.rotation_euler.rotate_axis('Z',r)
        o['aspect']=v['wh'];o['rms_reference_px']=v['rms_px']
    base={'01_校园东南鸟瞰':'P2 01_校园鸟瞰','02_校园反向鸟瞰':'P2 02_反向鸟瞰','03_校园正北总图':'01 · 正北总平面','04_宿舍至元培楼':'校准 Y4_P34_宿舍方向全景','05_起孟楼与广场':'校准 Q3_P10_餐厅全景','06_山峰剧场前场':'04_悬挑入口','07_教学街':'P2 04_校园主干道','08_草坪与建筑':'P2 R22_草坪与教学翼'}
    for k,n in base.items():
        src=bpy.data.objects[n];o=src.copy();o.data=src.data.copy();o.name='04 '+k;coll.objects.link(o);o.parent=None;o.matrix_world=src.matrix_world.copy()
        if k.startswith(('04','06','07','08')):o.location.z=1.79
    sc.camera=bpy.data.objects['04 01_校园东南鸟瞰']
    F,L=edge('ZHC-001',2)
    # Keep the dining hall ordinary wing and the truss readable in the same view.
    d=bpy.data.objects['04 05_起孟楼与广场'];src=bpy.data.objects['校准 Q4_V1_正向结构'];d.matrix_world=src.matrix_world.copy();d.data.lens=21

    new('09_朱雀河与碧庭路桥',(230,116,3.3),(292,136,1.8),34)
    new('10_操场与厥文楼',(*fieldF(-62,1),5.3),(*fieldF(6,-12),1.35),17)
    sign=next(o for o in sc.objects if 'P31 实拍字牌' in o.name);q=sign.matrix_world.translation
    new('11_元培楼导视',(q.x-4.2,q.y-.9,1.74),(q.x+.3,q.y,q.z-.47),34)
    new('12_运动场边设施',(*fieldF(-58,-6.8),1.76),(*fieldF(-54,-3.3),.61),40)
    new('13_文体中心铺装',(*jf(-8,-6),1.75),(*jf(1.2,-1),.92),41)
    rr=[worldpixel(*p) for p in [(912,450),(1010,469),(1000,573),(899,563)]]
    cen=sum(map(Vector,rr),Vector((0,0)))/4
    p=cen+(Vector(rr[1])-cen)*.66;q=cen+(Vector(rr[3])-cen)*.6
    new('15_思危楼公共活动厅',(*p,1.83),(*q,2.20),24)
    F,L=edge('ZHC-003',5)
    new('15B_起孟楼一层公共厅',(*F(L-4.2,26.32),1.84),(*F(6,20.6),1.75),25)
    paths={
       '宿舍草坪至元培楼':[(-91,49),(-66,41),(-49.84,36.04),(-28.16,28.44),(-7.88,21.96),(5.91,11.26),(10.8,25),(14.4,33),(18.05,33)],
       '教学街至起孟楼':[(5.91,11.26),(6.19,3.10),(-30.13,-1.41),(-40.7,1.0),(-45.8,1.4),(-48.1,-3.4),(-50.68,-7.88),(-52.37,-16.33),(-54.91,-65.61),(-47.3,-74.34),(-46,-78.5)],
       '教学区至思危楼':[(6.19,3.1),(-13,1),(-30.13,-1.41),(-40.7,1.0),(-45.8,1.4),(-48.1,-3.4),(-50.68,-7.88),(-64,-6)],
       '教学区至剧场':[(-50.68,-7.88),(-52.37,-16.33),(-54.91,-65.61),(-47.3,-74.34),(-18.58,-104.18),(-7.60,-109.53),(6.76,-94.89),(14.64,-106.15),(32.10,-121.36),(53.22,-142.20)],
       '主入口至剧场':[(68.99,-156.27),(60.6,-148.77),(53.22,-142.20),(43,-132.1)],
       '操场西缘':[fieldF(-44.8,y) for y in (-35,-23,-12,0,12,22,34)],
       '河岸步道':[(100.24,112.07),(145,108.72),(186.69,105.59),(231,100.83),(275.94,96.02)]}
    sc.frame_end=max(sc.frame_end,5100)
    for idx,(label,points) in enumerate(paths.items()):
        pts=[Vector((x,y,1.79)) for x,y in points];o=new('漫游 '+label,pts[0],pts[1],27)
        lengths=[0.]
        for a,b in zip(pts,pts[1:]):lengths.append(lengths[-1]+(b-a).length)
        def sample(distance):
            for i in range(len(pts)-1):
                if distance<=lengths[i+1]:return pts[i].lerp(pts[i+1],(distance-lengths[i])/(lengths[i+1]-lengths[i]))
            return pts[-1]+(pts[-1]-pts[-2]).normalized()*(distance-lengths[-1])
        distances=sorted(set(lengths+[float(k) for k in range(0,math.ceil(lengths[-1]),2)]))
        last=None
        for dist in distances:
            p=sample(dist);at=sample(dist+4.5);f=100+round(dist/1.42*24)
            o.location=p;rot=(at-p).to_track_quat('-Z','Y').to_euler()
            if last:rot.make_compatible(last)
            o.rotation_euler=rot;last=rot.copy()
            o.keyframe_insert('location',frame=f);o.keyframe_insert('rotation_euler',frame=f)
        for fc in o.animation_data.action.fcurves:
            for kp in fc.keyframe_points:kp.interpolation='LINEAR'
        o['walk_points']=json.dumps(points);o['last_frame']=f;o['start_frame']=100;o['eye_above_nominal_ground_m']=1.65
    sc.frame_set(1)
