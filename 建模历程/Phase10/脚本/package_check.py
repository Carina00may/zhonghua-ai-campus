"""Check the deliverable as it will be moved, and fingerprint the source, preview, recording and GPU assets."""
from pathlib import Path
from PIL import Image
import json,hashlib,re
D=Path(__file__).resolve().parents[1];Q=D/'核验';load=lambda p:json.loads(p.read_text());R=D/'实时';v=load(R/'摄影机位.json')
def sha(p):
    h=hashlib.sha256()
    with p.open('rb') as fh:
        for b in iter(lambda:fh.read(1024*1024),b''):h.update(b)
    return h.hexdigest()
count=0
for i,row in enumerate(v):
    n=row['name'];ref=row['ref']
    for file,sz in [(D/'资料/对照参考'/(ref+'.jpg'),None),(D/'展示/修改前'/(n+'.jpg'),(1280,720)),(D/'展示/修改后'/(n+'.jpg'),(1280,720)),(D/'展示/Blender'/(n+'.jpg'),(1152,648)),(D/'展示/四向对照'/f'{i+1:02d}_{n}.jpg',(1472,966))]:
        with Image.open(file) as im:
            if sz:assert im.size==sz,(file,im.size)
            im.verify();count+=1
reg=load(R/'visit-registration.json');assert not reg['questionnaireEnabled'] and not reg['reservationEnabled'] and reg['questionnaireUrl'] is None and reg['reservationUrl'] is None
assert len(v)==len(load(Q/'同机位画面色差.json'))==31
g=load(Q/'glTF规范校验.json');assert all(not a['errors'] and not a['warnings'] for a in g)
ground=load(Q/'草叶边界实面检查.json');assert ground['riskClumps']==[] and ground['rootMisses']==0
source=load(Q/'源工程与资产回读.json');assert len(v)==source['cameraCount'] and source['groundPoints']==(R/'草坪点位.bin').stat().st_size//24
assert source['libraries']['草坪与修剪草叶.blend']['meshes']==6 and source['unlocatedImages']==[] and source['missingMaterials']==[]
for f in [D/'使用说明.md',Q/'全校园美术复核.md',Q/'穿模与闪屏.md',Q/'性能测试.md']:
    prose=re.sub(r"`[^`]*`","",f.read_text())
    for href in re.findall(r'\[[^\]]+\]\(([^)]+)\)',prose):
        if not href.startswith(('http','mailto:')):assert (f.parent/href).is_file(),(f,href)
scope=[D/'Zhonghua_Campus_Phase10.blend',R/'preview.js',R/'story.json',R/'草坪点位.bin',R/'厥文分层遮蔽.bin',*sorted(R.glob('*.glb')),*sorted((D/'资产').glob('*.blend')),*sorted((D/'录屏').glob('*.mp4'))]
out=dict(poses=len(v),verifiedImageReferences=count,registrations=reg,checkedGLB=len(g),grassRootCount=source['groundPoints'],modelAndAssets={str(p.relative_to(D)):dict(bytes=p.stat().st_size,sha256=sha(p)) for p in scope},reportLinks='已核对')
(Q/'交付文件复核.json').write_text(json.dumps(out,ensure_ascii=False,indent=1))
print('PASS',len(v),count,len(scope))
