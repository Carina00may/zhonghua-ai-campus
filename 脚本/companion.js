import * as T from 'three'
import {GLTFLoader} from './campus-loader.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

export async function loadCompanion(campus,space){
 const {scene,animations}=await new GLTFLoader().loadAsync('ZHI-01.glb')
 const head=scene.getObjectByName('OpticalHead'),lights=[]
 // Keep moving joints separate. Batch each rigid assembly by finish.
 for(const root of [scene,head]){
  if(!root)continue
  scene.updateMatrixWorld(true)
  const groups=new Map(),inverse=root.matrixWorld.clone().invert()
  for(const part of [...root.children]){
   if(!part.isMesh||part===head)continue
   if(part.name.startsWith('Indicator')){lights.push(part);continue}
   if(!groups.has(part.material))groups.set(part.material,[])
   groups.get(part.material).push(part)
  }
  for(const [material,parts] of groups){
   if(parts.length<2)continue
   const geometries=parts.map(p=>p.geometry.clone().applyMatrix4(inverse.clone().multiply(p.matrixWorld)))
   for(const g of geometries)g.deleteAttribute('uv') // All robot finishes use scalar PBR parameters.
   const merged=mergeGeometries(geometries)
   if(merged){for(const p of parts)root.remove(p);root.add(new T.Mesh(merged,material))}
   for(const g of geometries)g.dispose()
  }
 }
 scene.position.set(74.8,.083,154.7);scene.rotation.y=.40
 scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}})
 campus.scene.add(scene);scene.updateMatrixWorld(true)
 const blocked=space.furniture
 space.furniture=(x,z,h)=>blocked?.(x,z,h)||(h<.84&&h+1.72>.083&&Math.hypot(x-74.8,z-154.7)<.55)
 const mixer=new T.AnimationMixer(scene)
 if(animations.length)mixer.clipAction(animations[0]).play()
 const states={wake:[.35,.28],idle:[.54,.35],observe:[.85,.40],thinking:[.42,.43],speaking:[.77,.61],recognized:[.62,.67],farewell:[.34,.34]}
 let time=0,brightness=.35,speed=.54
 return (dt,state)=>{
  scene.visible=campus.camera.position.distanceToSquared(scene.position)<90**2
  if(!scene.visible)return
  const [rate,intensity]=states[state]||states.idle
  speed=T.MathUtils.damp(speed,rate,3,dt);brightness=T.MathUtils.damp(brightness,intensity,3,dt)
  time+=dt;mixer.update(dt*speed)
  const blink=1-.76*Math.exp(-((time%6.5-5.8)**2)/.005)
  for(const o of lights){o.scale.y=blink;o.material.emissiveIntensity=brightness+.09*Math.sin(time*(state==='speaking'?3:1.3))}
 }
}
