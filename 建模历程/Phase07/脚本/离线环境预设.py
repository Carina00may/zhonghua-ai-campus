"""Blender 文本编辑器运行本页后，可在控制台使用文末示例。重开工程可还原原镜头时间表。"""
import bpy, math
from mathutils import Vector
def environment(season='夏季',hour=10.5,weather='晴天',wind=.24):
    scene=bpy.context.scene
    declination=math.radians({'春季':6,'夏季':18,'秋季':-3,'冬季':-18}[season]);lat=math.radians(31.5);a=math.pi*(hour-12)/12
    h=math.sin(lat)*math.sin(declination)+math.cos(lat)*math.cos(declination)*math.cos(a)
    direction=Vector((-math.cos(declination)*math.sin(a),math.cos(lat)*math.sin(declination)-math.sin(lat)*math.cos(declination)*math.cos(a),h))
    daylight=min(1,max(0,(h+.14)/.42));wet={'小雨':.48,'中雨':1.}.get(weather,0.)
    scene.frame_set(73 if daylight<.35 else 49 if h<.34 else 25 if weather!='晴天' else 1)
    scene['风力']=wind;scene['秋色']={'春季':.04,'夏季':0.,'秋季':.65,'冬季':.81}[season]
    scene['冬季草色']=float(season=='冬季');scene['积雪']=float(weather=='飘雪');scene['雨湿']=wet
    sun=next(o for o in scene.objects if o.type=='LIGHT' and o.data.type=='SUN')
    sun.rotation_euler=(-direction).to_track_quat('-Z','Y').to_euler();sun.data.energy=3.2*max(0,h)**.55*(1. if weather=='晴天' else .37)
    sky=next(n for n in scene.world.node_tree.nodes if n.type=='TEX_SKY');sky.sun_elevation=math.asin(h);sky.sun_rotation=math.atan2(direction.y,direction.x);sky.air_density=1.2+wet
    bg=next(n for n in scene.world.node_tree.nodes if n.type=='BACKGROUND');bg.inputs['Strength'].default_value=.11+daylight*.53
    bpy.context.view_layer.update()
bpy.app.driver_namespace['campus_environment']=environment
# 例：bpy.app.driver_namespace['campus_environment']('秋季', 17.4, '小雨', .35)
