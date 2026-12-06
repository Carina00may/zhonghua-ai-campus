import * as T from 'three'
const $=id=>document.getElementById(id)
export function archive(profile,data,buildings,campus){
 const storageKey='zhc.phase12.archive.1',marks=new Set()
 let last=null,recognized=null,closeTimer,returnFocus
 try{const s=JSON.parse(localStorage.getItem(storageKey)||'{}');for(const id of s.marks||[])marks.add(id);last=s.last}catch{}
 function persist(){try{localStorage.setItem(storageKey,JSON.stringify({marks:[...marks],last}))}catch{}}
 function mark(id){if(id&&!marks.has(id)){marks.add(id);persist()}}
 const validBuildings=buildings.filter(b=>b.id!=='ZHC-P15')
 function draw(){
  const list=$('recordList');list.replaceChildren()
  for(const [id,title] of Object.entries(profile.records)){
   const li=document.createElement('li');li.textContent=title
   const status=document.createElement('small');status.textContent=marks.has(id)?'已记录':'待探索';li.classList.toggle('known',marks.has(id));li.append(status);list.append(li)
  }
  const visited=validBuildings.filter(b=>marks.has(b.id)).map(b=>b.name)
  $('visitedNames').textContent=visited.length?'已辨认　'+visited.join('、'):''
 }
 function answer(text,sources=[]){
  $('answer').textContent=text.replaceAll('{name}',profile.name);$('answerSources').replaceChildren()
  for(const key of sources){
   const [label,url]=data.sources[key],el=document.createElement(url?'a':'span');el.textContent=label
   if(url){el.href=url;el.target='_blank';el.rel='noopener noreferrer'}
   $('answerSources').append(el)
  }
 }
 function show(entry){answer(entry.a,entry.sources);mark(entry.record);draw()}
 function ask(q){
  q=q.trim().toLowerCase()
  if(!q)return
  if(q.includes(profile.name.toLowerCase()))q=q.replaceAll(profile.name.toLowerCase(),'小知')
  if(/预约|实地参观|校园参访/.test(q)){
   answer('请打开校园参访邀请函，查看当前开放情况。意向参访时间由招生办老师联系确认。')
   const link=document.createElement('a');link.href='visit.html?from=campus';link.textContent='打开校园参访';$('answerSources').append(link);return
  }
  if(/几点|电话|收费|分数|学费|就业|工资|开放时间|地址|人数|排名/.test(q)){answer('现有资料中没有核实这项信息。');return}
  if(/眼前|这是什么/.test(q)&&recognized&&!validBuildings.some(b=>[b.name,...b.aliases].some(n=>q.includes(n)))){answer(recognized.name+'。'+recognized.description);return}
  const explicit=validBuildings.filter(b=>[b.name,b.id.toLowerCase(),...b.aliases].some(n=>q.includes(n)))
  if(explicit.length>1){answer(explicit.map(b=>b.name+'是'+b.use+'。'+b.access).join(' '));return}
  const b=explicit[0]||(/这栋|这座|这里|这楼/.test(q)?recognized:null)
  const entries=b?data.entries.filter(entry=>entry.buildingId===b.id):data.entries
  const entry=entries.find(v=>v.q.toLowerCase()===q)||entries.find(v=>v.keys.some(k=>q.includes(k)))
  if(entry)show(entry)
  else if(b)answer(b.name+' · '+b.use+'。'+b.description+' '+b.access)
  else answer('现有资料中没有核实这项信息。你可以换一个楼名，或选择上方的问题。')
 }
 for(const entry of data.entries){const btn=document.createElement('button');btn.textContent=entry.q;btn.setAttribute('aria-label',entry.q);btn.onclick=()=>show(entry);$('questions').append(btn)}
 $('askForm').onsubmit=e=>{e.preventDefault();ask($('askText').value)}
 function tab(selected){
  $('qaPage').hidden=selected!=='qa';$('archivePage').hidden=selected!=='archive'
  $('qaTab').setAttribute('aria-pressed',String(selected==='qa'));$('archiveTab').setAttribute('aria-pressed',String(selected==='archive'));draw()
 }
 $('qaTab').onclick=()=>tab('qa');$('archiveTab').onclick=()=>tab('archive')
 function open(selected='qa'){returnFocus=document.activeElement;tab(selected);$('knowledge').showModal()}
 $('closeKnowledge').onclick=()=>$('knowledge').close()
 $('knowledge').addEventListener('close',()=>returnFocus?.focus?.())
 const ray=new T.Raycaster(),center=new T.Vector2()
 const gate={id:'arrival',name:'学校大门',use:'校园入口',description:'校名前场连接校园道路。入口名称为上海中华职业技术学院。'}
 function clear(){clearTimeout(closeTimer);recognized=null;$('listenPlace').hidden=true;$('identified').hidden=true}
 function scan(automatic=false){
  clear();ray.setFromCamera(center,campus.camera);ray.far=170
  const list=[]
  for(const [k,group] of campus.districts){
   if(!group.visible||['planting','avenue'].includes(k))continue
   group.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh)list.push(o)})
  }
  // The cutaway and streamed furniture live alongside district roots.
  for(const root of campus.scene.children){
   if(!root.visible||[...campus.districts.values()].includes(root))continue
   root.traverseVisible(o=>{if(o.isMesh&&o.userData.building)list.push(o)})
  }
  const hits=ray.intersectObjects(list,false)
  for(const hit of hits){
   const node=hit.object,b=buildings.find(b=>b.id===node.userData.building)
   if(b||/校门|校名/.test(node.name)||/朱雀河/.test(node.material.name)){recognized=b||(/朱雀河/.test(node.material.name)?validBuildings.find(b=>b.id==='RIVER'):gate);break}
   if(!node.material.transparent)break
  }
  if(automatic&&!recognized)return
  if(recognized){mark(recognized.id);$('listenPlace').hidden=!recognized.narration&&recognized!==gate}
  $('identified').textContent=recognized?recognized.name+'　·　'+recognized.use:'此方向暂无建筑标签'
  $('identified').hidden=false;closeTimer=setTimeout(()=>$('identified').hidden=true,4400)
 }
 const lastEye=new T.Vector3(),lastLook=new T.Quaternion();let dwell=0,scanned=false
 function observe(dt,active){
  if(!active){scanned=false;dwell=0;return}
  const camera=campus.camera
  if(lastEye.distanceToSquared(camera.position)>.15**2||lastLook.angleTo(camera.quaternion)>.075){
   lastEye.copy(camera.position);lastLook.copy(camera.quaternion);dwell=0;scanned=false;clear()
  }else if(!scanned&&(dwell+=dt)>.85){scan(true);scanned=true}
 }
 return {mark,observe,get target(){return recognized},save(id){last=id;persist()},get last(){return last},open,scan,clear,draw,marks}
}
