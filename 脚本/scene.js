import * as T from 'three'
import {createTurf} from './turf.js'
import {GLTFLoader} from './campus-loader.js'
import {environmentSystem} from './environment.js'
import {createRooms} from './rooms.js'
import {Sky} from 'three/addons/objects/Sky.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export const json=async name=>{const r=await fetch(name);if(!r.ok)throw Error(name+' '+r.status);return r.json()}
export function applyFinish(m,finishes){
 const finish=finishes[m.name];if(!finish)return
 m.color.multiply(new T.Color(...finish.slice(0,3)));m.roughness=finish[3]
}
export async function createCampus(onLoad,onRegion=()=>{},validBuildingIds=new Set()){
 const surface=document.createElement('canvas'),ctx=surface.getContext('webgl2',{antialias:true,alpha:false,depth:true,powerPreference:'high-performance'})
 const reverse=!!ctx?.getExtension('EXT_clip_control')
 const renderer=new T.WebGLRenderer({canvas:surface,context:ctx,antialias:true,reversedDepthBuffer:reverse,logarithmicDepthBuffer:!reverse,powerPreference:'high-performance'})
 document.querySelector('main').prepend(renderer.domElement);renderer.localClippingEnabled=true
 renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.AgXToneMapping;renderer.toneMappingExposure=1.12
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(43,1,.22,1500),sky=new Sky()
 sky.scale.setScalar(1400);sky.material.depthWrite=false;sky.material.depthTest=false;sky.renderOrder=-10000
 const u=sky.material.uniforms;u.turbidity.value=3.6;u.rayleigh.value=1.3;u.mieCoefficient.value=.004;u.mieDirectionalG.value=.8;u.sunPosition.value.set(-.65,.78,.55)
 const pm=new T.PMREMGenerator(renderer),skyScene=new T.Scene();skyScene.add(sky)
 const env=pm.fromScene(skyScene,.01,.1,2200);scene.environment=env.texture;scene.add(sky)
 scene.environmentIntensity=.24;scene.fog=new T.FogExp2(0xd7e0e6,.00046);scene.background=new T.Color(0xd9e1e1)
 const hemi=new T.HemisphereLight(0xf2f6ff,0xa39a81,.77),sun=new T.DirectionalLight(0xffebcd,2.2)
 sun.position.set(-180,330,120);sun.castShadow=true;scene.add(hemi,sun,sun.target)
 sun.shadow.camera._reversedDepth=reverse;Object.assign(sun.shadow.camera,{left:-246,right:246,top:218,bottom:-218,near:25,far:700});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.022;sun.shadow.bias=reverse?.00012:-.00012
 const loader=new GLTFLoader(),districts=new Map(),sections=[],loads=[],materials=new Set()
 const juewenPlane=new T.Plane(new T.Vector3(0,1,0),2000),juewenRoof=juewenPlane.clone(),juewenBottom=juewenPlane.clone()
 const [rig,rooms7,finishes]=await Promise.all([json('机位与室内照明.json'),createRooms(scene,loader),json('surface-finish.json')])
 const stageLights=[],restPlane=new T.Plane(new T.Vector3(0,1,0),2000)
 // Keep light slots resident. Hiding a district must never recompile every campus shader.
 for(const fixture of rig.lights.filter(l=>['门厅漫射 · 模拟.001','顶棚漫射 · 模拟','座区反射补光 · 虚拟','台口展示光 · 虚拟.001'].includes(l.name))){
  const stage=fixture.name.startsWith('台口')
  const lamp=new T.PointLight(stage?0xffcf93:0xffeed7,stage?46:Math.max(120,fixture.power)*.81,stage?19:30,2)
  lamp.position.fromArray(fixture.pos);scene.add(lamp);if(stage)stageLights.push(lamp)
 }
 let level='mid',theatrePromise
 function size(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
 function quality(value){
  level=value;const d=Math.min(2,devicePixelRatio)
  renderer.setPixelRatio(value==='high'?Math.min(1.8,Math.max(1.45,d)):value==='mid'?Math.min(1.4,Math.max(1.03,d)):Math.min(.92,d))
  const s=value==='high'?4096:value==='mid'?2048:1024
  if(s!==sun.shadow.mapSize.x){sun.shadow.mapSize.set(s,s);sun.shadow.map?.dispose();sun.shadow.map=null}
  renderer.shadowMap.needsUpdate=true;size()
 }
 addEventListener('resize',size);quality(level)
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
    if(/玻璃/.test(m.name)){const tinted=/淡青/.test(m.name);m.roughness=tinted?.16:.10;m.metalness=.035;m.color.setRGB(tinted?.25:.46,tinted?.38:.54,tinted?.36:.51);m.envMapIntensity=tinted?1.0:.87;m.transparent=true;m.opacity=tinted?.31:.235;m.depthWrite=false;m.side=T.FrontSide;rooms7.shade(m,true)}
    if(k==='theatre'&&/座椅软包/.test(m.name)){m.roughness=.94;m.metalness=0;m.envMapIntensity=.35}
    if(k==='interiors'||/公共空间地坪|室内暖白|木面|哑光灰|软包|吸声|思危厅|餐厅抛光/.test(m.name))rooms7.shade(m)
    // Both water surfaces have a static, shallow bed. Avoid rendering the campus a second time for refraction.
    if(/朱雀河|T3 池水/.test(m.name))m.transmission=0
    if(/朱雀河/.test(m.name)){m.roughness=.22;m.metalness=.28;m.envMapIntensity=.84}
    if(/T3 池水/.test(m.name)){m.transparent=true;m.opacity=.56;m.depthWrite=false}
   }
   climate.bind(o,k)
   if(m.transparent)o.renderOrder=/玻璃/.test(m.name)?3:2
   if(!id||o.isInstancedMesh||m.transparent||!o.castShadow)return
   const key=id+'|'+m.uuid+'|'+Object.keys(o.geometry.attributes).sort().join(',')
   if(!batches.has(key))batches.set(key,[]);batches.get(key).push(o)
  })
  onRegion(root,k)
  for(const objects of batches.values()){
   if(objects.length<2)continue
   const first=objects[0],geos=objects.map(o=>o.geometry.clone().applyMatrix4(o.matrixWorld)),geom=mergeGeometries(geos)
   if(geom){const mesh=new T.Mesh(geom,first.material);mesh.name=first.name;mesh.userData.building=first.userData.building;mesh.castShadow=true;mesh.receiveShadow=true;objects.forEach(o=>o.removeFromParent());root.add(mesh)}
   geos.forEach(g=>g.dispose())
  }
  districts.set(k,root);scene.add(root);renderer.shadowMap.needsUpdate=true
 }
 async function loadTheatre(){
  if(!theatrePromise)theatrePromise=Promise.all([loader.loadAsync('theatre.glb'),loader.loadAsync('剧场灯面.glb')]).then(async ([g,fixtures])=>{
   g.scene.add(fixtures.scene)
   prepare(g.scene,'theatre')
   await renderer.compileAsync(g.scene,camera,scene)
   return g.scene
  }).catch(e=>{theatrePromise=null;throw e})
  return theatrePromise
 }
 // Keep at most three decoded districts in flight, and preserve the original
 // preparation order for collision geometry, materials and building picking.
 const measuredDistricts=new Set(['site','teaching','west','plaza','field','planting'])
 const groups=[
  [['entrance','entrance'],['site','site'],['teaching','teaching']],
  [['west','west'],['plaza','plaza'],['field','field']],
  [['planting','planting'],['近景安装件','fixings'],['细部12','details12']],
  [['joints','joints'],['avenue','avenue'],['forecourt','forecourt']]
 ]
 for(const group of groups){
  const started=performance.now()
  const models=await Promise.all(group.map(([file])=>loader.loadAsync(file+'.glb')))
  for(const [index,[,key]] of group.entries()){
   prepare(models[index].scene,key)
   if(measuredDistricts.has(key)){
    loads.push({group:key,milliseconds:performance.now()-started})
    onLoad(key,loads.length)
   }
  }
 }
 const [turfFrame,interior]=await Promise.all([createTurf(scene,loader,climate.uniforms),loader.loadAsync('室内结构.glb')])
 prepare(interior.scene,'interiors')
 onLoad('interiors',7)
 for(const [point,groups] of [[[-42,5,46],['plaza']],[[3,4,-48],['teaching']],[[-131,4,0],['west']],[[170,2,-115],['site']]]){
  const rt=new T.WebGLCubeRenderTarget(128,{type:T.HalfFloatType}),cam=new T.CubeCamera(.35,1400,rt);cam.position.set(...point);cam.update(renderer,scene)
  const probe=pm.fromCubemap(rt.texture);for(const k of groups)districts.get(k).traverse(o=>{if(o.isMesh&&/玻璃|朱雀河/.test(o.material.name)){o.material.envMap=probe.texture;o.material.needsUpdate=true}})
  rt.dispose()
 }
 onLoad('interiors',8);pm.dispose();return {finishes,turfFrame,juewenPlane,juewenRoof,juewenBottom,stageLights,restPlane,climate,rooms7,sun,hemi,sky,scene,camera,renderer,rig,loads,districts,sections,quality,environment,environmentControl,skyState,loadTheatre,depthMode:reverse?'反向深度':'对数深度',clipNear:.22,get level(){return level}}
}
