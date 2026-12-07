import * as T from 'three'

// Plane constants in the campus coordinate system, taken from the exterior face of each glazing run.
const fronts=[
 {center:new T.Vector3(-69,8,65),normal:new T.Vector3(.73390,0,-.67926),offset:-95.8,reach:64},
 {center:new T.Vector3(22,8,-75),normal:new T.Vector3(-.9958,0,-.0911),offset:-15.1,reach:89}
]
export function facadeReflection(campus){
 const {renderer,scene,camera,climate}=campus,u=climate.uniforms
 let targetAllocated=false
 const target=new T.WebGLRenderTarget(640,360,{type:T.HalfFloatType,minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true})
 const mirror=new T.PerspectiveCamera(),look=new T.Vector3(),up=new T.Vector3(),oldPlane=new T.Plane()
 let remaining=0,last=null
 return dt=>{
  if(targetAllocated && campus.level==='low'){target.dispose();targetAllocated=false}
  camera.getWorldDirection(look)
  const front=campus.level==='low'?null:fronts.find(f=>camera.position.distanceTo(f.center)<f.reach&&f.normal.dot(camera.position)>f.offset+.6&&look.dot(f.normal)<-.14)
  if(!front){u.facadeMix.value=0;last=null;return}
  remaining-=dt
  if(last===front&&remaining>0)return
  remaining=campus.level==='high'?.085:.15;last=front
  const width=campus.level==='high'?768:512,height=Math.max(1,Math.min(896,Math.round(width/camera.aspect)))
  if(target.width!==width||target.height!==height)target.setSize(width,height)
  const {normal,offset}=front
  mirror.position.copy(camera.position).addScaledVector(normal,-2*(normal.dot(camera.position)-offset))
  mirror.up.copy(up.set(0,1,0).applyQuaternion(camera.quaternion).reflect(normal))
  mirror.lookAt(look.reflect(normal).add(mirror.position))
  mirror.near=camera.near;mirror.far=camera.far;mirror.fov=camera.fov;mirror.aspect=camera.aspect
  mirror._reversedDepth=camera.reversedDepth;mirror.updateProjectionMatrix();mirror.updateMatrixWorld()
  const oldTarget=renderer.getRenderTarget(),clip=renderer.clippingPlanes[0],dirty=renderer.shadowMap.needsUpdate
  oldPlane.copy(clip);clip.set(normal,-offset-.05)
  u.facadeMix.value=0;u.facadeMap.value=null;renderer.shadowMap.needsUpdate=false
  try{
   targetAllocated=true;renderer.setRenderTarget(target);renderer.render(scene,mirror)
   u.facadeMatrix.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
   u.facadePlane.value.set(normal.x,0,normal.z,-offset)
  }finally{
   renderer.setRenderTarget(oldTarget);clip.copy(oldPlane);renderer.shadowMap.needsUpdate=dirty;u.facadeMap.value=target.texture
  }
  u.facadeMix.value=1
 }
}
