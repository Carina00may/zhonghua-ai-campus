"""Additional matched detail cameras. Reuse an existing public interior view and the inherited gate transform."""
from pathlib import Path
import json,math,bpy
from mathutils import Vector
D=Path(__file__).resolve().parents[1]
def gate(x,n,z):
    a=math.radians(55);return [73.209655+math.cos(a)*x+math.sin(a)*n,z,149.79822-math.sin(a)*x+math.cos(a)*n]
rooms=json.loads((D/'实时/公共空间机位.json').read_text())
extra=[
 ('伸缩门安装节点',gate(-9.4,2.4,1.54),gate(-12.6,-.55,.86),47,12,'hero0','轮轴和胶条尺寸由原门体比例推定。'),
 ('餐厅窗边桌椅',[-67.65,1.44,80.93],[-66.18,.80,81.97],52,12,'w034','细腿与黄色靠背有影像依据，背壳曲率属估算。'),
 ('起孟楼首层公共厅',*rooms['餐厅公共厅'],62,13,'p43','实拍为首层休息厅，几何与嵌灯逐件位置由照片比例推定。')]
file=D/'实时/摄影机位.json';rows=json.loads(file.read_text());sc=bpy.context.scene;bpy.context.preferences.filepaths.save_version=0
cams=bpy.data.objects['10 校门整体'].users_collection[0]
for name,eye,at,fov,hour,ref,note in extra:
    row=dict(name=name,eye=eye,at=at,fov=fov,hour=hour,ref=ref,note=note,season='夏季',weather='晴天')
    existing=next((r for r in rows if r['name']==name),None)
    if existing is None:rows.append(row)
    else:existing.update(row)
    o=bpy.data.objects.get('10 '+name)
    if o is None:
        o=bpy.data.objects.new('10 '+name,bpy.data.cameras.new(name));cams.objects.link(o)
    cam=o.data;cam.lens=36/(2*math.tan(math.radians(fov)/2)*16/9);cam.clip_end=1700
    def cv(p):return Vector((p[0],-p[2],p[1]))
    o.location=cv(eye);o.rotation_euler=(cv(at)-o.location).to_track_quat('-Z','Y').to_euler()
    o['摄影曝光补偿_EV']=.65 if '厅' in name else 0.
text=json.dumps(rows,ensure_ascii=False,indent=1);file.write_text(text)
t=bpy.data.texts['10 机位参数.json'];t.clear();t.write(text)
bpy.ops.wm.save_as_mainfile(filepath=str(D/'Zhonghua_Campus_Phase11.blend'),compress=True)
