import {startOpeningOverview,campusHome} from './opening-overview.js'
import {facadeReflection} from './facade-reflections.js'
import {floorReflection} from './floor-reflections.js'
import {createFeatures} from './features.js'
import {archive} from './archive.js'
import {loadCompanion} from './companion.js'
import {createStory} from './story.js'
import {beginTransition,clearTransition} from './transitions.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFLoader,pauseLoads,compactDevice} from './campus-loader.js'
import {createCampus,createRenderer,json} from './scene.js'
import {WalkingSpace} from './walking.js'
import {bindEnvironment} from './environment-ui.js'
import {Network} from './routes.js'
import {makeMap} from './map.js'
const $=id=>document.getElementById(id),v=p=>new T.Vector3(...p),clamp=T.MathUtils.clamp
const status=s=>{$('feedback').textContent=s}
const btn=(parent,text,fn)=>{const b=document.createElement('button');b.textContent=text;b.onclick=fn;parent.append(b);return b}
const el=(tag,content,parent,cls)=>{const n=document.createElement(tag);n.textContent=content;if(cls)n.className=cls;parent.append(n);return n}
async function start(){
 const renderer=createRenderer()
 const overviewModel=new GLTFLoader().loadAsync(document.querySelector('link[as=fetch]').href)
 const finishOpening=startOpeningOverview(renderer,overviewModel)
 const startupModels=new Set(['site','entrance','field','forecourt','perimeter','turf','river-ends','juewen-shell','ZHI-01'].map(n=>n+'.glb'))
 const loadedModels=new Set()
 $('loadBar').max=startupModels.size
 T.DefaultLoadingManager.onProgress=url=>{
  const file=decodeURIComponent(url.split('/').pop())
  if(!startupModels.has(file))return
  loadedModels.add(file);$('loadBar').value=loadedModels.size
  $('loadLabel').textContent='基础模型　'+loadedModels.size+' / '+startupModels.size
 }
 const [data,buildings,shots,publicViews,rooms,theatrePath,windowViews,config,letter,registration,profile,tracks,kb,placeVoice]=await Promise.all([
  '校园路网.json','buildings.json','运镜.json','公共空间机位.json','interior.json','剧场公共动线.json',
  '窗后机位.json','story.json','invitation.json','visit-registration.json','guide-profile.json','voice.json','knowledge.json','building-voice.json'
 ].map(json))
 $('loadLabel').textContent='正在构建建筑空间'
 const format=s=>s.replaceAll('{name}',profile.name).replaceAll('{code}',profile.code)
 for(const ch of config.chapters)ch.lines=ch.lines.map(format)
 letter.signature=format(letter.signature)
 for(const b of buildings)if(b.routeStop)data.stops[b.name]=b.routeStop
 const space=new WalkingSpace(data,await json('perimeter.json')),net=new Network(data)
 const campus=await createCampus(renderer,overviewModel,(root,k)=>space.add(root,k),new Set(buildings.map(b=>b.id)))
 space.furniture=campus.rooms7.blocked
 const {camera,scene,rig,districts}=campus,canvas=renderer.domElement
 const floorPass=floorReflection(campus),facadePass=facadeReflection(campus)
 const polish=dt=>{floorPass(dt);facadePass(dt)}
 const orbit=new OrbitControls(camera,canvas);orbit.enableDamping=true;orbit.dampingFactor=.12;orbit.minDistance=.65;orbit.maxDistance=720;orbit.maxPolarAngle=Math.PI*.79;orbit.panSpeed=.8;orbit.zoomSpeed=.80
 const atlas=makeMap($('map'),data,buildings,id=>selectBuilding(id))
 const state={mode:'orbit',selected:null,feet:null,flight:null,track:null,d:0,paused:false,revision:0,section:'完整外观',heading:0,pitch:0,room:null,chapter:0,filmTime:0}
 let features=null,story=null
 const keys=new Set(),poses={...publicViews,...rooms},home=campusHome,initial=rig.facades['ZHC-003']
 const direction=new T.Vector3(),ray=new T.Raycaster();let sealed=false;let previous=0,drag=null,down=null,fade=null,cut=null,lastMap=0,clock=0
 const freshIds=['arrival','ZHC-001','ZHC-002','ZHC-003','ZHC-009','ZHC-008','residences']
 const fresh=freshIds.map(id=>get(id)?.name||({arrival:'校门',residences:'宿舍区'})[id])
 const films=['校园低空','教学街','元培楼长翼','起孟楼绿色桁架','朱雀河与桥','剧场前场','观众厅','河岸回望']
 const art=[
 ['ZHC-003','绿色桁架端脚','三角形腹杆把上、下弦连接成跨越挑空的绿色构架。在端脚机位，可以对读钢杆与玻璃分格的尺度。','绿色桁架端脚'],
 ['ZHC-001','翼间入口','从草坪方向看，实墙、柱列和后退的入口形成了三层深度。沿门前铺地横移，能读出两翼的关系。','元培楼翼间入口'],
 ['ZHC-002','连桥下的活动厅','外梯与连桥把视线引向上层。进入首层，从方凳旁可以看见对侧庭院。','思危楼活动厅'],
 ['ZHC-004','跑道旁的长檐','倾斜的支柱与水平檐线在弯道旁相遇。保持这处斜向视角，可以看清重复支点和跨距。',null],
 ['ZHC-008','从座区看台口','剖面图中的阶梯排台建立了不同高度的观看位置。从后排向台口看，弧形顶面收束了视线。','观众厅']]
 function get(id){return buildings.find(b=>b.id===id)}
 function setPose(eye,at,fov=43){camera.position.copy(eye);orbit.target.copy(at);camera.lookAt(at);if(Math.abs(camera.fov-fov)>.001){camera.fov=fov;camera.updateProjectionMatrix()}}
 function dissolve(){
  const previousSheet=fade
  renderer.render(scene,camera);const sheet=document.createElement('canvas');sheet.width=canvas.width;sheet.height=canvas.height;const painter=sheet.getContext('2d');painter.drawImage(canvas,0,0)
  if(previousSheet){
   painter.globalAlpha=Number(getComputedStyle(previousSheet).opacity)
   painter.drawImage(previousSheet,0,0,sheet.width,sheet.height);previousSheet.remove()
  }
  Object.assign(sheet.style,{position:'fixed',inset:'0',width:'100%',height:'100%',pointerEvents:'none',transition:'opacity .38s ease'});document.querySelector('main').append(sheet);fade=sheet
  sheet.getBoundingClientRect();sheet.style.opacity=0;setTimeout(()=>{sheet.remove();if(fade===sheet)fade=null},450)
 }
 function fly(pair,{interior=false,done=null,instant=false}={}){
  const [p,q]=pair.map(v);if(instant||interior||document.body.dataset.journey==='story'){if(!instant)dissolve();setPose(p,q);state.flight=null;done?.();return}
  const old=camera.position.clone(),dist=old.distanceTo(p),forward=camera.getWorldDirection(new T.Vector3())
  const fromAt=old.clone().addScaledVector(forward,clamp(orbit.target.distanceTo(old),3,180))
  const lift=dist>38?Math.min(84,dist*.45):0
  // Check the actual curved flight before it starts. Interior-to-exterior cuts keep the previous frame.
  const sphere=new T.Sphere(old.clone(),.28),samples=Math.max(2,Math.ceil((dist+2*lift)/.28))
  for(let i=0;i<=samples;i++){
   const t=i/samples;sphere.center.lerpVectors(old,p,t);sphere.center.y+=4*t*(1-t)*lift
   if(space.wall.some(tree=>tree.intersectsSphere(sphere))||space.furniture?.(sphere.center.x,sphere.center.z,sphere.center.y-1.64)){
    dissolve();setPose(p,q);state.flight=null;done?.();return
   }
  }
  state.flight={old,fromAt,p,q,elapsed:0,duration:clamp(.55+dist*.004,.65,2.1),lift,done}
 }
 function panel(k,n){
  delete $('card').dataset.catalogue
  $('card').hidden=false;document.body.classList.add('panel');$('kicker').textContent=k;$('name').textContent=n;$('copy').replaceChildren();$('actions').replaceChildren();$('intro').hidden=true
 }
 function hidePanel(){$('card').hidden=true;document.body.classList.remove('panel')}
 function menu(open){$('directory').hidden=!open;$('catalog').setAttribute('aria-expanded',String(open));document.body.classList.toggle('directory-open',open)}
 function displayMode(){
  for(const b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===state.mode))
  document.body.classList.toggle('cinema',state.mode==='film');$('pad').hidden=state.mode!=='walk'||!matchMedia('(pointer:coarse)').matches
 }
 function setMode(mode){
  clearTransition()
  if(state.sensor||story?.voice.currentId?.startsWith('place-'))story?.voice.stop()
  state.sensor=false;state.eye=1.64;delete document.body.dataset.sensor;$('aiWalk').setAttribute('aria-pressed','false');$('identified').hidden=true
  features?.leave();++state.revision;keys.clear();drag=null;state.flight=null;state.feet=null;state.paused=false;state.track=null;state.d=0;state.room=null;state.freshTarget=null
  orbit.enableDamping=false;if(orbit.enabled)orbit.update();orbit.enableDamping=true;orbit.enabled=mode==='orbit'||mode==='art'||mode==='section'||mode==='route'
  if(mode!=='section')resetSection()
  state.mode=mode;displayMode();$('transport').hidden=true;atlas.route(null);showLine(null);menu(false);$('prefs').hidden=true;$('instructions').hidden=true;$('intro').hidden=true
 }
 function resetSection(){
  for(const {material:m} of campus.sections)m.clippingPlanes[0]=campus.restPlane
  if(cut)renderer.shadowMap.needsUpdate=true;cut=null;state.section='完整外观'
 }
 function overview(){$('atlas').classList.remove('expanded');atlas.mark(null);setMode('orbit');hidePanel();state.selected=null;fly(home);status('校园全景 · 拖动环绕 / 滚轮缩放')}
 function facade(b){return rig.facades[b.id]||[[b.x+47,27,-b.y+40],[b.x,5,-b.y]]}
 function buildingCard(b){
  panel(b.use,b.name);el('h3',b.feature,$('copy'));el('p',b.description,$('copy'));el('p','参观范围　'+b.access,$('copy'))
  if(b.credit)el('p',b.credit,$('copy'))
  const src=el('p','依据　'+b.evidence,$('copy'),'source')
  if(b.source){const l=el('a',' · 设计方项目页',src);l.href=b.source;l.target='_blank';l.rel='noopener'}
  if(b.narration)btn($('actions'),'听小知介绍',()=>{story.voice.start(b.narration);status(b.narration.lines.join(' '))})
  btn($('actions'),'地面参观',()=>enterWalk());btn($('actions'),'定位建筑',()=>selectBuilding(b.id))
  for(const r of b.rooms)btn($('actions'),r,()=>openRoom(r))
  if(['ZHC-001','ZHC-002','ZHC-003','ZHC-005','ZHC-004'].includes(b.id))btn($('actions'),'窗后空间观察',async()=>{
   setMode('art');const token=state.revision
   if(b.id!=='ZHC-004')await Promise.all([campus.ensureRoom(b.id),campus.rooms7.ensure(b.id)])
   if(token!==state.revision)return
   panel(b.name,'窗后空间');el('p',b.id==='ZHC-003'?'浅色桌面、绿色桌脚和黄椅依据校方餐厅照片。桌列位置与取景点为展示推断。':'此机位用于观察内部进深。房间分隔与家具位置按功能推断。',$('copy'))
   btn($('actions'),'返回立面',()=>selectBuilding(b.id));fly(windowViews[b.id],{interior:true});status(b.name+' · 窗后空间观察')
  })
  if(b.id==='ZHC-004')btn($('actions'),'三层建筑剖面',()=>features.open('纵剖面'))
  if(b.id==='ZHC-008'){
   btn($('actions'),'交互剖面',()=>sectionView('纵向剖面'))
   btn($('actions'),'从广场步入观众厅',theatreWalk)
  }
 }
 function selectBuilding(id){
  if(get(id)&&id!=='ZHC-P15')records.mark(id)
  $('atlas').classList.remove('expanded');atlas.mark(id)
  if(id==='RIVER')return features.open('赛艇码头')
  const b=get(id);if(!b)return;setMode('orbit');state.selected=b;buildingCard(b);fly(facade(b));status(b.name)
 }
 function list(query=''){
  const root=$('list');root.replaceChildren()
  for(const b of buildings.filter(b=>[b.name,b.id,...b.aliases].some(s=>s.toLowerCase().includes(query.trim().toLowerCase())))){
   const n=btn(root,b.name,()=>selectBuilding(b.id));el('small',b.id==='ZHC-P15'?'待核':b.use,n)
  }if(!root.children.length)el('p','没有匹配的楼宇',root)
 }
 list();$('search').oninput=e=>list(e.target.value);$('search').onkeydown=e=>{if(e.key==='Enter')$('list').querySelector('button')?.click()}
 $('catalog').onclick=()=>{const open=$('directory').hidden;menu(open);if(open)$('search').focus()}
 function groundPose(){
  const b=state.selected;if(b&&data.stops[b.name]){const p=data.stops[b.name];return [p,[b.x,2.1,-b.y]]}
  if(b){const pose=facade(b);return [[pose[0][0],1.79,pose[0][2]],pose[1]]}
  return [data.stops['校门'],data.stops['山峰剧场']]
 }
 async function enterWalk(pair=null,label='校园步行',sensor=false){
  const chosen=pair|| (state.room?poses[state.room]:groundPose());setMode('walk');hidePanel()
  const token=state.revision
  if(Math.hypot(chosen[0][0]-4,chosen[0][2]-150)<79)await campus.loadTheatre()
  if(token!==state.revision)return
  try{await campus.ensureWalk(v(chosen[0]))}catch{status('步行区域尚未载入，请再次进入');return}
  if(token!==state.revision)return
  const target=space.place(v(chosen[0]))
  if(!target){setMode('orbit');status('此机位没有可站立的支承面');if(state.selected)buildingCard(state.selected);return}
  state.feet=target;state.sensor=sensor;state.eye=sensor?profile.height:1.64;document.body.dataset.sensor=String(sensor);$('aiWalk').setAttribute('aria-pressed',String(sensor));$('height').textContent='人眼高度';const pos=target.clone();pos.y+=state.eye
  const aim=v(chosen[1]).sub(v(chosen[0])).normalize();state.heading=Math.atan2(aim.x,-aim.z);state.pitch=Math.asin(clamp(aim.y,-.9,.9))
  dissolve();setPose(pos,pos.clone().add(aim),54);status(label+' · WASD 移动 / 拖动转头 / Esc 退出')
 }
 async function openRoom(name){
  if(features.levels.includes(name)||['赛艇码头','水上巡游'].includes(name))return features.open(name)
  const token=++state.revision,b=buildings.find(b=>b.rooms.includes(name))
  if(!b||!poses[name])return
  const buildingCards={'ZHC-001':['yuanpei','每一个新的想法，都从这里开始。'],'ZHC-005':['yanpei','让知识在实践中生长。']}
  const [kind,caption]=buildingCards[b.id]||(rooms[name]?['theatre','属于想象力的舞台，即将开启。']:['floors','正在准备室内空间。'])
  const finish=beginTransition(kind,name,caption)
  try{
   if(rooms[name])await campus.loadTheatre()
   const jobs=[campus.ensureRoom(b.id),campus.rooms7.ensure(b.id)]
   let completed=0
   if(buildingCards[b.id])finish.progress(0,jobs.length)
   await Promise.all(jobs.map(async job=>{await job;if(buildingCards[b.id])finish.progress(++completed,jobs.length)}))
  }catch{
   if(token===state.revision){
    panel('资源载入中断',name);btn($('actions'),'重新载入',()=>openRoom(name))
    btn($('actions'),'返回上一画面',hidePanel);btn($('actions'),'轻量导览',()=>location.assign('lite.html'))
   }
   return
  }finally{finish()}
  if(token!==state.revision)return
  setMode('orbit');state.room=name;state.selected=b
  panel(b.name,name);el('p',b.access,$('copy'));el('p',b.evidence,$('copy'),'source')
  if(!['计算机房','工业互联网实训室'].includes(name))btn($('actions'),'在此步行',()=>enterWalk(poses[name],name));btn($('actions'),'返回外观',()=>selectBuilding(b.id))
  if(b.id==='ZHC-008')btn($('actions'),'查看剖面',()=>sectionView('纵向剖面'))
  fly(poses[name],{interior:true});status(b.name+' · '+name)
 }
 async function artView(i){
  setMode('art');const row=art[(i+art.length)%art.length],b=get(row[0]);state.artIndex=art.indexOf(row);state.selected=b;const token=state.revision
  if(rooms[row[3]])await campus.loadTheatre()
  if(token!==state.revision)return
  panel('建筑艺术　/　'+b.name,row[1]);el('p',row[2],$('copy'));el('p','空间观察与解读 · '+b.evidence,$('copy'),'source')
  btn($('actions'),'下一章节',()=>artView(state.artIndex+1));btn($('actions'),'上一章节',()=>artView(state.artIndex-1));btn($('actions'),'楼宇档案',()=>selectBuilding(b.id))
  fly(poses[row[3]]||facade(b),{interior:['观众厅','思危楼活动厅'].includes(row[3])});status('建筑艺术 · '+(state.artIndex+1)+' / '+art.length)
 }
 const cutViews={'完整外观':[[66,17,214],[4,6,153]],'移除屋顶':[[45,77,209],[2,4,155]],'首层平切':[[44,68,208],[2,3,156]],'夹层平切':[[44,68,208],[2,3,156]],'纵向剖面':[[66,34,109],[0,4,155]]}
 async function sectionView(name){
  const same=state.mode==='section',old=same?state.section:null
  if(!same)setMode('section')
  const token=++state.revision;await campus.loadTheatre();if(token!==state.revision)return
  state.selected=get('ZHC-008');state.section=name
  const side=name==='纵向剖面',n=side?new T.Vector3(-.669,0,.743):new T.Vector3(0,-1,0)
  const end=side? -n.dot(new T.Vector3(2,0,155)):name==='首层平切'?3.4:name==='夹层平切'?6.2:name==='移除屋顶'?-2:70
  const start=cut&&!side&&cut.normal.dot(n)>.99?cut.plane.constant:side?end+75:70
  if(old&&old!==name)dissolve()
  resetSection();state.section=name;const plane=new T.Plane(n,start)
  if(name!=='完整外观'){for(const row of campus.sections)if(name!=='移除屋顶'||row.part==='roof'){row.material.clippingPlanes[0]=plane}
   cut={plane,normal:n,start,end,elapsed:0}
  }
  renderer.shadowMap.needsUpdate=true
  panel('山峰剧场　/　空间剖读',name);el('p','从屋盖、夹层到座区，沿真实模型逐层观察。图纸复原范围包括前厅、观众厅与舞台。',$('copy'))
  for(const k of Object.keys(cutViews))btn($('actions'),k,()=>sectionView(k)).classList.toggle('active',k===name)
  for(const k of Object.keys(rooms))btn($('actions'),k,()=>openRoom(k))
  fly(cutViews[name]);status('山峰剧场 · '+name)
 }
 let line
 function showLine(track){
  if(line){scene.remove(line);line.geometry.dispose();line.material.dispose();line=null}
  if(!track)return
  const xyz=[],indices=[]
  for(let i=0;i<track.pts.length;i++){
   const p=track.pts[i],before=track.pts[Math.max(0,i-1)],after=track.pts[Math.min(track.pts.length-1,i+1)]
   const side=new T.Vector3(after.z-before.z,0,before.x-after.x).normalize().multiplyScalar(.31)
   xyz.push(p.x+side.x,p.y-1.50,p.z+side.z,p.x-side.x,p.y-1.50,p.z-side.z)
   if(i){const n=i*2;indices.push(n-2,n-1,n,n,n-1,n+1)}
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setIndex(indices)
  line=new T.Mesh(geo,new T.MeshBasicMaterial({color:0xae593d,side:T.DoubleSide}));scene.add(line)
 }
 function transport(name,allowNext=true){
  $('transport').hidden=false;$('chapter').textContent=name;$('pause').textContent=state.paused?'继续':'暂停';$('pause').hidden=false;$('next').hidden=!allowNext
 }
 function routeSetup(){
  setMode('route');panel('校园步行','路线导航')
  function choose(title,id,value){const l=el('label',title,$('copy')),s=document.createElement('select');s.id=id;l.append(s);for(const name of Object.keys(data.stops))s.append(new Option(name,name));s.value=value;s.onchange=preview;return s}
  const from=choose('出发地点','from','校门'),to=choose('目的地','to','元培楼'),desc=el('p','',$('copy'))
  function preview(){const t=net.path(from.value,to.value);state.preview=t;atlas.route(t);showLine(t)
   desc.textContent=t?'参考距离 '+Math.round(t.size)+' 米 · 依据模型道路与公共铺地。':'请选择两个可连通的不同地点。';startBtn.disabled=!t
   if(t){const b=new T.Box3().setFromPoints(t.pts),c=b.getCenter(new T.Vector3()),r=Math.max(34,b.getSize(new T.Vector3()).length()*.89);fly([c.clone().add(new T.Vector3(r*.55,r,r*.8)).toArray(),c.toArray()])}
  }
  const startBtn=btn($('actions'),'跟随路线',()=>beginRoute(state.preview,from.value+' → '+to.value));btn($('actions'),'平面路线图',()=>{$('atlas').hidden=false;$('map').style.display='block';$('atlas').classList.toggle('expanded')});btn($('actions'),'结束',overview);preview();status('选择出发地点和目的地')
 }
 function beginRoute(t,title){
  if(!t)return
  $('atlas').classList.remove('expanded');state.flight=null;state.track=t;state.d=0;state.paused=false;orbit.enabled=false;atlas.route(t);showLine(null);hidePanel();dissolve();trackPose();transport(title,false);status('沿校园公共道路前进')
 }
 async function theatreWalk(){
  setMode('route');const token=state.revision;await campus.loadTheatre();if(token!==state.revision)return
  beginRoute(net.track(theatrePath),'前场 → 前厅楼梯 → 观众厅')
 }
 function trackPose(){
  const t=state.track,p=t.sample(state.d),a=t.sample(state.d-1.35),b=t.sample(state.d+2.7),dir=b.sub(a).normalize()
  setPose(p,p.clone().addScaledVector(dir,5),52)
 }
 function freshStop(i){
  setMode('fresh');state.chapter=i;const name=fresh[i],b=get(freshIds[i])||(freshIds[i]==='residences'?get('ZHC-007'):null);state.selected=b
  panel('新生导览　'+(i+1)+' / '+fresh.length,name)
  el('p',b?b.description:'从主要入口出发，沿公共道路认识教学、生活与体育空间。',$('copy'))
  if(i===0){const source=el('p','学校将开放街道与院落作为两个层次的校园公共空间。',$('copy'),'source');const a=el('a',' 校园生活',source);a.href='https://www.shzhc.edu.cn/life';a.target='_blank';a.rel='noopener'}
  btn($('actions'),i===fresh.length-1?'结束导览':'前往'+fresh[i+1],()=>{
   if(i===fresh.length-1){overview();return}
   const t=net.path(name,fresh[i+1]);if(!t){status('两站之间暂未连通');return}
   state.freshTarget=i+1;beginRoute(t,name+' → '+fresh[i+1]);$('next').hidden=false;$('next').textContent='到站查看'
  });btn($('actions'),'在此步行',()=>enterWalk([data.stops[name],b?[b.x,2.1,-b.y]:data.stops['山峰剧场']],name))
  btn($('actions'),'结束导览',overview);fly(b?facade(b):poses['校门']);status('已到参观点 · '+name)
 }
 async function film(i=0){
  if(state.mode!=='film')setMode('film');state.filmTime=-1
  const token=++state.revision;await campus.loadTheatre();if(token!==state.revision)return
  hidePanel();state.chapter=i;state.filmTime=0;state.paused=false;dissolve();filmPose();$('next').textContent='下一章';transport(films[i])
 }
 function filmPose(){
  const n=state.chapter*108,t=clamp(state.filmTime*24,0,107),i=Math.floor(t),j=Math.min(i+1,107),a=shots[n+i],b=shots[n+j]
  setPose(v(a[0]).lerp(v(b[0]),t-i),v(a[1]).lerp(v(b[1]),t-i),a[2])
 }
 function resumeOrbit(){
  const p=camera.position.clone(),q=p.clone().addScaledVector(camera.getWorldDirection(direction),10)
  setMode('orbit');hidePanel();setPose(p,q);status('自由探索');if(state.selected)buildingCard(state.selected)
 }
 $('pause').onclick=()=>{state.paused=!state.paused;$('pause').textContent=state.paused?'继续':'暂停'}
 $('next').onclick=()=>{if(state.mode==='film'){if(state.chapter===7)overview();else film(state.chapter+1)}else if(state.freshTarget!=null)freshStop(state.freshTarget)}
 $('exitMode').onclick=resumeOrbit
 const actions={orbit:overview,walk:()=>enterWalk(),art:()=>artView(0),route:routeSetup,fresh:()=>freshStop(0),film:()=>film(0)}
 for(const b of document.querySelectorAll('[data-mode]'))b.onclick=actions[b.dataset.mode]
 $('closeCard').onclick=()=>{if(state.mode==='feature'){overview();return}if(['fresh','section','art','route'].includes(state.mode))resumeOrbit();hidePanel()}
 $('featured').onclick=()=>artView(0);$('mapHome').onclick=overview
 $('mapExpand').onclick=()=>{$('map').style.display='block';$('atlas').classList.toggle('expanded')};$('mapFold').onclick=()=>{const folded=$('map').style.display==='none';$('map').style.display=folded?'block':'none';$('mapFold').textContent=folded?'−':'+'}
 $('mapToggle').onclick=()=>{$('atlas').hidden=!$('atlas').hidden};$('quality').onchange=e=>{automatic=e.target.value==='auto';if(!automatic)campus.quality(e.target.value);resetTiming()};$('light').onchange=e=>campus.environment(e.target.value)
 $('settings').onclick=()=>{$('prefs').hidden=!$('prefs').hidden;$('instructions').hidden=true}
 $('help').onclick=()=>{$('instructions').hidden=!$('instructions').hidden;$('prefs').hidden=true}
 function clean(){const on=document.body.classList.toggle('clean');$('restore').hidden=!on}
 $('clean').onclick=$('restore').onclick=clean
 $('full').onclick=async()=>{if(document.fullscreenElement){await document.exitFullscreen();return}
  if(document.body.classList.contains('clean')){clean();return}
  try{await document.documentElement.requestFullscreen()}catch{clean();status('当前窗口净览')}
 };document.addEventListener('fullscreenchange',()=>{$('full').textContent=document.fullscreenElement?'退出全屏':'全屏'})
 canvas.addEventListener('pointerdown',()=>{if(document.body.dataset.journey==='story'&&!story.model.observing)story.observe()},{capture:true})
 canvas.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];if(state.flight){state.flight=null}if(state.mode==='walk'||state.mode==='feature'){drag=down;canvas.setPointerCapture(e.pointerId)}})
 canvas.addEventListener('pointermove',e=>{if(state.mode==='feature'&&drag){features.pan(e.clientX-drag[0],e.clientY-drag[1]);drag=[e.clientX,e.clientY]}if(state.mode==='walk'&&drag){state.heading+=(e.clientX-drag[0])*.003;state.pitch=clamp(state.pitch-(e.clientY-drag[1])*.003,-1.30,1.30);drag=[e.clientX,e.clientY]}})
 canvas.addEventListener('pointerup',e=>{
  drag=null
  if(down&&e.button===0&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<4){
   if((['free','story'].includes(document.body.dataset.journey)&&features.pickSeat(e.clientX,e.clientY))||(state.mode==='orbit'&&features.pickPier(e.clientX,e.clientY))){down=null;return}
  }
  if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>4||state.mode!=='orbit'||e.button!==0){down=null;return}
  down=null;ray.setFromCamera(new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),camera)
  const hits=ray.intersectObjects([...districts.entries()].filter(([k])=>k!=='planting').map(([,r])=>r),true)
  for(const hit of hits){const b=hit.object.userData.building;if(b){selectBuilding(b);break}if(!hit.object.material.transparent)break}
 })
 canvas.addEventListener('pointercancel',()=>{drag=null;down=null})
 for(const b of document.querySelectorAll('[data-key]')){b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(b.dataset.key)};b.onpointerup=b.onpointercancel=()=>keys.delete(b.dataset.key)}
 addEventListener('blur',()=>{keys.clear();drag=null})
 addEventListener('keydown',e=>{
  if(e.target.matches('input,select'))return
  if(e.code==='KeyH'&&!e.repeat){clean();return}
  if(e.code==='Escape'&&document.body.dataset.journey==='story'&&!document.body.classList.contains('clean')){if(story.model.observing)story.resume();else story.free();return}
  if(e.code==='Escape'&&['home','letter'].includes(document.body.dataset.journey))return
  if(e.code==='Escape'){if(document.body.classList.contains('clean'))clean();else if(!$('prefs').hidden||!$('instructions').hidden){$('prefs').hidden=$('instructions').hidden=true}else if(state.mode==='walk')overview();else resumeOrbit();return}
  if(state.mode==='walk'&&/^(Key[WASD]|Arrow|Shift)/.test(e.code)){keys.add(e.code);e.preventDefault()}
 });addEventListener('keyup',e=>keys.delete(e.code))
 function updateWalk(dt){
  if(!state.feet)return
  const f=Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown')),a=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'))
  const yaw=state.heading,k=dt*(keys.has('ShiftLeft')||keys.has('ShiftRight')?2.9:1.55)/Math.max(1,Math.hypot(a,f))
  if(f||a)space.advance(state.feet,(Math.sin(yaw)*f+Math.cos(yaw)*a)*k,(-Math.cos(yaw)*f+Math.sin(yaw)*a)*k)
  camera.position.x=state.feet.x;camera.position.z=state.feet.z;camera.position.y=T.MathUtils.damp(camera.position.y,state.feet.y+state.eye,14,dt)
  camera.rotation.order='YXZ';camera.rotation.set(state.pitch,-yaw,0)
 }
 function companionState(){
  if($('knowledge').open)return 'thinking'
  if(story.model.screen==='home')return $('landing').classList.contains('booting')?'wake':'idle'
  if(story.model.screen==='letter'||(story.model.screen==='story'&&story.model.index===config.chapters.length-1))return 'farewell'
  if(story.voice.speaking)return 'speaking'
  if(state.sensor)return $('identified').hidden?'observe':'recognized'
  return 'idle'
 }
 let automatic=true,lastSample=0,slow=0,fast=0,samples=0,sampleStart=0
 function resetTiming(){slow=0;fast=0;samples=0;sampleStart=0;lastSample=0}
 let lastAdjustment=0
 function adapt(time){
  if(!automatic || document.hidden){resetTiming();return}
  if(!sampleStart)sampleStart=time
  if(lastSample && time-lastSample>42)slow++
  if(lastSample && time-lastSample<19)fast++
  lastSample=time;samples++
  if(time-sampleStart<12000 || time-lastAdjustment<24000)return
  const levels=['low','mid','high'],i=levels.indexOf(campus.level)
  if(slow/samples>.24 && i>0)campus.quality(levels[i-1])
  else if(fast/samples>.98 && i===0 && !compactDevice)campus.quality('mid')
  else if(fast/samples>.995 && i===1 && !matchMedia('(pointer:coarse)').matches)campus.quality('high')
  else if(campus.level==='low' && slow/samples>.7){status('当前设备帧率较低，可切换轻量导览');$('lightTourLink').hidden=false}
  if(levels[i]!==campus.level)lastAdjustment=time
  resetTiming()
 }
 let streamAt=0,letterFrame=0,theatreRetry=0
 function frame(time){
  if(document.hidden || renderer.getContext().isContextLost())return
  if(document.body.dataset.journey==='letter'){
   if(time-letterFrame<350)return
   letterFrame=time;resetTiming()
  }else adapt(time)
  const dt=Math.min(.085,Math.max(0,(time-(previous||time))/1000));previous=time;clock+=dt
  if(state.flight){const f=state.flight;f.elapsed+=dt;let t=Math.min(1,f.elapsed/f.duration);t=t*t*(3-2*t);const p=f.old.clone().lerp(f.p,t);p.y+=4*t*(1-t)*f.lift
   setPose(p,f.fromAt.clone().lerp(f.q,t));if(t>=1){state.flight=null;f.done?.()}
  }else if(state.mode==='walk')updateWalk(dt)
  else if(state.mode==='film'&&state.filmTime>=0){if(!state.paused)state.filmTime+=dt;filmPose()
   if(state.filmTime>=4.5){if(state.chapter<7){state.filmTime=-1;film(state.chapter+1)}else overview()}
  }else if(state.track){if(!state.paused)state.d=Math.min(state.track.size,state.d+dt*1.62);trackPose()
   if(state.d>=state.track.size){if(state.freshTarget!=null)freshStop(state.freshTarget);else{resumeOrbit();status('已到达目的地')}}
  }else if(orbit.enabled){
   orbit.update();if(camera.position.y<.55){orbit.target.y+=.55-camera.position.y;camera.position.y=.55}
  }
  features.frame(dt,sealed);story.frame(dt);robotFrame(dt,companionState());if(state.sensor)$('listenPlace').textContent=story.voice.speaking?'停止介绍':'听介绍';records.observe(dt,state.sensor&&!document.body.classList.contains('clean'))
  if(state.sensor&&story.voice.currentId?.startsWith('place-')&&story.voice.currentId!==placeVoice[records.target?.id]?.id)story.voice.stop()
  if(cut&&cut.elapsed<.9){cut.elapsed+=dt;const t=clamp(cut.elapsed/.9,0,1);cut.plane.constant=T.MathUtils.lerp(cut.start,cut.end,t*t*(3-2*t));renderer.shadowMap.needsUpdate=true}
  if(time-lastMap>110){atlas.update(camera.position,camera.getWorldDirection(direction));lastMap=time}
  // The auditorium and stage are enclosed by opaque walls. Keep the lobby and its views outside live.
  const px=camera.position.x+46.45997,pz=camera.position.z-143.0404,roomX=.743145*px+.669131*pz,roomY=.669131*px-.743145*pz
  const forward=camera.getWorldDirection(direction),margin=sealed?.18:.8
  const inside=districts.has('theatre')&&state.mode!=='section'&&roomX>12.4+margin&&roomX<62-margin&&roomY>3+margin&&roomY<27-margin&&camera.position.y<10&&camera.position.y>-.4&&(.743145*forward.x+.669131*forward.z<.52||roomX<41)
  if(inside!==sealed){
   sealed=inside;for(const [k,root] of districts)if(k!=='plaza'&&k!=='theatre')root.visible=!sealed
   districts.get('plaza')?.traverse(o=>{if(o.isMesh&&o.userData.building!=='ZHC-008')o.visible=!sealed})
   renderer.shadowMap.needsUpdate=true
  }
  const room=districts.get('theatre'),near=Math.hypot(camera.position.x-4,camera.position.z-154)
  if(room){
   const active=state.mode==='section'||near<(room.visible?105:92)
   if(room.visible!==active){room.visible=active;renderer.shadowMap.needsUpdate=true}
  }else if(state.mode==='walk'&&near<83&&time>=theatreRetry){theatreRetry=time+20000;campus.loadTheatre().catch(()=>status('剧场室内加载失败'))}
  if(time>=streamAt){campus.stream(camera.position,sealed);campus.perimeterFrame(camera.position);streamAt=time+300}
  campus.rooms7.stream(camera,sealed)
  campus.climate.draw(dt,campus.level);campus.turfFrame(dt,camera,campus.level,sealed);features.reflect(dt);polish(dt)
  renderer.render(scene,camera)
 }
 setPose(v(initial[0]),v(initial[1]),57);displayMode();status('拖动环绕 · 滚轮缩放')
 bindEnvironment(campus,view=>{
  if(view==='校名墙'||view==='元培草坪'){setMode('orbit');hidePanel();$('prefs').hidden=true;const pair=view==='校名墙'?[[80.72,2.0,156.3],[72.17,1.57,151.22]]:[[-49,1.7,-51],[10,4,-56]];fly(pair,{done:()=>{camera.fov=view==='校名墙'?31:51;camera.updateProjectionMatrix()}});return}
  if(view==='校门'){enterWalk(poses['校门'],'清晨校园');return}
  if(view==='餐厅雨窗'){enterWalk(poses['餐厅窗边席位'],'餐厅窗边席位 · 雨景');return}
  setMode('orbit');hidePanel()
  const views={'河岸':[[156,4,-138],[76,6,-113]],'桁架':initial,'教学街':[[6,3,-13],[30,6,-40]]}
  fly(views[view]);status('自由探索')
 })
 features=await createFeatures({campus,space,state,orbit,panel,el,btn,setMode,setPose,dissolve,status,hidePanel,enterWalk,get,goRoad:()=>{state.selected=get('ZHC-004');enterWalk(groundPose(),'厥文楼外步道')}})
 function featureDirectory(){
  setMode('orbit');hidePanel();menu(false);panel('校园导览','特色体验')
  const options=[['建筑艺术漫游',()=>artView(0)],['厥文楼三层探索',()=>features.open('完整建筑')],['图书馆阅读时光',()=>features.open('二层图书馆')],['篮球场体验',()=>features.open('三层篮球场')],['泛舟朱雀',()=>features.open('赛艇码头')],['山峰剧场',()=>sectionView('纵向剖面')],['四季校园',()=>{hidePanel();$('prefs').hidden=false}],['日落与蓝调时刻',()=>{overview();campus.environmentControl.update({hour:18.1,weather:'晴天'})}]]
  $('card').dataset.catalogue='features'
  const covers=['architecture','juewen','library','court','river','theatre','seasons','evening']
  options.forEach(([label,fn],i)=>{
   const b=btn($('actions'),label,fn),img=document.createElement('img')
   img.src='covers/'+covers[i]+'.jpg';img.alt='';b.prepend(img)
  })
 }
 $('featureMenu').onclick=()=>{if(!$('card').hidden&&$('name').textContent==='特色体验'){hidePanel();return}featureDirectory()}
 const robotFrame=await loadCompanion(campus,space)
 const records=archive(profile,kb,buildings,campus)
 story=createStory({profile,records,tracks,config,letter,registration,buildings,features,campus,orbit,state,setMode,setPose,dissolve,hidePanel,sectionView,openRoom,enterWalk,selectBuilding,clean})
 $('askFree').onclick=()=>records.open();$('askFree').textContent='问问'+profile.name
 function sensorWalk(fromStory){
  const shot=config.chapters[story.model.index].shots[story.model.shot]
  const place=get(shot.placeId)
  const gatePose=[[80.72,1.72,156.3],[72.22,2.35,151.1]]
  let pair=state.selected?groundPose():gatePose
  if(fromStory){
   pair=shot.start
   // An aerial or waterborne camera cannot be placed at walking height on solid ground.
   if(pair[0][1]>12||shot.placeId==='RIVER'||!shot.placeId||shot.placeId==='arrival'){
    pair=shot.placeId==='RIVER'?features.views['赛艇码头']||gatePose:place?facade(place):gatePose
   }
  }
  if(fromStory&&!space.place(v(pair[0]))&&place){
   const ground=place.routeStop||[pair[0][0],1.79,pair[0][2]]
   pair=[ground,[place.x,2.1,-place.y]]
  }
  if(fromStory)story.free()
  records.clear();enterWalk(pair,profile.name+' · 视觉传感器',true)
 }
 $('aiWalk').onclick=()=>{if(state.sensor){resumeOrbit();return}sensorWalk(false)}
 $('storyWalk').onclick=()=>sensorWalk(true)
 $('height').onclick=()=>{state.eye=state.eye===profile.height?1.64:profile.height;$('height').textContent=state.eye===1.64?'传感器高度':'人眼高度'}
 $('listenPlace').onclick=()=>{
  const entry=records.target?.narration||placeVoice[records.target?.id]
  if(!entry)return
  if(!$('sensorVoiceOn').checked)$('sensorVoiceOn').click()
  if(story.voice.speaking)story.voice.skip();else story.voice.start(entry)
 }
 $('scan').onclick=()=>records.scan();$('backStory').onclick=story.continueSaved
 document.body.dataset.journey='loading'
 $('loadLabel').textContent='正在准备日光与建筑材质'
 campus.climate.draw(.035,campus.level)
 await renderer.compileAsync(scene,camera)
 renderer.render(scene,camera)
 await new Promise(resolve=>requestAnimationFrame(resolve))
 const openingPose=finishOpening()
 const openingScene=(await overviewModel).scene
 openingScene.traverse(o=>{
  if(!o.isMesh)return
  if(!['west','teaching','yanpei-shell','plaza','planting'].includes(o.userData.district))o.geometry.dispose()
  o.material.dispose()
 })
 openingScene.clear()
 document.body.dataset.journey='home'
 T.DefaultLoadingManager.onProgress=undefined
 performance.mark('campus-ready')
 window.campusEnvironment=campus.environmentControl
 window.campusTest={...campus,polish,features,story,records,state,space,net,buildings,overview,selectBuilding,enterWalk,openRoom,sectionView,orbit,facade,artView}
 let hiddenVoice=false
 function syncLoop(){
  const suspended=document.hidden||renderer.getContext().isContextLost()||document.body.dataset.gpu==='lost'
  previous=0;resetTiming()
  renderer.setAnimationLoop(suspended?null:frame)
  if(suspended){if(story.voice.speaking){hiddenVoice=true;story.voice.pause()}campus.climate.sound.sleep()}
  else{campus.climate.sound.wake();if(hiddenVoice){hiddenVoice=false;story.voice.resume()}}
 }
 document.addEventListener('visibilitychange',syncLoop)
 canvas.addEventListener('webglcontextlost',()=>{pauseLoads(true);syncLoop()})
 canvas.addEventListener('webglcontextrestored',()=>{
  try{campus.quality('low');campus.restoreSky();renderer.shadowMap.needsUpdate=true
   document.body.removeAttribute('data-gpu');$('gpuRecovery').hidden=true;pauseLoads(false);syncLoop()
  }catch{location.replace('lite.html?reason=gpu')}
 })
 syncLoop()
 if(location.hash==='#free'||openingPose){
  story.free({immediate:true})
  const [eye,at]=openingPose||home
  setPose(v(eye),v(at))
  renderer.render(scene,camera)
  status('校园全景 · 拖动环绕 / 滚轮缩放')
 }
}
start().catch(()=>location.replace('lite.html?reason=load'))
