import * as T from 'three'
const get=async filename=>{const r=await fetch(filename);if(!r.ok)throw Error(filename+' '+r.status);return r.json()}
const bounds={
 'ZHC-001':[16,-107,81,-3],'ZHC-005':[-49,0,51,99],'ZHC-003':[-118,52,-37,134],'ZHC-002':[-123,-45,-42,8],'ZHC-008':[-47,106,53,200]
}
export async function createRooms(scene,loader){
 const data=await get('室内分区.json'), zones=new Map(), cached=new Map(),levels=[0,3,5,8,11,14,17],side=256
 // A world-aligned irradiance volume for indirect light. Each luminaire contributes a bounded falloff.
 // Height slices keep adjacent floors distinct. Sample in linear space in the surface shader.
 const lightData=new Uint8Array(side*side*levels.length)
 for(const {pos:[x,y,z],power,group} of data.lights){
  const cx=(x+256)/2,cz=(z+246)/2
  levels.forEach((h,k)=>{
   const fall=y-h;if(fall<-.65||fall>5.8)return
   for(let j=Math.max(0,Math.floor(cz)-5);j<Math.min(side,cz+5);j++)for(let i=Math.max(0,Math.floor(cx)-5);i<Math.min(side,cx+5);i++){
    const d=4*((i+.5-cx)**2+(j+.5-cz)**2)
    const amount=Math.exp(-d/(power>500?23:9.5))*(group===1?.38:group===2?.72:1)*Math.exp(-Math.abs(fall-2.0)*.12)
    const n=(k*side+j)*side+i;lightData[n]=Math.min(245,lightData[n]+Math.round(195*amount))
   }
  })
 }
 const volume=new T.Data3DTexture(lightData,side,side,levels.length);volume.format=T.RedFormat;volume.minFilter=volume.magFilter=T.LinearFilter;volume.unpackAlignment=1;volume.needsUpdate=true
 const darkness={value:0}
 let environmentShade=null
 const materials=new WeakSet()
 function shade(mat,glass=false){
  if(materials.has(mat)||!mat.isMeshStandardMaterial)return
  materials.add(mat)
  const prior=mat.onBeforeCompile.bind(mat),oldKey=mat.customProgramCacheKey()
  mat.onBeforeCompile=(s,r)=>{
   prior(s,r);s.uniforms.roomNight=darkness;s.uniforms.roomField={value:volume}
   s.vertexShader='varying vec3 campusP;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
    vec4 roomLocal=vec4(transformed,1.);
    #ifdef USE_INSTANCING
    roomLocal=instanceMatrix*roomLocal;
    #endif
    campusP=(modelMatrix*roomLocal).xyz;`)
   s.fragmentShader='varying vec3 campusP; uniform float roomNight; uniform highp sampler3D roomField;\n'+s.fragmentShader
   if(glass)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`float angle=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),4.2);
    #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
    vec3 dir=reflect(normalize(campusP-cameraPosition),inverseTransformDirection(normal,viewMatrix));
    vec3 reflection=textureCubeUV(envMap,dir,roughnessFactor).rgb*(.07+.91*(1.-roomNight));
    outgoingLight=mix(outgoingLight*.68,reflection,.44+.50*angle);
    #endif
    diffuseColor.a=clamp(${/门卫窗/.test(mat.name)?'.54':/淡青/.test(mat.name)?'.32':'.23'}+.60*angle+.025*(1.-roomNight),.13,.87);
    #include <opaque_fragment>`)
   else s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`float slice=campusP.y<3.?campusP.y/3.:campusP.y<5.?1.+(campusP.y-3.)*.5:2.+(campusP.y-5.)/3.;
    float indirect=texture(roomField,vec3((campusP.xz+vec2(256.,246.))/512.,(clamp(slice,0.,6.)+.5)/7.)).r;
    outgoingLight*=.96+.04*indirect;
    outgoingLight+=diffuseColor.rgb*vec3(1.,.80,.60)*indirect*(.26+1.62*roomNight);
    #include <opaque_fragment>`)
  }
  mat.customProgramCacheKey=()=>oldKey+(glass?'glassAngle11'+mat.name:'roomField7')
 }
 const textureCanvas=document.createElement('canvas');textureCanvas.width=textureCanvas.height=64
 const pen=textureCanvas.getContext('2d'),grad=pen.createRadialGradient(32,32,0,32,32,32)
 grad.addColorStop(0,'rgba(25,20,14,.32)');grad.addColorStop(.6,'rgba(25,20,14,.13)');grad.addColorStop(1,'rgba(25,20,14,0)')
 pen.fillStyle=grad;pen.fillRect(0,0,64,64)
 const aoMat=new T.MeshBasicMaterial({map:new T.CanvasTexture(textureCanvas),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}),plane=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2)
 const types=new Map(),tmp=new T.Object3D(),size={'餐桌':[1.55,.76],'教学双桌':[1.28,.52],'实训工作台':[1.8,.76],'阅览桌':[1.65,.77],'餐椅':[.425,.415],'教学椅':[.425,.415],'公共座椅':[1.45,.64],'前厅沙发':[1.78,.64]},obstacles=new Map()
 function library(file){
  if(!types.has(file))types.set(file,loader.loadAsync(file).catch(e=>{types.delete(file);throw e}))
  return types.get(file)
 }
 function instance(tile,prototype){
  const group=new T.Group(),rows=tile.userData.rows,root=prototype.scene.getObjectByName(rows[0][0]);root.updateWorldMatrix(true,true)
  root.traverse(o=>{if(!o.isMesh)return;shade(o.material)
   const mesh=new T.InstancedMesh(o.geometry,o.material,rows.length);mesh.userData.building=tile.userData.id;mesh.receiveShadow=true;mesh.castShadow=prototype===high;environmentShade?.(mesh,'interiors')
   rows.forEach(([,x,y,z,a],i)=>{tmp.position.set(x,y,z);tmp.scale.setScalar(1);tmp.rotation.y=a;tmp.updateMatrix();mesh.setMatrixAt(i,tmp.matrix.clone().multiply(o.matrixWorld))})
   mesh.computeBoundingSphere();group.add(mesh)
  });return group
 }
 async function build(id){
  const [lib,list]=await Promise.all([library('家具轮廓.glb'),get(id+'-furniture.json')]),tiles=new Map(),group=new T.Group()
  for(const row of list){
   const [kind,x,y,z,a]=row,k=[kind,Math.floor(x/14),Math.floor(z/14)].join('/')
   if(!tiles.has(k))tiles.set(k,[]);tiles.get(k).push(row)
   const cell=[Math.floor(x/4),Math.floor(z/4)].join('/')
   if(!obstacles.has(cell))obstacles.set(cell,[]);obstacles.get(cell).push({id,x,y,z,c:Math.cos(a),s:Math.sin(a),w:size[kind][0]/2,d:size[kind][1]/2})
  }
  for(const rows of tiles.values()){
   const tile=new T.Group();tile.userData={id,rows,center:new T.Vector3(),near:null,far:null}
   const ao=new T.InstancedMesh(plane,aoMat,rows.length);rows.forEach(([kind,x,y,z,a],i)=>{
    tile.userData.center.add(new T.Vector3(x,y,z))
    tmp.position.set(x,y+.008,z);tmp.rotation.y=a;tmp.scale.set(size[kind][0]*1.6,1,size[kind][1]*1.65);tmp.updateMatrix();ao.setMatrixAt(i,tmp.matrix)
   })
   tile.userData.center.divideScalar(rows.length);ao.renderOrder=1;ao.computeBoundingSphere()
   tile.userData.far=instance(tile,lib);tile.add(tile.userData.far,ao);group.add(tile)
  }
  scene.add(group);zones.set(id,group);return group
 }
 function ensure(key){if(!cached.has(key))cached.set(key,build(key).catch(e=>{cached.delete(key);throw e}));return cached.get(key)}
 const closedBays=new Map()
 for(const [id,rooms] of Object.entries(data.volumes))for(const [a,b,,d,z,h] of rooms){
  if(id==='ZHC-003'&&z<1)continue
  const u=[b[0]-a[0],a[1]-b[1]],v=[d[0]-a[0],a[1]-d[1]],x=a[0],y=-a[1]
  const bay={x,y,u,v,uu:u[0]**2+u[1]**2,vv:v[0]**2+v[1]**2,z,h}
  const xs=[x,x+u[0],x+v[0],x+u[0]+v[0]],ys=[y,y+u[1],y+v[1],y+u[1]+v[1]]
  for(let i=Math.floor(Math.min(...xs)/8);i<=Math.floor(Math.max(...xs)/8);i++)for(let j=Math.floor(Math.min(...ys)/8);j<=Math.floor(Math.max(...ys)/8);j++){
   const cell=i+'/'+j;if(!closedBays.has(cell))closedBays.set(cell,[]);closedBays.get(cell).push(bay)
  }
 }
 function blocked(x,z,h){
  for(const b of closedBays.get(Math.floor(x/8)+'/'+Math.floor(z/8))||[]){
   if(h<b.z-.15||h>b.h-.1)continue
   const dx=x-b.x,dz=z-b.y,u=dx*b.u[0]+dz*b.u[1],v=dx*b.v[0]+dz*b.v[1]
   if(u>0&&u<b.uu&&v>0&&v<b.vv)return true
  }
  for(let i=Math.floor((x-1.45)/4);i<=Math.floor((x+1.45)/4);i++)for(let j=Math.floor((z-1.45)/4);j<=Math.floor((z+1.45)/4);j++)
   for(const o of obstacles.get(i+'/'+j)||[]){if(Math.abs(h-o.y)>.5)continue
    const dx=x-o.x,dz=z-o.z
    if(Math.abs(o.c*dx-o.s*dz)<o.w+.22&&Math.abs(o.s*dx+o.c*dz)<o.d+.22)return true
   }
  return false
 }
 const lastNear=new Map(),retryAfter=new Map()
 let high,loading=false
 function discard(id,group){
  // Tiles borrow prototypes, the contact plane and their materials. Only
  // instance buffers and this district's obstacle entries belong to the tiles.
  group.traverse(o=>{if(o.isInstancedMesh)o.dispose()})
  scene.remove(group);zones.delete(id);cached.delete(id);lastNear.delete(id)
  for(const [cell,rows] of obstacles){
   const kept=rows.filter(row=>row.id!==id)
   if(kept.length)obstacles.set(cell,kept);else obstacles.delete(cell)
  }
 }
 function stream(camera,sealed){
  for(const [id,[x1,z1,x2,z2]] of Object.entries(bounds)){
   const p=camera.position,d=Math.hypot(Math.max(0,x1-p.x,p.x-x2),Math.max(0,z1-p.z,p.z-z2),Math.max(0,p.y-18))
   const now=performance.now()
   if(d<42&&(!sealed||id==='ZHC-008')){
    lastNear.set(id,now)
    if(!cached.has(id)&&now>=(retryAfter.get(id)||0))ensure(id).catch(()=>retryAfter.set(id,now+20000))
   }
   const group=zones.get(id);if(!group)continue
   if(!lastNear.has(id))lastNear.set(id,now)
   if(d>105&&now-lastNear.get(id)>45000){discard(id,group);continue}
   group.visible=(!sealed||id==='ZHC-008')&&d<(group.visible?166:150)
   if(!group.visible)continue
   for(const tile of group.children){
    const meta=tile.userData,range=p.distanceTo(meta.center)
    tile.visible=range<(tile.visible?157:142);if(!tile.visible)continue
    const detailed=range<(meta.near?.visible?29:24)
    if(detailed&&!high&&!loading){loading=true;library('公共家具.glb').then(lib=>{high=lib}).catch(console.error).finally(()=>{loading=false})}
    if(detailed&&high&&!meta.near){meta.near=instance(tile,high);tile.add(meta.near)}
    if(meta.near)meta.near.visible=detailed;meta.far.visible=!(meta.near&&detailed)
   }
  }
 }
 return {setEnvironmentShader(fn){environmentShade=fn},data,shade,stream,ensure,blocked,night:darkness,zones}
}
