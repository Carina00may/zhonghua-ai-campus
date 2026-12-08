"""Write a self-contained local audition list with playable relative AAC links."""
from html import escape
import json
import shutil
from pathlib import Path

root = Path(__file__).resolve().parents[1]
def read(name):
    return json.loads((root / "实时" / name).read_text())

titles = {"boot":"小知 · 开场", "place-gate":"校园入口"}
for chapter in read("story.json")["chapters"]:
    titles[chapter["id"]] = chapter["number"] + " · " + chapter["name"]
    for shot in chapter["shots"]:
        if shot.get("voiceId"):
            titles[shot["voiceId"]] = chapter["name"] + " · " + shot["label"]
for building in read("buildings.json"):
    if building.get("narration"):
        titles[building["narration"]["id"]] = building["name"]
tracks = read("voice.json")
first = ["place-ZHC-002", "discovery-1", "place-ZHC-004", "discovery-2"]
rows = []
for key in first + [k for k in tracks if k not in first]:
    track = tracks[key]
    text = " ".join(escape(c["text"]) for c in track["cues"])
    rows.append(f'<li><h2>{escape(titles[key])}</h2><p>{text}</p>'
                f'<audio controls preload="none" src="../../实时/{escape(track["file"])}"></audio></li>')

direction_rows = []
for key, label, detail in [
    ("A", "清澈的中性伙伴", "当前校园配音，句间留出短暂停顿。"),
    ("B", "温暖的女性向导", "音高稍高，节奏更舒缓。"),
    ("C", "轻未来感的合成向导", "开头加入原创的短电子音。"),
]:
    direction_rows.append(f'<li><h2>{key} · {label}</h2><p>{detail}</p>'
                          f'<audio controls preload="none" src="{key}.m4a"></audio></li>')
page = """<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>小知 · 第十六阶段试听</title>
<style>body{background:#faf7ed;color:#20382c;font:16px/1.65 system-ui;margin:auto;padding:32px 20px;max-width:820px}
h1{font-family:serif}ol{padding-inline-start:1.8em}li{padding:12px 0;border-top:1px solid #c9c4ab}
audio{width:min(100%,32em)}h2{font-size:1.15em;margin:0}p{margin:.4em 0}button{padding:8px 16px;font:inherit}</style>
<h1>小知的三个声音</h1><p>三版使用相同台词。编号 ZHI-01 在音频中读作“知，零一”。</p>
<p>你好，我是小知，编号ZHI-01。今天，我将带你换一个角度认识上海中华职业技术学院。从建筑的光影，到朱雀河上的微风，从知识的积累，到想象的诞生。准备好了吗？我们的校园旅程，即将开始。</p>
<ol>""" + "".join(direction_rows) + """</ol>
<h2>故事和建筑讲解</h2><p>前四段可交替核听思危楼和厥文楼的建筑介绍与故事分镜。</p>
<p>请核听思危楼 sī wēi lóu、厥文楼 jué wén lóu、元培楼 yuán péi lóu、起孟楼 qǐ mèng lóu、炎培楼 yán péi lóu、芒种楼 máng zhòng lóu、谷雨楼 gǔ yǔ lóu、朱雀河 zhū què hé。</p>
<p>语音识别曾将“思危楼”转成“思味楼”，“厥文楼”转成“绝文楼”。请重点核对“危”“厥”“种”的声调，元培、炎培的首字，以及“桁架”“连桥”等术语。</p>
<button id="all">连续播放</button> <output id="status" aria-live="polite"></output><ol>""" + "".join(rows) + """</ol>
<script>
const list=[...document.querySelectorAll('audio')],button=document.getElementById('all'),progress=document.getElementById('status'),done=new Set();
let continuous=false,index=0;
function reset(){continuous=false;button.textContent='连续播放'}
function play(i){list[i].play().catch(()=>{reset();progress.textContent='请点击本段音频继续播放。'})}
for(const [i,player] of list.entries()){
  player.onplay=()=>{index=i;for(const other of list)if(other!==player)other.pause()};
  player.onended=()=>{done.add(i);progress.textContent='已播完 '+done.size+' / '+list.length+' 段';
    if(continuous&&i+1<list.length)play(i+1);else reset()};
}
button.onclick=()=>{if(continuous){list[index].pause();reset();return}
  if(index===list.length-1&&list[index].ended)index=0;
  continuous=true;button.textContent='暂停连续播放';play(index)};
</script></html>"""
samples = root / "资产/小知试听"
(samples / "试听.html").write_text(page)
web = root / "实时/audition"
web.mkdir(exist_ok=True)
for direction in ("A.m4a", "B.m4a", "C.m4a"):
    shutil.copyfile(samples / direction, web / direction)
(web / "index.html").write_text(page.replace("../../实时/voice/", "../voice/"))
