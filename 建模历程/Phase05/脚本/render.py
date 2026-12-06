from pathlib import Path
import bpy,sys,time,json
out=Path(__file__).resolve().parents[1];s=bpy.context.scene
shots=[
 ('01_校园西南低空','05 西南低空',1),('02_河侧反向鸟瞰','05 河侧低空',1),('03_日光全景','04 01_校园东南鸟瞰',1),('04_黄金时刻','05 西南低空',49),('05_蓝调时刻','05 西南低空',73),('06_教学街','04 07_教学街',1),('07_元培楼宿舍侧','校准 Y1_P39_宿舍侧长翼',1),('08_起孟楼桁架','04 05_起孟楼与广场',1),('09_思危楼','P2 06_思危楼',1),('10_厥文楼长檐','05 P02 提高机位复算',1),('11A_炎培楼','P2 09_炎培楼',1),('11B_芒种楼入口','04 P35',25),('11C_谷雨楼','04 P33',1),('12_山峰剧场入口','04 06_山峰剧场前场',49),('13_观众厅','06_观众厅全景',73),('14_朱雀河桥','04 09_朱雀河与碧庭路桥',49),('15_田径场','04 10B_从跑道回看校园',1),('16_草坪与建筑','04 08_草坪与建筑',25),('17_座椅软包与木地板','13_座椅构造',73),('18_阴天下的桁架','04 05_起孟楼与广场',25),('19_餐厅公共空间','04 15B_起孟楼一层公共厅',1),('20_剧场前厅','05_前厅公共楼梯',1),('21_池厅','14_起孟楼池厅',1),('22_元培夜廊','04 P47',73),('23_立柱与石铺','04 13_文体中心铺装',1),('24_思危楼活动厅','04 V2I',1)]
shots.extend([('25_剧场蓝调','10_蓝调广场',73),('26_桁架节点','校准 Q2_P42_下弦与端脚',1),('27_元培公共入口','校准 Y3_P31_翼间入口',1)])
shots.extend([('28_河岸与元培楼倒影','05 北岸朝教学组团',1),('29_日光桥面与河岸','04 09_朱雀河与碧庭路桥',1)])
args=sys.argv[sys.argv.index('--')+1:]
preview=args[0]=='proof';dest=(out/'核验/小样') if preview else out/'渲染';dest.mkdir(exist_ok=True)
prefs=bpy.context.preferences.addons['cycles'].preferences;prefs.compute_device_type='METAL';prefs.refresh_devices()
for d in prefs.devices:d.use=d.type=='METAL'
s.cycles.device='GPU' if any(d.use for d in prefs.devices) else 'CPU'
s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGB'
for label,cam,frame in shots:
    if args[1:] and not any(label.startswith(p) for p in args[1:]):continue
    path=dest/(label+'.png')
    if path.exists():continue
    s.frame_set(frame);s.camera=bpy.data.objects[cam]
    xy=s.camera.get('aspect',(16,9));w=640 if preview else 3840 if label[:2] in ['01','04','08','12','13'] else 2048
    s.render.resolution_x=round(w*xy[0]/max(xy));s.render.resolution_y=round(w*xy[1]/max(xy))
    s.cycles.samples=4 if preview else 24 if label[:2] in ('05','13','17','20','21','22') else 14;s.cycles.adaptive_threshold=.07
    s.render.filepath=str(path);start=time.monotonic();bpy.ops.render.render(write_still=True,layer='完整')
    print('SHOT',label,round(time.monotonic()-start,2),flush=True)
