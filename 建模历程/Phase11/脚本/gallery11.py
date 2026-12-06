"""Generate an offline, same-camera contact sheet and full-resolution before/after viewer."""
from pathlib import Path
import json
from PIL import Image
import numpy as np
D=Path(__file__).resolve().parents[1];out=D/'展示';refs=D/'资料/对照参考'
views=json.loads((D/'实时/摄影机位.json').read_text());manifest=json.loads((refs/'索引.json').read_text());labels=['实景或图纸','Blender · Cycles','第十阶段实机','第十一阶段实机']
def lab(p):
    im=np.asarray(Image.open(p).convert('RGB').resize((64,36),Image.Resampling.BOX),dtype=float)[4:33,2:62]/255
    v=np.where(im>.04045,((im+.055)/1.055)**2.4,im/12.92)
    xyz=v@np.array([[.4124564,.2126729,.0193339],[.3575761,.7151522,.119192],[.1804375,.072175,.9503041]])/np.array([.95047,1.,1.08883])
    f=np.where(xyz>(6/29)**3,np.cbrt(xyz),xyz*(29/6)**2/3+4/29)
    return np.stack((116*f[:,:,1]-16,500*(f[:,:,0]-f[:,:,1]),200*(f[:,:,1]-f[:,:,2])),axis=-1)
delta=[]
for r in views:
    name=r['name'];r['photos']=[f'../资料/对照参考/{r["ref"]}.jpg',*[f'{k}/{name}.jpg' for k in ['Blender','修改前','修改后']]]
    r['caption']=manifest[r['ref']]['caption']
    if name in ['一层休闲厅','夜间校园']:r['caption']+='（建筑外部参照）'
    r['video']=('../录屏/'+name+'.webm') if (D/'录屏'/(name+'.webm')).exists() else None
    for file in r['photos']:
        with Image.open(out/file) as im:im.verify()
    prev,new,bl=[lab(out/r['photos'][i]) for i in [2,3,1]]
    err=lambda a,b:round(float(np.median(np.linalg.norm(a-b,axis=-1))),2)
    delta.append({'机位':name,'第十阶段实机相对本轮Cycles':err(prev,bl),'第十一阶段实机相对本轮Cycles':err(new,bl)})
