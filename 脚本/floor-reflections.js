import * as T from 'three'

// Filtered projection for polished public floors. Sampling runs only inside the corresponding building.
export function floorReflection(campus){
 const {renderer,camera,scene,climate}=campus,u=climate.uniforms
 let targetAllocated=false
 const target=new T.WebGLRenderTarget(448,252,{type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
 const mirror=new T.PerspectiveCamera(),dir=new T.Vector3(),up=new T.Vector3(),normal=new T.Vector3(0,1,0)
 const clip=new T.Plane(normal.clone(),3000);renderer.clippingPlanes=[clip];u.floorImage.value=target.texture
 let left=0,previous=-1000
 return dt=>{
  if(targetAllocated && campus.level==='low'){target.dispose();targetAllocated=false}
  const {x,y,z}=camera.position;let floor=null
  if(x>-122&&x< -37&&z>54&&z<130&&y<3.45)floor=.205
  // Use the existing reflection target for the water when looking across the pool.
  const dx=x+43.89,dz=106.90-z
  const along=-.69044*dx+.72339*dz,across=-.72339*dx-.69044*dz
  if(along>-3&&along<28&&across>-2.7&&across<17&&y>.21&&y<7.0)floor=.085
  if(x>-108&&x< -46&&z>-31&&z<2&&y<3.45)floor=.18
  if(x>22&&x<106&&z>64&&z<111&&y>.4&&y<13)floor=y>9.05?8.66:y>4.78?4.38:.16
  if(x>-45&&x<45&&z>132&&z<196&&y<3.5)floor=.18
  if(floor===null||y<floor+.12||campus.level==='low'){u.floorAmount.value=0;left=0;return}
  left-=dt;if(left>0&&previous===floor)return
  left=campus.level==='high'?.082:.13;previous=floor
  const width=campus.level==='high'?640:448,height=Math.max(1,Math.min(896,Math.round(width/camera.aspect)))
  if(target.width!==width||target.height!==height)target.setSize(width,height)
  camera.updateMatrixWorld();mirror.position.copy(camera.position);mirror.position.y=2*floor-y
  mirror.up.copy(up.set(0,1,0).applyQuaternion(camera.quaternion).reflect(normal))
  mirror.lookAt(dir.set(0,0,-1).applyQuaternion(camera.quaternion).reflect(normal).add(mirror.position))
  mirror.near=camera.near;mirror.far=camera.far;mirror.fov=camera.fov;mirror.aspect=camera.aspect
  mirror._reversedDepth=camera.reversedDepth;mirror.updateProjectionMatrix();mirror.updateMatrixWorld()
  const last=renderer.getRenderTarget();clip.constant=-floor-.027;u.floorAmount.value=0;u.floorImage.value=null
  const dirty=renderer.shadowMap.needsUpdate;renderer.shadowMap.needsUpdate=false
  try{
   targetAllocated=true;renderer.setRenderTarget(target);renderer.render(scene,mirror)
   u.floorProjection.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
   u.floorHeight.value=floor
  }finally{renderer.shadowMap.needsUpdate=dirty;clip.constant=3000;renderer.setRenderTarget(last);u.floorImage.value=target.texture}
  u.floorAmount.value=1
 }
}
