"""Write a self-contained local audition list with playable relative AAC links."""
from html import escape
import json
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

page = """<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>小知 · 校方试听</title>
<style>body{background:#faf7ed;color:#20382c;font:16px/1.65 system-ui;margin:auto;padding:32px 20px;max-width:820px}
h1{font-family:serif}ol{padding-inline-start:1.8em}li{padding:12px 0;border-top:1px solid #c9c4ab}
audio{width:min(100%,32em)}h2{font-size:1.15em;margin:0}p{margin:.4em 0}button{padding:8px 16px;font:inherit}</style>
<h1>小知 · 校方试听</h1><p>共 31 段，约 4 分 53 秒。前四段是思危楼和厥文楼的建筑介绍与分镜配音。</p>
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
(root / "核验/建筑讲解/校方逐轨试听.html").write_text(page)
