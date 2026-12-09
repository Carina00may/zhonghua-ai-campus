import {beginTransition} from './transitions.js'
import {applyFinish} from './scene.js'
import {riverReflection} from './water-reflections.js'
import * as T from 'three'
import {GLTFLoader,ownedRegion} from './campus-loader.js'
const $=id=>document.getElementById(id)
const levels=['一层休闲厅','二层图书馆','三层篮球场']
export async function createFeatures(ctx) {
 const {campus,space,state,orbit,panel,el,btn,setMode,setPose,dissolve,status,goRoad,hidePanel,enterWalk}=ctx
 const {scene,camera,renderer,climate,environmentControl:env}=campus
 const data=await (await fetch('特写机位.json')).json(), {views,seats,angle,origin}=data
 const loader=new GLTFLoader(),plane=campus.juewenPlane,pick=new T.Raycaster(),chairMeshes=[],localDir=new T.Vector3(),center=new T.Vector3(...data.boatCenter)
 const models=new Map()
 function model(file){
  if(!models.has(file))models.set(file,loader.loadAsync(file).then(g=>g.scene).catch(error=>{
   models.delete(file);throw error
  }))
  return models.get(file)
 }
 const [shell,ends]=await Promise.all([model('juewen-shell.glb'),model('river-ends.glb')])
 const base=new T.Group(),boat=new T.Group(),pier=new T.Group()
 base.add(shell);scene.add(boat,pier,base)
 const wet=[];campus.districts.get('site').traverse(o=>{if(o.isMesh&&/朱雀河/.test(o.material.name))wet.push(o)})
 const riverMat=wet.find(o=>o.name.includes('WATER')).material
 ends.traverse(o=>{if(o.isMesh){o.material=riverMat;wet.push(o)}});scene.add(ends)
 const reflect=riverReflection(campus,wet)
 const cutMaterials=new Map()
 function surfaces(root,building){
  root.traverse(o=>{
   if(!o.isMesh)return
   if(building){
    o.userData.building='ZHC-004'
    const roof=/Roof|L3_线灯/.test(o.name),key=o.material.uuid+roof
    if(!cutMaterials.has(key)){
     const m=o.material.clone();applyFinish(m,campus.finishes);m.clippingPlanes=[roof?campus.juewenRoof:plane,campus.juewenBottom];m.clipShadows=true
     if(/玻璃/.test(m.name) && m.transmission>0){
      // Tinted panes use the same environment reflection as the building façade.
      m.transmission=0;m.transparent=true;m.opacity=.24;m.roughness=.12
      m.metalness=.035;m.color.setRGB(.42,.50,.52)
     }
     m.side=m.transparent?T.DoubleSide:m.side
     campus.rooms7.shade(m);cutMaterials.set(key,m)
    }
    o.material=cutMaterials.get(key)
   }
   climate.bind(o,building?'juewen':'river-detail');o.receiveShadow=true;o.castShadow=!o.material.transparent
   if(o.material.map)o.material.map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
   if(o.material.transparent){o.material.depthWrite=false;o.renderOrder=3}
  })
  root.updateMatrixWorld(true)
 }
 surfaces(base,true);space.add(base,'juewen')
 // Four structural meshes also ship with the streamed exterior for the distant view.
 const sharedShell=[]
 shell.traverse(o=>{if(o.isMesh && o.name.startsWith('ZHC-004'))sharedShell.push(o)})
 let riverPending,releaseRiver,lastRiver=0
 function ensureRiver(){
  lastRiver=performance.now()
  if(!riverPending)riverPending=Promise.all([model('dock.glb'),model('eight.glb')]).then(([dock,vessel])=>{
   surfaces(dock,false);surfaces(vessel,false)
   pier.add(dock);boat.add(vessel)
   const removeCollision=space.add(dock,'pier'),releaseDock=ownedRegion(dock),releaseBoat=ownedRegion(vessel)
   releaseRiver=()=>{
    removeCollision?.();dock.removeFromParent();vessel.removeFromParent()
    releaseDock();releaseBoat();models.delete('dock.glb');models.delete('eight.glb')
    riverPending=null;releaseRiver=null;renderer.shadowMap.needsUpdate=true
   }
   renderer.shadowMap.needsUpdate=true
  }).catch(error=>{riverPending=null;throw error})
  return riverPending
 }
 // Broad contact shadows anchor the shared furniture without adding a light per table.
 const stamp=document.createElement('canvas');stamp.width=stamp.height=64
 const brush=stamp.getContext('2d'),grad=brush.createRadialGradient(32,32,0,32,32,32)
 grad.addColorStop(0,'rgba(37,30,22,.43)');grad.addColorStop(.51,'rgba(42,35,25,.25)');grad.addColorStop(1,'rgba(48,43,34,0)')
 brush.fillStyle=grad;brush.fillRect(0,0,64,64)
 const contactMat=new T.MeshBasicMaterial({map:new T.CanvasTexture(stamp),transparent:true,depthWrite:false,clippingPlanes:[plane,campus.juewenBottom]})
 const contact=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),contactMat,data.obstacles.length)
 const dummy=new T.Object3D()
 data.obstacles.forEach(([x,y,z,w,d],i)=>{
  dummy.position.set(origin[0]+Math.cos(angle)*x-Math.sin(angle)*y,z+.006,-origin[1]-Math.sin(angle)*x-Math.cos(angle)*y)
  dummy.rotation.y=angle;dummy.scale.set(w*1.70,1,d*1.85);dummy.updateMatrix();contact.setMatrixAt(i,dummy.matrix)
 });contact.computeBoundingSphere();contact.renderOrder=1
 const obstacles=data.obstacles,c=Math.cos(angle),s=Math.sin(angle)
 const oldBlocked=space.furniture
 space.furniture=(x,z,h)=>{
  if(oldBlocked(x,z,h))return true
  const dx=x-origin[0],dy=-z-origin[1],u=c*dx+s*dy,v=-s*dx+c*dy
  return u>=0&&u<=74&&v>=2&&v<=40&&obstacles.some(([cx,cy,base,w,d,height])=>h+.2<base+height&&h+1.72>base&&Math.abs(u-cx)<w/2+.24&&Math.abs(v-cy)<d/2+.24)
 }
 // Preload the detail tier once. Batch actual shared meshes per floor and asset.
 const furniture=new T.Group(),floorRecords=new Map(),shelfTiers=[]
 scene.add(furniture)
 let coreTask,releaseCore,lastIndoor=0
 function takeMaterials(root){
  const mats=new Set()
  root.traverse(o=>{if(o.isMesh)mats.add(o.material)})
  return ()=>{for(const [key,m] of cutMaterials)if(mats.has(m))cutMaterials.delete(key)}
 }
 function ensureCore(){
  if(!coreTask)coreTask=model('juewen.glb').then(async detail=>{
   surfaces(detail,true)
   await renderer.compileAsync(detail,camera,scene)
   base.add(detail);scene.add(contact)
   const clear=space.add(detail,'juewen'),dispose=ownedRegion(detail),forget=takeMaterials(detail)
   releaseCore=()=>{clear?.();detail.removeFromParent();contact.removeFromParent();dispose();forget();models.delete('juewen.glb');coreTask=null;releaseCore=null}
   renderer.shadowMap.needsUpdate=true
  }).catch(e=>{coreTask=null;throw e})
  return coreTask
 }
 function ensureFloor(floor){
  if(floorRecords.has(floor))return floorRecords.get(floor).task
  const file=floor===1?'reading-library.glb':'reading-lounge.glb',record={}
  floorRecords.set(floor,record)
  record.task=model(file).then(async src=>{
   src.updateMatrixWorld(true);const batches=new Map(),chairs=[],shelves=[]
   src.traverse(o=>{if(!o.isMesh)return
    const coord=o.getWorldPosition(new T.Vector3()),key=o.geometry.uuid+'-'+o.material.uuid+'-'+Math.floor(coord.y/4)
    if(!batches.has(key))batches.set(key,[]);batches.get(key).push(o)
   })
   const g=new T.Group()
   for(const group of batches.values()){
    const proto=group[0],mesh=new T.InstancedMesh(proto.geometry,proto.material,group.length)
    mesh.name=proto.name;group.forEach((o,i)=>mesh.setMatrixAt(i,o.matrixWorld));mesh.computeBoundingSphere();g.add(mesh)
    if(proto.name.includes('曲木阅读椅'))chairs.push(mesh)
    if(proto.name.includes('通景书架')){
     // Distant tiers keep the book silhouettes and portal, omitting separate spine labels and page blocks.
     const full=proto.geometry,colors=full.attributes.color,idx=full.index,indices=[]
     const swatches=[new T.Color(0xe0dbcd),new T.Color(0xd6cbb3)],tint=new T.Color()
     for(let j=0;j<idx.count;j+=3){
      tint.fromBufferAttribute(colors,idx.getX(j))
      if(swatches.some(c=>Math.abs(c.r-tint.r)+Math.abs(c.g-tint.g)+Math.abs(c.b-tint.b)<.024))continue
      indices.push(idx.getX(j),idx.getX(j+1),idx.getX(j+2))
     }
     const simplified=new T.BufferGeometry()
     for(const [key,value] of Object.entries(full.attributes))simplified.setAttribute(key,value)
     simplified.setIndex(indices)
     const far=new T.InstancedMesh(simplified,proto.material,mesh.count)
     far.instanceMatrix=mesh.instanceMatrix;far.name=mesh.name+'_远景';far.computeBoundingSphere();far.visible=false;g.add(far)
     shelves.push({mesh,far,center:mesh.boundingSphere.center.clone()})
    }
   }
   surfaces(g,true)
   await renderer.compileAsync(g,camera,scene)
   shelfTiers.push(...shelves);chairMeshes.push(...chairs)
   furniture.add(g)
   const dispose=ownedRegion(g),forget=takeMaterials(g)
   record.release=()=>{
    for(const row of shelves)shelfTiers.splice(shelfTiers.indexOf(row),1)
    for(const chair of chairs)chairMeshes.splice(chairMeshes.indexOf(chair),1)
    g.removeFromParent();dispose();forget();models.delete(file);floorRecords.delete(floor)
   }
   renderer.shadowMap.needsUpdate=true
  }).catch(e=>{floorRecords.delete(floor);throw e})
  return record.task
 }
 function ensure(floors=[0,1]){
  lastIndoor=performance.now()
  return Promise.all([ensureCore(),...floors.map(ensureFloor)])
 }
 let finishTask,releaseFinish,lastLibrary=0
 function ensureLibrary(){
  lastLibrary=performance.now()
  if(!finishTask)finishTask=model('library-finish.glb').then(async root=>{
   surfaces(root,true)
   await renderer.compileAsync(root,camera,scene)
   base.add(root)
   const release=ownedRegion(root),mats=new Set()
   root.traverse(o=>{if(o.isMesh)mats.add(o.material)})
   releaseFinish=()=>{
    root.removeFromParent();release();models.delete('library-finish.glb')
    for(const [key,mat] of cutMaterials)if(mats.has(mat))cutMaterials.delete(key)
    finishTask=null;releaseFinish=null;renderer.shadowMap.needsUpdate=true
   }
   renderer.shadowMap.needsUpdate=true
  }).catch(e=>{finishTask=null;throw e})
  return finishTask
 }
 function look(pair,fov=55){setPose(new T.Vector3(...pair[0]),new T.Vector3(...pair[1]),fov)}
 function resetPlanes(){
  for(const p of [plane,campus.juewenRoof,campus.juewenBottom]){p.normal.set(0,1,0);p.constant=2000}
 }
 let current=null,elapsed=0,paused=false,astern=false,turn=0
 function leave(){
  if(current){resetPlanes();boat.position.set(0,0,0);climate.uniforms.eWake.value.z=0;renderer.shadowMap.needsUpdate=true}
  current=null;elapsed=0;paused=false;astern=false;turn=0
 }
 function action(label,fn){return btn($('actions'),label,fn)}
 function preset(label){
  const isRain=label==='雨后河岸'||label==='雨天',hour={'清晨':6.7,'午后':14,'日落':17.6,'雨天':14.2,'雨后河岸':16.1}[label]
  if(isRain&&current==='水上巡游')open('雨后河岸')
  env.update({hour,weather:isRain?'小雨':'晴天',season:'秋季'})
 }
 function climateButtons(river){
  for(const label of ['清晨','午后','日落',river?'雨后河岸':'雨天'])action(label,()=>{if(river&&label==='雨后河岸')open(label);preset(label)})
  action('环境音',()=>{climate.sound.unlock();env.update({audio:!env.getState().audio,bgm:0,ambience:.52});status(env.getState().audio?'环境音已开启':'环境音已关闭')})
 }
 function floorMenu(){
  for(const name of levels)action(name,()=>open(name)).classList.toggle('active',name===current)
  action('建筑剖面',()=>open('纵剖面'));action('返回校园道路',goRoad)
 }
 function indoors(name){return [...levels,'窗边桌椅','通景书架','篮架细部','阅读席','窗边休息'].includes(name)}
 function isRiver(name){return ['赛艇码头','赛艇器材','水上巡游','雨后河岸','朱雀河'].includes(name)}
 async function open(name,selectedSeat=null){
  const token=++state.revision
  const river=isRiver(name)
  if(river?!riverPending:!coreTask)status(river?'正在载入码头与赛艇…':'正在载入楼层与家具…')
  const library=['二层图书馆','通景书架','阅读席','二层平切','纵剖面','去顶','完整建筑'].includes(name)
  const finish=beginTransition(river?'river':library?'library':'floors',name,
   river?'换一个角度，认识校园。':library?'正在开启一段阅读时光。':'正在展开厥文楼的三层空间。')
  try{
   if(river)await ensureRiver()
   else{
    const floors=levels[0]===name||['窗边休息','窗边桌椅','首层平切'].includes(name)?[0]
      :['二层图书馆','阅读席','通景书架','二层平切'].includes(name)?[1]
      :[levels[2],'篮架细部','三层平切'].includes(name)?[]:[0,1]
    await ensure(floors)
    if(library)await ensureLibrary()
   }
  }catch(error){
   if(token===state.revision){
    panel('资源载入中断',name);el('p','请检查网络连接后重试。',$('copy'))
    action('重新载入',()=>open(name,selectedSeat));action('返回上一画面',hidePanel);action('轻量导览',()=>location.assign('lite.html'));status('载入中断')
   }
   return
  }finally{finish()}
  if(token!==state.revision)return
  dissolve();setMode('feature');current=name;state.room=name
  if(indoors(name)){
   const idx=name==='窗边休息'||name==='窗边桌椅'?0:name==='阅读席'||name==='通景书架'?1:name==='篮架细部'?2:levels.indexOf(name)
   state.selected=ctx.get('ZHC-004')
   const sitting=name==='阅读席'||name==='窗边休息'
   const view=sitting?(selectedSeat||seats[idx][1]):views[name]
   look(view,sitting?62:61);panel('厥文楼　/　'+['一层','二层','三层'][idx],name)
   el('p',sitting?'拖动画面环顾。':[
    '窗边是圆桌，厅内的长方桌配木背钢管椅。点击椅子可以就座环顾。',
    '书架外侧设有灰色静音舱，阅读长桌上方是银灰色供电架。点击座椅可就座。',
    '抬头可见木色格栅和悬吊篮架，沿边线可以步行到篮下。'
   ][idx],$('copy'))
   if(!sitting)action('在此步行',()=>enterWalk(views[levels[idx]],levels[idx]))
   if(idx<2){action(idx===1?'窗边阅读席':'窗边休息',()=>open(idx===1?'阅读席':'窗边休息'));action(idx===1?'书架近景':'窗边桌椅',()=>open(idx===1?'通景书架':'窗边桌椅'));if(idx===1)climateButtons(false)}
   else action('篮架细部',()=>open('篮架细部'))
   floorMenu();el('p','现行楼层用途经委托方确认。家具款式参考实景，数量及位置为估算。',$('copy'),'source')
  }else if(isRiver(name)){
   state.selected=null
   if(name==='水上巡游'&&/雨|雪/.test(env.getState().weather)){return open('雨后河岸')}
   if(name==='雨后河岸'&&!/雨/.test(env.getState().weather))env.update({hour:16.1,weather:'小雨'})
   panel('Rowing on the Zhuque River',name==='赛艇码头'?'泛舟朱雀':name)
   el('p',name==='水上巡游'?'沿朱雀河缓行，前方是桥，右侧是校园。':name==='赛艇器材'?'白色长艇设八个滑座，单桨桨架沿两舷交错布置。船桨平放在岸侧支架上。':'从浮动平台看向八座赛艇和沿岸校园。码头位置与设备尺寸为展示推定。',$('copy'))
   if(name==='水上巡游'){elapsed=0;cruise(0);const b=action('暂停巡游',()=>{paused=!paused;b.textContent=paused?'继续巡游':'暂停巡游'});const aft=action('回望艇尾',()=>{astern=!astern;aft.textContent=astern?'转向艇首':'回望艇尾'})}
   else look(views[name],name==='赛艇器材'?48:55)
   for(const [n,label] of [['赛艇码头','靠岸观察'],['赛艇器材','查看赛艇'],['水上巡游','开始水上巡游']])if(n!==name)action(label,()=>{if(n==='水上巡游'&&/雨|雪/.test(env.getState().weather))preset('午后');open(n)})
   climateButtons(true);action('返回校园道路',goRoad);el('p','虚拟水面参观。实际参观和运动按学校安排。',$('copy'),'source')
  }else{
   state.selected=ctx.get('ZHC-004');look(views[name]||views['去顶'],47);orbit.enabled=true
   if(name==='纵剖面'){
    const point=new T.Vector3(origin[0]-s*20,0,-origin[1]-c*20)
    plane.setFromNormalAndCoplanarPoint(new T.Vector3(-s,0,-c),point);campus.juewenRoof.copy(plane)
   }else if(['首层平切','二层平切','三层平切'].includes(name)){
    const i=['首层平切','二层平切','三层平切'].indexOf(name)
    const bottom=[.075,3.95,8.4][i],top=[3.85,8.2,15.8][i]
    plane.normal.set(0,-1,0);plane.constant=top;campus.juewenRoof.copy(plane)
    campus.juewenBottom.normal.set(0,1,0);campus.juewenBottom.constant=-bottom
   }else if(name==='去顶'){campus.juewenRoof.normal.set(0,-1,0);campus.juewenRoof.constant=16.6}
   panel('厥文楼　/　建筑剖读',name)
   for(const n of ['完整建筑','去顶','纵剖面','首层平切','二层平切','三层平切'])action(n,()=>open(n)).classList.toggle('active',n===name)
   floorMenu()
  }
  renderer.shadowMap.needsUpdate=true;status(name)
 }
 function cruise(dt){
  elapsed=Math.min(68,elapsed+dt)
  const t=elapsed/68,dist=96*(t-Math.sin(t*2*Math.PI)/(2*Math.PI)),lateral=5.5*(1-Math.exp(-dist/18))
  const a=data.phi,dx=-Math.cos(a)*dist-Math.sin(a)*lateral,dz=Math.sin(a)*dist-Math.cos(a)*lateral
  boat.position.set(dx,.009*Math.sin(elapsed*1.4)*(Math.sin(Math.PI*t)),dz)
  const bow=center.clone().add(boat.position)
  turn=T.MathUtils.damp(turn,astern?1:0,1.1,dt)
  const eye=bow.clone().add(new T.Vector3(-5+10*turn,1.22,.08))
  const yaw=(2.64-.29*Math.sin(Math.PI*t))*(1-turn)+.12*turn
  const aim=eye.clone().add(new T.Vector3(20*Math.cos(yaw),1.65-3.4*turn,20*Math.sin(yaw)))
  setPose(eye,aim,55);climate.uniforms.eWake.value.set(bow.x,bow.z,Math.sin(pi*t)**2)
  if(t===1)open('赛艇码头')
 }
 const pi=Math.PI
 let nextIndoorAttempt=0,nextRiverAttempt=0
 function frame(dt,sealed){
  for(const mesh of sharedShell)mesh.visible=!campus.districts.has('plaza')
  // The gate overlooks Juewen. Distance to the rotated footprint keeps its high
  // detail off the arrival screen and warms it before walking through a doorway.
  const p=camera.position,now=performance.now()
  if(isRiver(current)||p.distanceToSquared(center)<70**2)lastRiver=now
  else if(releaseRiver&&now-lastRiver>45000)releaseRiver()
  if(finishTask&&Math.hypot(p.x-67,p.z-90,p.y-6)<88)lastLibrary=now
  else if(releaseFinish&&now-lastLibrary>45000)releaseFinish()
  if(coreTask){
   if((current&&!isRiver(current))||Math.hypot(p.x-67,p.z-90,p.y-7)<100)lastIndoor=now
   else if(releaseCore&&now-lastIndoor>45000&&[...floorRecords.values()].every(r=>r.release)){
    for(const r of floorRecords.values())r.release()
    releaseCore();renderer.shadowMap.needsUpdate=true
   }
  }
  const nearFloor=p.y<4?0:p.y<8.65?1:2
  if(p.y<24&&(!coreTask||(nearFloor<2&&!floorRecords.has(nearFloor)||nearFloor===1&&!finishTask))&&now>=nextIndoorAttempt){
   const dx=p.x-origin[0],dy=-p.z-origin[1],u=c*dx+s*dy,v=-s*dx+c*dy
   if(Math.hypot(Math.max(0,-u,u-74),Math.max(0,2-v,v-40))<9){
    Promise.all([ensure(nearFloor===2?[]:[nearFloor]),nearFloor===1?ensureLibrary():null]).catch(()=>{nextIndoorAttempt=performance.now()+15000})
   }
  }
  if(!riverPending&&now>=nextRiverAttempt&&p.distanceToSquared(center)<38**2){
   ensureRiver().catch(()=>{nextRiverAttempt=performance.now()+15000})
  }
  for(const {mesh,far,center} of shelfTiers){const near=camera.position.distanceToSquared(center)<(mesh.visible?62:51)**2;mesh.visible=near;far.visible=!near}
  {const far=camera.position.distanceToSquared(localDir.set(67,7,90));furniture.visible=!sealed&&far<(furniture.visible?215:200)**2}
  if(current==='水上巡游'){
   if(/雨|雪/.test(env.getState().weather)){open('雨后河岸');return}
   if(!paused)cruise(dt)
  }
 }
 function pickSeat(x,y){
  if(!furniture?.visible||!(indoors(current)||state.mode==='walk'))return false
  pick.setFromCamera(new T.Vector2(x*2/innerWidth-1,1-y*2/innerHeight),camera)
  const hit=pick.intersectObjects(chairMeshes)[0];if(!hit||hit.distance>8)return false
  const hits=pick.intersectObjects([base,...campus.districts.values(),furniture],true).filter(h=>h.object.visible)
  if(hits.some(h=>h.distance<hit.distance-.05&&!h.object.material.transparent))return false
  const ys=hit.point.y>4?1:0,pt=seats[ys].reduce((a,b)=>Math.hypot(b[0][0]-hit.point.x,b[0][2]-hit.point.z)<Math.hypot(a[0][0]-hit.point.x,a[0][2]-hit.point.z)?b:a)
  open(ys?'阅读席':'窗边休息',pt);return true
 }
 function pan(dx,dy){
  if(!indoors(current))return
  camera.rotation.reorder('YXZ');camera.rotation.y-=dx*.003;camera.rotation.x=T.MathUtils.clamp(camera.rotation.x-dy*.003,-1.15,1.15)
 }
 function pickPier(x,y){
  pick.setFromCamera(new T.Vector2(x*2/innerWidth-1,1-y*2/innerHeight),camera)
  const hit=pick.intersectObjects([pier,boat],true)[0];if(!hit)return false
  if(pick.intersectObjects([...campus.districts.values()],true).some(h=>h.distance<hit.distance-.03&&!h.object.material.transparent))return false
  open('赛艇码头');return true
 }
 return {reflect,open,ensure,ensureLibrary,ensureRiver,leave,frame,pan,pickSeat,pickPier,levels,views,base,pier,boat,seats,get current(){return current}}
}
