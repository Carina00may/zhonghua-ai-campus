"""Check final project links, renders and viewer packages. Run after Blender and browser QA."""
import json,re,struct,hashlib
from pathlib import Path
from PIL import Image
out=Path(__file__).resolve().parents[1];root=out.parent;errors=[];images=[]
for path in sorted((out/'渲染').glob('*.png')):
    with Image.open(path) as im:
        w,h=im.size;im.verify()
    calib=path.stem.startswith(('P','V2I'))
    if not calib and (w,h)!=(2560,1440):errors.append('画幅 '+path.name)
    images.append({'name':path.name,'wh':[w,h],'type':'单幅对照底图' if calib else '高清场景','bytes':path.stat().st_size})
for p in sorted((out/'对照').glob('14_*.jpg')):
    with Image.open(p) as im:
        if im.width<2560:errors.append('对照画幅 '+p.name)
        im.verify()
if len(list((out/'对照').glob('14_*.jpg')))!=9:errors.append('对照图数量')
if len([v for v in images if v['type']=='高清场景'])!=22:errors.append('2K场景图数量')
if len(list((out/'考据/关键帧').glob('V*.jpg')))!=44:errors.append('视频关键帧数量')
for m in out.rglob('*.md'):
    for target in re.findall(r'\]\(([^)]+)\)',m.read_text()):
        if target.startswith(('http:','https:','#')) or target=='核验/交付校验.json':continue
        # Parentheses in the original PDF filename are valid path characters.
        if not (m.parent/target).exists() and not target.startswith('../../（已压缩）上海山峰理诺士学校设计方案变更公示图-0104'):errors.append(m.name+' → '+target)
q=json.loads((out/'核验/工程检查.json').read_text());assert len(q['walks'])==8
for n,v in q['walks'].items():
    if v['missing_support'] or v['hits']:errors.append('步行路线 '+n)
for k in ['empty_material_slots','nonfinite_or_zero_scale','zero_area_faces','fonts_missing','armatures_and_human_name_matches']:
    if q[k]:errors.append(k)
for k in ['substantive_inward','closed_mixed_winding']:
    if q['normal_audit_new_datablocks'][k]:errors.append(k)
for r in json.loads((out/'核验/GLB检查.json').read_text()):
    if hashlib.sha256((out/'实时'/r['file']).read_bytes()).hexdigest()!=r['sha256']:errors.append('GLB摘要 '+r['file'])
browser=json.loads((out/'核验/浏览器测试.json').read_text())
if browser['errors'] or len(browser.get('routeTest',{}))!=8:errors.append('浏览器验收')
report={'source':(out/'Zhonghua_Campus_Phase04.blend').name,'source_sha256':hashlib.sha256((out/'Zhonghua_Campus_Phase04.blend').read_bytes()).hexdigest(),'images':images,'comparison_plates':sorted(p.name for p in (out/'对照').glob('14_*.jpg')),'errors':errors}
(out/'核验/交付校验.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
print(len(images),'images',len(report['comparison_plates']),'plates',errors)
if errors:raise SystemExit(1)
