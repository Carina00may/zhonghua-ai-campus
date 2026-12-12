import * as T from 'three'
import {createTurf} from './turf.js'
import {GLTFLoader,compactDevice,ownedRegion} from './campus-loader.js'
import {environmentSystem} from './environment.js'
import {createRooms} from './rooms.js'
import {Sky} from 'three/addons/objects/Sky.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export const json=async name=>{const r=await fetch(name);if(!r.ok)throw Error(name+' '+r.status);return r.json()}
export function applyFinish(m,finishes){
 const finish=finishes[m.name];if(!finish)return
 m.color.multiply(new T.Color(...finish.slice(0,3)));m.roughness=finish[3]
}
export function createRenderer(){
 const surface=document.createElement('canvas')
 const options={antialias:!compactDevice,alpha:false,depth:true,powerPreference:'default'}
 const ctx=surface.getContext('webgl2',options)
 if(!ctx)throw Error('WebGL2')
 const reverse=!!ctx.getExtension('EXT_clip_control')
 return new T.WebGLRenderer({...options,canvas:surface,context:ctx,reversedDepthBuffer:reverse,logarithmicDepthBuffer:!reverse})
}
export async function createCampus(renderer,overview,onRegion,validBuildingIds){
 const reverse=renderer.capabilities.reversedDepthBuffer
 renderer.localClippingEnabled=true
 renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.AgXToneMapping;renderer.toneMappingExposure=1.12
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(43,1,.22,1500),sky=new Sky()
 sky.scale.setScalar(1400);sky.material.depthWrite=false;sky.material.depthTest=false;sky.renderOrder=-10000
 const u=sky.material.uniforms;u.turbidity.value=3.6;u.rayleigh.value=1.3;u.mieCoefficient.value=.004;u.mieDirectionalG.value=.8;u.sunPosition.value.set(-.65,.78,.55)
 const pm=new T.PMREMGenerator(renderer),skyScene=new T.Scene();skyScene.add(sky)
 let env=pm.fromScene(skyScene,.01,.1,2200,{size:compactDevice?64:128});scene.environment=env.texture;scene.add(sky)
 function restoreSky(){
  skyScene.add(sky);env.dispose()
  env=pm.fromScene(skyScene,.01,.1,2200,{size:64});scene.environment=env.texture;scene.add(sky)
 }
 scene.environmentIntensity=.24;scene.fog=new T.FogExp2(0xd7e0e6,.00046);scene.background=new T.Color(0xd9e1e1)
 const hemi=new T.HemisphereLight(0xf2f6ff,0xa39a81,.77),sun=new T.DirectionalLight(0xffebcd,2.2)
 sun.position.set(-180,330,120);sun.castShadow=true;scene.add(hemi,sun,sun.target)
 sun.shadow.camera._reversedDepth=reverse;Object.assign(sun.shadow.camera,{left:-246,right:246,top:218,bottom:-218,near:25,far:700});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.022;sun.shadow.bias=reverse?.00012:-.00012
 const loader=new GLTFLoader(),districts=new Map(),sections=[],loads=[],materials=new WeakSet()
 const juewenPlane=new T.Plane(new T.Vector3(0,1,0),2000),juewenRoof=juewenPlane.clone(),juewenBottom=juewenPlane.clone()
 const [rig,rooms7,finishes]=await Promise.all([json('机位与室内照明.json'),createRooms(scene,loader),json('surface-finish.json')])
 const stageLights=[],restPlane=new T.Plane(new T.Vector3(0,1,0),2000)
 // Keep light slots resident. Hiding a district must never recompile every campus shader.
 for(const fixture of rig.lights.filter(l=>['门厅漫射 · 模拟.001','顶棚漫射 · 模拟','座区反射补光 · 虚拟','台口展示光 · 虚拟.001'].includes(l.name))){
  const stage=fixture.name.startsWith('台口')
  const lamp=new T.PointLight(stage?0xffcf93:0xffeed7,stage?46:Math.max(120,fixture.power)*.81,stage?19:30,2)
  lamp.position.fromArray(fixture.pos);scene.add(lamp);if(stage)stageLights.push(lamp)
 }
 let level=compactDevice?'low':'mid',theatrePromise
 function size(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
 function quality(value){
  level=value;const d=Math.min(2,devicePixelRatio)
  const ratio=(value==='high'?Math.min(1.6,d):value==='mid'?Math.min(1.25,d):Math.min(.92,d))
  renderer.setPixelRatio(Math.min(ratio,Math.sqrt(({high:3500000,mid:1900000,low:850000})[value]/Math.max(1,innerWidth*innerHeight))))
  const s=value==='high'?2048:value==='mid'?1024:512
  if(s!==sun.shadow.mapSize.x){sun.shadow.mapSize.set(s,s);sun.shadow.map?.dispose();sun.shadow.map=null}
  renderer.shadowMap.needsUpdate=true;size()
 }
 addEventListener('resize',()=>quality(level));quality(level)
 const climate=await environmentSystem({scene,camera,renderer,sky,sun,hemi,rooms7})
 rooms7.setEnvironmentShader(climate.bind)
 const skyState=climate.st,environmentControl=climate.api
 const environment=name=>environmentControl.update({light:name})
 function tag(o,k){
  for(let node=o;node;node=node.parent){
   if(node.userData.buildingId && validBuildingIds.has(node.userData.buildingId))return node.userData.buildingId
  }
  if(k==='theatre')return 'ZHC-008'
  if(k==='field')return 'ZHC-009'
  let id;for(let node=o;node&&!id;node=node.parent)id=node.name.match(/^ZHC-[0-9A-Z]+/)?.[0]
  if(id)return id
  if(k==='plaza'&&!/草缘|广场扇形|低位灯/.test(o.name))return 'ZHC-008'
  if(/女生公寓/.test(o.name))return 'ZHC-007'
  if(/男生公寓/.test(o.name))return 'ZHC-006'
  if(/元培楼/.test(o.name))return 'ZHC-001'
 }
 function prepare(root,k){
  const old=[]
  root.traverse(o=>{if(o.isMesh&&/窗后遮挡|窗后浅层墙段/.test(o.name))old.push(o)})
  for(const o of old)o.removeFromParent()
  root.updateMatrixWorld(true);const batches=new Map(),theatreMats=new Map()
  root.traverse(o=>{
   if(!o.isMesh)return
   const id=tag(o,k);o.userData.building=id
   let m=o.material
   if(id==='ZHC-004'){
    const roof=/上屋面|薄檐挑板|屋面可见横梁/.test(o.name),key=m.uuid+'J'+roof
    if(!theatreMats.has(key)){const clone=m.clone();clone.clippingPlanes=[roof?juewenRoof:juewenPlane,juewenBottom];clone.clipShadows=true;theatreMats.set(key,clone)}
    m=o.material=theatreMats.get(key)
   }
   if(id==='ZHC-008'){
    const part=/屋面|屋盖|盖板|反声顶|顶棚|顶灯|圆形漫射灯面/.test(o.name)?'roof':'body',key=m.uuid+part
    if(!theatreMats.has(key)){const clone=m.clone();clone.clippingPlanes=[restPlane];clone.clipShadows=true;theatreMats.set(key,clone);sections.push({material:clone,part})}
    m=o.material=theatreMats.get(key)
   }
   o.receiveShadow=true;o.castShadow=!m.transparent
   if((k==='site'&&!/桥面|桥头坡接|支承|栏|柱|遮阳|棚|灯|牌|墙|凳|弯管|出水口|消火栓/.test(o.name))||(k==='field'&&/草皮|跑道基面|标线|中圈/.test(o.name)))o.castShadow=false
   if(!materials.has(m)){
    materials.add(m)
    applyFinish(m,finishes)
    for(const tex of [m.map,m.normalMap,m.roughnessMap,m.metalnessMap])if(tex){tex.anisotropy=Math.min(tex===m.map?8:4,renderer.capabilities.getMaxAnisotropy());tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter}
    if(m.normalMap)m.normalScale.multiplyScalar(.67)
    if(/玻璃/.test(m.name)){if(m.transmission)m.transmission=0;const tinted=/淡青/.test(m.name);m.roughness=tinted?.16:.10;m.metalness=.035;m.color.setRGB(tinted?.25:.46,tinted?.38:.54,tinted?.36:.51);m.envMapIntensity=tinted?1.0:.87;m.transparent=true;m.opacity=tinted?.31:.235;m.depthWrite=false;m.side=T.FrontSide;rooms7.shade(m,true)}
    if(k==='theatre'&&/座椅软包/.test(m.name)){m.roughness=.94;m.metalness=0;m.envMapIntensity=.35}
    if(k.startsWith('interior-')||/公共空间地坪|室内暖白|木面|哑光灰|软包|吸声|思危厅|餐厅抛光/.test(m.name))rooms7.shade(m)
    // Both water surfaces have a static, shallow bed. Avoid rendering the campus a second time for refraction.
    if(/朱雀河|池水/.test(m.name))m.transmission=0
    if(/朱雀河/.test(m.name)){m.roughness=.22;m.metalness=.28;m.envMapIntensity=.84}
    if(/池水/.test(m.name)){m.transparent=true;m.opacity=.27;m.depthWrite=false;m.side=T.FrontSide}
   }
   climate.bind(o,k)
   if(m.transparent)o.renderOrder=/玻璃/.test(m.name)?3:2
   if(!id||o.isInstancedMesh||m.transparent||!o.castShadow)return
   const key=id+'|'+m.uuid+'|'+Object.keys(o.geometry.attributes).sort().join(',')
   if(!batches.has(key))batches.set(key,[]);batches.get(key).push(o)
  })
  const removeCollision=onRegion(root,k)
  for(const objects of batches.values()){
   if(objects.length<2)continue
   const first=objects[0],geos=objects.map(o=>o.geometry.clone().applyMatrix4(o.matrixWorld)),geom=mergeGeometries(geos)
   if(geom){const mesh=new T.Mesh(geom,first.material);mesh.name=first.name;mesh.userData.building=first.userData.building;mesh.castShadow=true;mesh.receiveShadow=true;objects.forEach(o=>o.removeFromParent());root.add(mesh)}
   geos.forEach(g=>g.dispose())
  }
  districts.set(k,root);scene.add(root);renderer.shadowMap.needsUpdate=true
  const ownedSections=new Set([...theatreMats.values()])
  return ()=>{removeCollision?.();for(let i=sections.length-1;i>=0;i--)if(ownedSections.has(sections[i].material))sections.splice(i,1)}
 }
 let theatreRelease=null,lastTheatre=0
 async function loadTheatre(){
  lastTheatre=performance.now()
  if(!theatrePromise)theatrePromise=Promise.all([loader.loadAsync('theatre.glb'),loader.loadAsync('剧场灯面.glb'),loader.loadAsync('stage-finish.glb')]).then(([g,fixtures,stage])=>{
   g.scene.add(fixtures.scene,stage.scene)
   const clear=prepare(g.scene,'theatre'),release=ownedRegion(g.scene)
   theatreRelease=()=>{clear();g.scene.removeFromParent();districts.delete('theatre');release();theatrePromise=null;theatreRelease=null}
   return g.scene
  }).catch(e=>{theatrePromise=null;throw e})
  return theatrePromise
 }
 const proxyGroups=new Map(), entries=new Map()
 const proxyMaterial=new T.MeshStandardMaterial({vertexColors:true,roughness:.87,side:T.DoubleSide})
 const regionalKeys=['west','teaching','yanpei-shell','plaza','planting']
 const overviewMesh=(await overview).scene
 overviewMesh.traverse(o=>{
  const k=o.userData.district
  if(!o.isMesh||!regionalKeys.includes(k))return
  if(!proxyGroups.has(k))proxyGroups.set(k,new T.Group())
  const mesh=new T.Mesh(o.geometry,proxyMaterial)
  mesh.userData={...o.userData};mesh.geometry.computeVertexNormals()
  mesh.receiveShadow=true;mesh.castShadow=k!=='planting'
  proxyGroups.get(k).add(mesh)
 })
 for(const [k,g] of proxyGroups){districts.set(k,g);scene.add(g)}
 const files={fixings:'近景安装件',details12:'细部12'}
 const bounds={
  west:[-303,-131,-39,138],teaching:[15,-108,82,-2],'yanpei-shell':[-49,0,51,100],plaza:[-55,88,65,211],
  planting:[-298,-124,231,196],avenue:[46,113,145,210],'interior-ZHC-001':[18, -106, 78, -4],'interior-ZHC-002':[-116, -40, -49, 4],'interior-ZHC-003':[-118, 55, -38, 133],'interior-ZHC-005':[-47, 2, 50, 98],'interior-ZHC-006':[-213, -62, -132, 19],'interior-ZHC-007':[-148, -15, -89, 69],'interior-ZHC-P15':[-240, -125, -178, -26],
  details12:[-118,-105,103,185],joints:[-121,50,-37,136],fixings:[-121,-103,95,194]
 }
 function distance(k,p){
  const [x,z,X,Z]=bounds[k]
  return Math.hypot(Math.max(0,x-p.x,p.x-X),Math.max(0,z-p.z,p.z-Z),Math.max(0,p.y-18))
 }
 const radius=k=>k==='planting'?95:k.startsWith('interior-')?23:regionalKeys.includes(k)?105:53
 function ensure(k,priority=1){
  const item=entries.get(k)
  if(item?.task)return item.task
  const record={last:performance.now()}
  entries.set(k,record)
  const resources=[loader.loadAsync((files[k]||k)+'.glb',undefined,priority)]
  if(k==='teaching')resources.push(loader.loadAsync('lawn-sign.glb',undefined,priority))
  if(k==='interior-ZHC-001'||k==='interior-ZHC-005')resources.push(loader.loadAsync(k+'-study.glb',undefined,priority))
  record.task=Promise.all(resources).then(([{scene:root},...extras])=>{
   for(const extra of extras)root.add(extra.scene)
   const proxy=proxyGroups.get(k)
   record.clear=prepare(root,k)
   record.release=ownedRegion(root)
   record.root=root
   if(proxy)scene.remove(proxy)
   return root
  }).catch(error=>{record.task=null;record.retry=performance.now()+20000;throw error})
  return record.task
 }
 function evict(k,item){
  const root=item.root
  if(!root)return
  item.clear?.()
  scene.remove(root);districts.delete(k)
  item.release()
  const proxy=proxyGroups.get(k)
  if(proxy){proxy.visible=true;scene.add(proxy);districts.set(k,proxy)}
  entries.delete(k);renderer.shadowMap.needsUpdate=true
 }
 function stream(p, sealed){
  const now=performance.now()
  if(Math.hypot(p.x-4,p.z-154,p.y-7)<115)lastTheatre=now
  else if(theatreRelease && now-lastTheatre>90000)theatreRelease()
  for(const k of Object.keys(bounds)){
   const d=distance(k,p),item=entries.get(k)
   if(!sealed && (d<radius(k) || (level==='high'&&regionalKeys.includes(k)))){
    if(item)item.last=now
    if(!item?.task && !(now<item?.retry))ensure(k,0).catch(()=>{})
   }else if(item?.root && d>radius(k)+45 && now-item.last>(compactDevice?22000:45000))evict(k,item)
  }
 }
 async function ensureRoom(id){
  const shell={'ZHC-001':'teaching','ZHC-005':'yanpei-shell','ZHC-002':'west','ZHC-003':'plaza','ZHC-008':'plaza'}[id]
  const regions=[shell,'interior-'+id,'details12'].filter(k=>bounds[k])
  await Promise.all(regions.map(k=>ensure(k)))
 }
 async function ensureWalk(p){
  await Promise.all(Object.keys(bounds).filter(k=>distance(k,p)<radius(k)).map(k=>ensure(k)))
 }
 const wallBars=[]
 for(const k of ['site','entrance','field','forecourt','perimeter']){
  const {scene:root}=await loader.loadAsync(k+'.glb')
  prepare(root,k)
  if(k==='perimeter')root.traverse(o=>{
   if(o.isInstancedMesh && (/近景竖栏/.test(o.name+' '+o.geometry.name+' '+o.parent?.name)||o.material.name.startsWith('15 绿缘叶片'))){
    o.computeBoundingSphere();wallBars.push(o)
   }
  })
 }
 function perimeterFrame(p){
  for(const o of wallBars)o.visible=o.boundingSphere.distanceToPoint(p)<(o.visible?140:125)
 }
 const turfFrame=await createTurf(scene,loader,climate.uniforms)
 return {finishes,turfFrame,restoreSky,stream,ensureWalk,ensureRoom,perimeterFrame,juewenPlane,juewenRoof,juewenBottom,stageLights,restPlane,climate,rooms7,sun,hemi,sky,scene,camera,renderer,rig,loads,districts,sections,quality,environment,environmentControl,skyState,loadTheatre,depthMode:reverse?'反向深度':'对数深度',clipNear:.22,get level(){return level}}
}
