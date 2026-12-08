import {beginTransition,showTransitionError} from './transitions.js'
import * as T from 'three'
import {makeVoice} from './voice.js'
import {invitation} from './visit.js'
const $=id=>document.getElementById(id)
const smooth=t=>t*t*(3-2*t)
function button(host,text,action){const b=document.createElement('button');b.textContent=text;b.onclick=action;host.append(b);return b}
function interpolated(a,b,t,target){
 return target.set(T.MathUtils.lerp(a[0],b[0],t),T.MathUtils.lerp(a[1],b[1],t),T.MathUtils.lerp(a[2],b[2],t))
}

export function createStory({config,profile,tracks,records,letter,registration,buildings,features,campus,orbit,state,setMode,setPose,dissolve,hidePanel,sectionView,openRoom,enterWalk,selectBuilding,clean}){
 const chapters=config.chapters,environment=campus.environmentControl,sound=campus.climate.sound
 const model={screen:'home',index:0,shot:0,elapsed:0,playing:false,observing:false,revision:0}
 const eye=new T.Vector3(),aim=new T.Vector3(),anchor=new T.Vector3()
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
 let savedEnvironment=environment.getState(),idle=0,muted=false,score=.44,air=.52,copyVisible=true,currentPins=[],fractions=[],lastHour=-1
 const chapter=()=>chapters[model.index]
 const byId=new Map(buildings.map(b=>[b.id,b]))
 function shotVoice(ch,shot){
  return shot.voiceId?{id:shot.voiceId,lines:[ch.lines[shot.cue]]}:ch
 }
 function shotLabel(shot){
  const b=byId.get(shot.placeId)
  return b&&shot.detail?b.name+' · '+shot.detail:shot.label
 }
 const voice=makeVoice(tracks,text=>{$('narration').textContent=text;$('visionCaption').textContent=model.screen==='free'?text:'';if(model.screen==='home'&&text)$('bootWords').textContent=text},yes=>sound.duck(yes))
 let bootStep=-1,bootStart=0,bootDone=false
 const format=s=>s.replaceAll('{name}',profile.name).replaceAll('{code}',profile.code)
 for(const [id,text] of Object.entries({homeTitle:profile.storyTitle,homeTheme:profile.theme,homeEnglish:profile.english,plateCode:profile.code,plateName:profile.name+' · 校园向导',bootCode:profile.code,fileCode:profile.code,fileName:profile.name+'的校园档案',startStory:'与'+profile.name+'一起探索　→',askStory:'问问'+profile.name}))$(id).textContent=text
 const opening=config.chapters[0].shots
 $('hearBoot').onclick=()=>{
  muted=false;audio();sound.unlock();bootStart=performance.now()-7000;bootStep=-1
  voice.start({id:'boot',lines:profile.openingVoice.map(format)})
 }
 function finishBoot(){
  voice.stop()
  bootDone=true;$('landing').classList.remove('booting');pose(opening[1],.18)
 }
 $('skipBoot').onclick=finishBoot
 function openingFrame(){
  if(bootDone)return
  if(!bootStart)bootStart=performance.now()
  const sec=(performance.now()-bootStart)/1000
  if(sec>=19||reduced){finishBoot();return}
  const step=sec<2.5?0:sec<7?1:sec<11?2:sec<15?3:4
  if(step!==bootStep){
   if(step>1)dissolve()
   if(!voice.speaking)$('bootWords').textContent=format(profile.boot[step]);bootStep=step
  }
  $('landing').style.setProperty('--boot-dark',Math.max(0,.86-sec*.30))
  if(step<2)pose(config.opening,Math.min(1,sec/7))
  else if(step<4)setPose(eye.set(75.71,1.03,155.89),aim.set(74.8,.47,154.7),40)
  else pose(opening[1],(sec-15)/4)
 }
 function screen(value){model.screen=value;document.body.dataset.journey=value;document.body.classList.remove('observing')}
 function panels(){for(const id of ['soundPanel','chapterList','placePanel'])$(id).hidden=true;$('contents').setAttribute('aria-expanded','false');$('places').setAttribute('aria-expanded','false')}
 function pose(shot,t){
  const f=reduced?.5:smooth(Math.max(0,Math.min(t,1)))
  setPose(interpolated(shot.start[0],shot.end[0],f,eye),interpolated(shot.start[1],shot.end[1],f,aim),shot.fov)
 }
 function audio(){voice.mute(muted);environment.update({audio:!muted,ambience:air,bgm:muted?0:score});$('muteStory').textContent=muted?'开启声音':'静音';$('homeSound').textContent=muted?'导览声音 · 关':'导览声音 · 开';$('letterSound').textContent=muted?'开启声音':'静音';$('storySound').textContent=muted?'声音 · 关':'声音'}
 function music(cfg){sound.setTheme(cfg)}
 function home(){
  voice.stop();bootDone=false;bootStep=-1;bootStart=0;$('landing').classList.add('booting')
  $('continueChapter').hidden=!records.last
  if(model.screen!=='home')dissolve()
  if(model.screen==='free')savedEnvironment=environment.getState()
  ++model.revision;setMode('story');hidePanel();panels();model.playing=false;model.observing=false;screen('home');idle=0
  environment.update({...savedEnvironment,hour:10.25,weather:'晴天',audio:false,bgm:0});music(null);pose(config.opening,0);$('skipBoot').focus({preventScroll:true})
 }
 function free({immediate=false}={}){
  voice.stop();records.clear()
  if(!immediate)dissolve()
  ++model.revision;const wasHome=model.screen==='home';panels();hidePanel();setMode('orbit');screen('free')
  model.playing=false;model.observing=false;music(null);environment.update(savedEnvironment)
  if(wasHome)pose(config.opening,.4)
  $('journeyHome').focus({preventScroll:true})
 }
 function sync(){
  const ch=chapter()
  $('togglePlay').textContent=model.observing?'继续旅程':model.playing?'暂停':'继续'
  $('inspect').textContent=model.observing?'回到镜头':'自由观察'
  $('prevStory').disabled=model.index===0
  $('nextStory').textContent=model.index===chapters.length-1?'阅读邀请函　→':'下一章　→'
  $('chapterCopy').hidden=!copyVisible||model.observing
  $('hideText').textContent=copyVisible?'隐藏文字':'显示文字'
  $('chapterNo').textContent=ch.number+'　/　'+ch.name
  $('chapterTitle').textContent=ch.title;
  $('locator').textContent=model.observing?'自主观察':shotLabel(ch.shots[model.shot])
  $('places').hidden=!ch.hotspots.length
 }
 function pins(){
  const host=$('hotspots');host.replaceChildren();currentPins=[]
  for(const id of chapter().hotspots){
   const b=buildings.find(v=>v.id===id)
   const pin=button(host,'',()=>detail(b));pin.hidden=true;pin.dataset.placeId=b.id;pin.className='hotspot';pin.title=b.feature;pin.setAttribute('aria-label','查看'+b.name)
   const name=document.createElement('span');name.textContent=b.name;pin.append(name)
   currentPins.push({pin,b})
  }
 }
 function observe(){
  if(model.observing)return
  voice.pause();dissolve();model.playing=false;model.observing=true;document.body.classList.add('observing');setMode('orbit');hidePanel();sync()
 }
 function resume(){
  if(model.observing){dissolve();setMode('story');hidePanel();model.observing=false;document.body.classList.remove('observing');environment.update(chapter().environment);lastHour=-1;audio();pose(chapter().shots[model.shot],model.elapsed/fractions[model.shot])}
  panels();model.playing=true;voice.resume();sync()
 }
 function toggle(){if(!model.playing)resume();else{model.playing=false;voice.pause();sync()}}
 function togglePanel(id){
  const was=$(id).hidden;panels();$(id).hidden=!was
  if(id==='chapterList')$('contents').setAttribute('aria-expanded',String(was))
  if(id==='placePanel')$('places').setAttribute('aria-expanded',String(was))
 }
 function detailsAction(fn){
  observe();panels();fn()
 }
 function detail(b){
  records.mark(b.id)
  observe();panels();const box=$('placePanel');box.hidden=false;box.replaceChildren()
  const title=document.createElement('h2');title.textContent=b.name;box.append(title)
  for(const text of [b.description,b.access]){const p=document.createElement('p');p.textContent=text;box.append(p)}
  if(b.id!=='RIVER')button(box,'观察立面',()=>detailsAction(()=>selectBuilding(b.id)))
  for(const name of chapter().rooms.filter(s=>b.rooms.includes(s)))button(box,'进入'+name,()=>detailsAction(()=>openRoom(name)))
  if(chapter().section&&b.id==='ZHC-008')button(box,'建筑剖面',()=>detailsAction(()=>sectionView('纵向剖面')))
  button(box,'继续旅程',resume)
 }
 function places(){
  const box=$('placePanel');togglePanel('placePanel');if(box.hidden)return
  box.replaceChildren();for(const id of chapter().hotspots){const b=buildings.find(i=>i.id===id);button(box,b.name,()=>detail(b))}
 }
 async function preload(ch){
  if(!ch)return
  const jobs=[]
  for(const id of ch.buildings){
   if(id==='ZHC-004'||!ch.rooms.some(room=>byId.get(id)?.rooms.includes(room)))continue
   if(id.startsWith('ZHC-'))jobs.push(campus.ensureRoom(id),campus.rooms7.ensure(id))
  }
  const floors=features.levels.flatMap((room,index)=>ch.rooms.includes(room)?[index]:[])
  if(floors.length)jobs.push(features.ensure(floors.filter(index=>index<2)))
  if(floors.includes(1))jobs.push(features.ensureLibrary())
  if(ch.rooms.some(room=>['赛艇码头','水上巡游'].includes(room)))jobs.push(features.ensureRiver())
  if(ch.enter.preloadTheatre)jobs.push(campus.loadTheatre())
  await Promise.all(jobs)
 }
 async function go(index){
  voice.stop();voice.unlock();const revision=++model.revision
  const ch=chapters[index];if(!ch)return
  model.playing=false;sound.unlock()
  const finish=beginTransition(ch.id==='reading'?'library':ch.id==='theatre'?'theatre':'chapter',ch.title,'小知正在整理这一章的探索记录。')
  try{await preload(ch)}catch{if(revision===model.revision)showTransitionError(ch.title,()=>go(index));return}finally{finish()}
  if(revision!==model.revision)return
  setMode('story');hidePanel();panels();dissolve();screen('story');model.index=index;model.shot=0;model.elapsed=0;model.observing=false;model.playing=true;lastHour=-1
  environment.update(ch.environment);audio();music(ch.audio);records.save(ch.id);voice.start(shotVoice(ch,ch.shots[0]));voice.prime(chapters[index+1]&&shotVoice(chapters[index+1],chapters[index+1].shots[0]))
  fractions=ch.shots.map(s=>s.voiceId?Math.max(s.seconds,(tracks[s.voiceId]?.cues.at(-1)?.end||0)+.7):s.seconds);pins();sync();pose(ch.shots[0],0)
  if(!reduced)$('chapterCopy').animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:900})

 }
 function invite(){
  if(['sessionStorage','localStorage'].some(area=>{try{return window[area].getItem('campusVisitLater')==='1'}catch{return false}})){free();return}
  voice.stop();records.mark(chapter().id)
  const ch=chapters.at(-1);++model.revision;model.playing=false;model.observing=false
  if(chapter().exit.clearSection)setMode('story')
  hidePanel();panels();pose(ch.shots.at(-1),1);environment.update({hour:ch.endHour})
  screen('letter');$('saved').textContent='';music({...ch.audio,interval:5,level:.55});$('saveLetter').focus({preventScroll:true})
 }
 function next(completed=false){if(completed){records.mark(chapter().id);if(chapter().id==='learning')records.mark('ai')}if(model.index+1<chapters.length)go(model.index+1);else invite()}
 function frame(dt){
  for(const lamp of campus.stageLights){
   const onStage=model.screen==='story'&&chapter().section&&!model.observing&&model.shot===chapter().shots.length-1
   lamp.intensity=T.MathUtils.damp(lamp.intensity,onStage?195:71,.68,dt)
  }
  if(model.screen==='home'){openingFrame();return}
  if(model.screen!=='story')return
  const ch=chapter(),shot=ch.shots[model.shot]
  if(model.playing){
   const duration=fractions[model.shot];model.elapsed=Math.min(duration,model.elapsed+dt);pose(shot,model.elapsed/duration)
   const fraction=(fractions.slice(0,model.shot).reduce((a,b)=>a+b,0)+model.elapsed)/fractions.reduce((a,b)=>a+b,0)
   if(ch.endHour!=null){const h=ch.environment.hour+(ch.endHour-ch.environment.hour)*smooth(fraction);if(Math.abs(h-lastHour)>.018){environment.update({hour:h});lastHour=h}}
   progress.forEach((b,i)=>b.style.setProperty('--filled',i<model.index?1:i===model.index?fraction:0))
   if(model.elapsed>=duration){
    if(model.shot+1<ch.shots.length){dissolve();model.shot++;model.elapsed=0;const current=ch.shots[model.shot];pose(current,0);if(current.voiceId)voice.start(shotVoice(ch,current));sync()}
    else next(true)
   }
  }
  if(currentPins.length){
   campus.camera.updateMatrixWorld()
   for(const {pin,b} of currentPins){
    anchor.set(b.x,9,-b.y).project(campus.camera)
    pin.hidden=b.id!==chapter().shots[model.shot].placeId||model.observing||anchor.z<0||anchor.z>1||Math.abs(anchor.x)>.84||anchor.y<-.26||anchor.y>.70
    if(!pin.hidden)pin.style.transform='translate('+((anchor.x+1)*innerWidth/2)+'px,'+((1-anchor.y)*innerHeight/2)+'px)'
   }
  }
 }
 function continueSaved(){const index=chapters.findIndex(ch=>ch.id===records.last);return go(Math.max(0,index))}
 $('continueChapter').onclick=continueSaved
 $('askStory').onclick=()=>{if(model.playing)toggle();records.open()}
 $('replayVoice').onclick=()=>{voice.start(shotVoice(chapter(),chapter().shots[model.shot]))}
 invitation(letter,registration)
 const progress=chapters.map((ch,i)=>{
  button($('chapterList'),ch.number+'　'+ch.name,()=>go(i)).title=ch.title
  const b=button($('chapterProgress'),'',()=>go(i));b.title=ch.name;b.setAttribute('aria-label',ch.number+' '+ch.name);return b
 })
 $('startStory').onclick=()=>go(0);$('filmStory').onclick=$('journeyHome').onclick=home
 $('freeExplore').onclick=$('quitStory').onclick=$('letterFree').onclick=free
 $('prevStory').onclick=()=>go(model.index-1);$('nextStory').onclick=()=>{if(model.index===chapters.length-1)dissolve();next()}
 $('togglePlay').onclick=toggle;$('inspect').onclick=()=>model.observing?resume():observe()
 $('contents').onclick=()=>togglePanel('chapterList');$('places').onclick=places
 $('hideText').onclick=()=>{copyVisible=!copyVisible;sync()};$('pure').onclick=clean
 $('homeSound').onclick=$('letterSound').onclick=()=>{muted=!muted;voice.unlock();sound.unlock();audio()}
 $('storySound').onclick=()=>togglePanel('soundPanel');$('muteStory').onclick=()=>{muted=!muted;audio()}
 $('scoreGain').value=score;$('airGain').value=air
 $('scoreGain').oninput=e=>{score=Number(e.target.value);audio()};$('airGain').oninput=e=>{air=Number(e.target.value);audio()}
 $('chapterList').addEventListener('keydown',e=>{if(e.key==='Escape')panels()})
 home()
 return {frame,model,observe,go,free,home,resume,continueSaved,voice}
}
