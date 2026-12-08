import { GLTFLoader as ThreeGLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'

export const compactDevice = matchMedia('(pointer:coarse)').matches || navigator.deviceMemory <= 4 || navigator.hardwareConcurrency <= 4
const jobs = []
let active = 0, interrupted = false
function drain(){
 while (!document.hidden && !interrupted && active < (compactDevice || navigator.connection?.saveData ? 1 : 2) && jobs.length){
  const {run}=jobs.shift()
  active++
  run().finally(()=>{active--;drain()})
 }
}
export function pauseLoads(value){interrupted=value;drain()}
document.addEventListener('visibilitychange',drain)
export class GLTFLoader extends ThreeGLTFLoader {
 constructor(manager){super(manager);this.setMeshoptDecoder(MeshoptDecoder)}
 loadAsync(url,progress,priority=1){
  return new Promise((resolve,reject)=>{
   const run=async()=>{try{resolve(await super.loadAsync(url,progress))}catch(error){reject(error)}}
   jobs.push({run,priority});jobs.sort((a,b)=>b.priority-a.priority)
   drain()
  })
 }
}

// Region GLBs own their decoded objects. Linked instances within a package
// share buffers and materials. Unload only the last owner of each GPU resource.
export function ownedRegion(root){
 const resources=new Set()
 root.traverse(o=>{
  if(!o.isMesh)return
  if(o.isInstancedMesh)resources.add(o)
  resources.add(o.geometry)
  for(const m of [].concat(o.material)){
   resources.add(m)
   for(const value of Object.values(m))if(value?.isTexture && !value.isRenderTargetTexture)resources.add(value)
  }
 })
 for(const r of resources)owners.set(r,(owners.get(r)||0)+1)
 return ()=>{
  for(const r of resources){
   const count=owners.get(r)-1
   if(count)owners.set(r,count)
   else{owners.delete(r);r.dispose()}
  }
  resources.clear()
 }
}
const owners=new WeakMap()