(D/'核验/同机位低频色差.json').write_text(json.dumps(delta,ensure_ascii=False,indent=1))
template="""<!DOCTYPE html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>上海中华职业技术学院 · 固定机位画质对照</title>
<style>
*{box-sizing:border-box}body{background:#eeede7;color:#26372f;margin:0;font:15px/1.65 system-ui,'PingFang SC',sans-serif}main{max-width:1580px;margin:auto;padding:25px clamp(14px,3vw,56px) 36px}header,.tools,.strip{display:flex;gap:18px;align-items:center;justify-content:space-between;flex-wrap:wrap}header{padding-bottom:14px;border-bottom:1px solid #afb8ab}h1,h2{font-family:'Songti SC',serif;margin:0}h1{font-size:clamp(22px,3vw,39px)}h2{font-size:22px}.tools{margin:20px 0 13px}.strip,p{margin:6px 0}.meta,figcaption{color:#47594e}select,button{font:inherit;border:1px solid #8c9c90;padding:5px 10px;background:#f8f7f1;color:#26372f}button{cursor:pointer}button[aria-pressed=true]{background:#2d493b;color:white}a{color:#224d3a;text-underline-offset:.2em}#grid{display:grid;grid-template-columns:1fr 1fr;gap:12px 18px}figure{margin:0}figure img{width:100%;display:block;aspect-ratio:16/9;object-fit:contain;background:#d4d6cd}figcaption{font-size:13px;margin-bottom:3px}.layer{position:relative;aspect-ratio:16/9;background:#d4d6cd}.layer img{display:block;width:100%;position:absolute;inset:0}.layer i{position:absolute;top:0;bottom:0;width:2px;background:white;box-shadow:0 0 5px #171d15}input{width:min(100%,620px);accent-color:#345341}[hidden]{display:none!important}label{margin-right:6px}nav{display:flex;gap:8px}.details{font-size:14px;max-width:1050px;padding-top:12px}@media(max-width:640px){#grid{grid-template-columns:1fr}main{padding:12px}.tools{gap:7px}}
</style><main><header><h1>固定机位画质对照</h1><span>上海中华职业技术学院 · 第十一阶段</span></header><div class="tools"><div><label for="shot">机位</label><select id="shot"></select></div><nav><button id="four" aria-pressed="true">四图对照</button><button id="split" aria-pressed="false">实机叠图</button></nav></div><div class="strip"><h2 id="title"></h2><span class="meta" id="meta"></span></div><div id="grid"></div><section id="compare" hidden><div class="layer"><img id="b" alt="第十一阶段"><img id="a" alt="第十阶段"><i id="line"></i></div><label for="pos">左侧第十阶段 · 右侧第十一阶段</label><input id="pos" type="range" value="50" min="0" max="100"></section><div class="details"><p id="ref"></p><p id="note"></p><p><a id="movie">查看连续实机录屏</a></p><p><a href="../核验/全校园美术复核.md">美术问题记录</a>　<a href="../资料/实景复查.md">实景资料</a></p></div></main><script>
const views=DATA,labels=LABELS,$=id=>document.getElementById(id)
for(const r of views)$('shot').add(new Option(r.name,r.name))
function draw(){let r=views.find(r=>r.name===$('shot').value);$('title').textContent=r.name;$('meta').textContent=[r.season,r.weather,r.hour+' 时','垂直视场 '+r.fov+'°'].join('　/　');$('grid').replaceChildren();labels.forEach((label,i)=>{let fig=document.createElement('figure'),cap=document.createElement('figcaption'),a=document.createElement('a'),img=new Image();cap.textContent=label;a.href=img.src=r.photos[i];img.alt=r.name+' · '+label;a.append(img);fig.append(cap,a);$('grid').append(fig)});$('a').src=r.photos[2];$('b').src=r.photos[3];$('ref').textContent=r.caption;$('note').textContent=r.note||'';$('movie').hidden=!r.video;if(r.video)$('movie').href=r.video;history.replaceState(null,'','#'+encodeURIComponent(r.name))}
function display(s){$('grid').hidden=s;$('compare').hidden=!s;$('four').setAttribute('aria-pressed',String(!s));$('split').setAttribute('aria-pressed',String(s))}
function wipe(){const x=$('pos').value;$('a').style.clipPath='inset(0 '+(100-x)+'% 0 0)';$('line').style.left=x+'%'}
$('four').onclick=()=>display(false);$('split').onclick=()=>display(true);$('shot').onchange=draw;$('pos').oninput=wipe
const initial=decodeURIComponent(location.hash.slice(1));$('shot').value=views.some(r=>r.name===initial)?initial:'起孟楼绿色桁架';draw();wipe()
</script></html>"""
(out/'画质对照.html').write_text(template.replace('DATA',json.dumps(views,ensure_ascii=False)).replace('LABELS',json.dumps(labels,ensure_ascii=False)))
from statistics import median
old=[list(r.values())[1] for r in delta];new=[list(r.values())[2] for r in delta]
rows=['|机位|第十阶段实机与当前 Cycles|第十一阶段实机与当前 Cycles|','|---|---|---|']
rows.extend(f'|[{r["机位"]}](../展示/画质对照.html#{r["机位"]})|{a:.2f}|{b:.2f}|' for r,a,b in zip(delta,old,new))
body=[
    '# 同机位离线与实机色调复核',
    '34 个镜头的两版 Chrome 照片均为 1600 × 900，Cycles 图均为 1152 × 648、12 采样并去噪。对每张图片按面积平均缩为 64 × 36，取相同中心区域，由显示 sRGB 换算为 D65 CIELAB，逐格计算 ΔE76 距离并取中位数。数值越小，此机位两张渲染的大面积颜色越接近。摄影参考因镜头与曝光不同，未参与逐像素打分。',
    f'{sum(b<a for a,b in zip(old,new))} / {len(old)} 个机位的低频距离下降，跨机位中位数由 {median(old):.2f} 变为 {median(new):.2f}。剧场观众厅的改善来自补回顶面漫射灯、收紧室外漏光和调整座区补光。校名近景、球场等机位仍有增加。高频材质、笔画锐度、运动和与真实校园的接近程度需单独看实拍及视频。',
    '\n'.join(rows),
    '[原始测量](同机位低频色差.json) · [四图对照](../展示/画质对照.html) · [十项评分](逐镜头评分.md)']
(D/'核验/离线与实时.md').write_text('\n\n'.join(body)+'\n')
