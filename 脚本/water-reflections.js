import * as T from 'three'

// A local, time-sliced reflection probe projected onto the existing river geometry.
export function riverReflection(campus,waterMeshes){
 const {renderer,scene,camera,climate}=campus,u=climate.uniforms
 let targetAllocated=false
 const target=new T.WebGLRenderTarget(640,360,{type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
 const reflected=new T.PerspectiveCamera(),direction=new T.Vector3(),up=new T.Vector3(),normal=new T.Vector3(0,1,0)
 const waterHeight=-.96,lastEye=new T.Vector3(1e4,0,0),lastLook=new T.Quaternion();let next=0
 u.riverImage.value=target.texture
 return (dt)=>{
  if(targetAllocated && campus.level==='low'){target.dispose();targetAllocated=false}
  const p=camera.position
  const near=p.y<24&&p.y>waterHeight&&Math.abs(p.z-(-145.4+.089*p.x))<46
  if(!near||campus.level==='low'){u.riverMix.value=0;next=0;return}
  next-=dt
  if(next>0)return
  const width={low:448,mid:640,high:896}[campus.level],height=Math.max(1,Math.min(896,Math.round(width/camera.aspect)));if(target.width!==width||target.height!==height)target.setSize(width,height)
  const steady=lastEye.distanceToSquared(p)<.035**2&&lastLook.angleTo(camera.quaternion)<.008
  next=steady?.28:campus.level==='low'?.15:campus.level==='high'?.065:.10
  lastEye.copy(p);lastLook.copy(camera.quaternion)
  camera.updateMatrixWorld()
  reflected.position.copy(p);reflected.position.y=2*waterHeight-p.y
  reflected.up.copy(up.set(0,1,0).applyQuaternion(camera.quaternion).reflect(normal))
  reflected.lookAt(direction.set(0,0,-1).applyQuaternion(camera.quaternion).reflect(normal).add(reflected.position))
  reflected.near=camera.near;reflected.far=camera.far;reflected.fov=T.MathUtils.radToDeg(2*Math.atan(1.21*Math.tan(T.MathUtils.degToRad(camera.fov/2))));reflected.aspect=camera.aspect
  reflected._reversedDepth=camera.reversedDepth;reflected.updateProjectionMatrix();reflected.updateMatrixWorld()
  const previous=renderer.getRenderTarget(),show=waterMeshes.map(o=>o.visible)
  waterMeshes.forEach(o=>o.visible=false)
  const dirty=renderer.shadowMap.needsUpdate;renderer.shadowMap.needsUpdate=false
  try{
   targetAllocated=true;renderer.setRenderTarget(target);renderer.render(scene,reflected)
   u.riverProjection.value.multiplyMatrices(reflected.projectionMatrix,reflected.matrixWorldInverse)
   u.riverMix.value=1
  }finally{renderer.shadowMap.needsUpdate=dirty;
   waterMeshes.forEach((o,i)=>o.visible=show[i]);renderer.setRenderTarget(previous)
  }
 }
}
