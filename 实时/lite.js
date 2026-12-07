'use strict'
const $=id=>document.getElementById(id)
async function start(){
 const get=async n=>{const r=await fetch(n);if(!r.ok)throw Error();return r.json()}
 const [story,places,tracks,voice]=await Promise.all(['story.json','buildings.json','voice.json','building-voice.json'].map(get))
 const chapters=story.chapters
 let chapter=0,point=0,building=null
 if(location.search){
  try{const saved=JSON.parse(localStorage.getItem('zhc.phase12.archive.1')||'{}')
   chapter=Math.max(0,chapters.findIndex(c=>c.id===saved.last))}catch{}
 }
 const a=$('audio')
 const opt=(id,t,v)=>$(id).add(new Option(t,v))
 opt('chapters','选择章节','');chapters.forEach((c,i)=>opt('chapters',c.number+' · '+c.name,i))
 opt('buildings','选择建筑','');places.forEach(b=>opt('buildings',b.name,b.id))
 function display(title,img,text,file,scene){
  a.pause();if(file){a.src=file;a.hidden=false}else{a.removeAttribute('src');a.hidden=true}a.load()
  $('title').textContent=title;$('view').src='gallery/'+img+'.jpg';$('view').alt=scene;$('scene').textContent=scene;$('caption').textContent=text
 }
 function show(){
  building=null;$('buildings').value='';const c=chapters[chapter],shot=c.shots[point],id=shot.voiceId||c.id
  const v=tracks[id],image=shot.voiceId||'chapter-'+c.id
  display(c.title,image,(v?.cues.map(x=>x.text)||c.lines).join('\n'),v?.file,shot.voiceId?shot.label:c.name)
  $('chapters').value=chapter;$('previous').disabled=!chapter&&!point;$('next').textContent=chapter===chapters.length-1?'完成导览':'下一站'
 }
 function place(id){
  const b=places.find(x=>x.id===id);if(!b)return
  building=b;$('chapters').value='';const n=b.narration||voice[id]
  display(b.name,'place-'+id,b.use+'　·　'+b.description,tracks[n?.id]?.file,b.feature)
  $('previous').disabled=false;$('next').textContent='下一栋建筑'
 }
 $('chapters').onchange=e=>{if(e.target.value!==''){chapter=Number(e.target.value);point=0;show()}}
 $('buildings').onchange=e=>place(e.target.value)
 function move(delta){
  if(building){const ids=Array.from($('buildings').options).slice(1).map(o=>o.value);const id=ids[(ids.indexOf(building.id)+delta+ids.length)%ids.length];$('buildings').value=id;place(id);return}
  const shots=chapters[chapter].shots
  if(shots[0].voiceId&&point+delta>=0&&point+delta<shots.length)point+=delta
  else if(chapter+delta===chapters.length){
   const later=['sessionStorage','localStorage'].some(area=>{try{return window[area].getItem('campusVisitLater')==='1'}catch{return false}})
   if(later){$('buildings').selectedIndex=1;place($('buildings').value)}else location.href='visit.html';return
  }else{chapter=Math.max(0,chapter+delta);point=delta<0&&chapters[chapter].shots[0].voiceId?chapters[chapter].shots.length-1:0}
  show()
 }
 $('previous').onclick=()=>move(-1);$('next').onclick=()=>move(1)
 $('state').textContent=location.search?'已切换至轻量导览。可以继续听小知讲解、浏览建筑或申请参访。':''
 a.onerror=()=>{if(a.hidden)return;$('state').textContent='音轨未能载入。讲解全文已显示，可重新选择本章再播放。'}
 show()
}
start().catch(()=>{$('state').textContent='导览资料暂时未能载入。';const link=document.createElement('a');link.href='lite.html';link.textContent='重新载入';$('state').append(link)})
