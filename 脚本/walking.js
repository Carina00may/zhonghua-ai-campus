import * as T from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const floors=/LAND|BANKS|STREET|GREEN|地块|地形|草坪|铺|地面|地坪|地板|石板|草带|步行|步道|基板|级|阶|踏步|排台|平台|楼板|前厅夹层|楼梯上端走廊|横通道|过渡级|接驳|舞台结构|跑道基面|场心草皮|广场|桥面|桥头坡|桥头接路|桥头收口|蓝色拼装浮筒|接岸坡道|檐下|泳池走道|池岸|观察廊板|池沿|楼面|观景廊|廊桥|池边|公共前室/
const water=/水面|池水|水体/
const down=new T.Vector3(0,-1,0),ray=new T.Ray(),segment=new T.Line3(),box=new T.Box3(),normal=new T.Vector3()
const bodyRadius=.24,eyeHeight=1.64
function geometry(o,transform){
 const g=new T.BufferGeometry();g.setAttribute('position',o.geometry.attributes.position.clone());if(o.geometry.index)g.setIndex(o.geometry.index.clone());else g.setIndex([...Array(g.attributes.position.count).keys()])
 return g.applyMatrix4(transform)
}
function pack(list){
 if(!list.length)return null
 const g=mergeGeometries(list);list.forEach(g=>g.dispose());return new MeshBVH(g)
}
function inRing(x,z,r){
 let inside=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [a,b]=r[i],[c,d]=r[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inside=!inside
 }return inside
}
export class WalkingSpace{
 constructor(map,perimeter=[]){this.perimeter=perimeter;this.floor=[];this.wall=[];this.water=[];this.map=map;this.blocks=0}
 add(root,k){
  if(k==='perimeter')return
  const handles=[]
  const solids=[],floorsHere=[],wet=[];const matrix=new T.Matrix4(),instance=new T.Matrix4(),bounds=new T.Box3()
  root.traverse(o=>{
   if(!o.isMesh||o.userData.walkCollision===false||o.material?.name==='11 河岸草叶'||(k==='avenue'&&!/灰褐树皮|护干布|阳极氧化铝/.test(o.name)))return
   const n=o.name+' '+(o.parent?.name||''),isTree=k==='planting'
   if(isTree&&!/落叶乔木|常绿乔木|幼树|树撑/.test(n))return
   if(o.isInstancedMesh||isTree){
    if(!isTree&&!/席位/.test(n))return
    o.geometry.computeBoundingBox();const count=o.isInstancedMesh?o.count:1
    for(let i=0;i<count;i++){
     if(o.isInstancedMesh){o.getMatrixAt(i,instance);matrix.multiplyMatrices(o.matrixWorld,instance)}else matrix.copy(o.matrixWorld)
     bounds.copy(o.geometry.boundingBox).applyMatrix4(matrix);const c=bounds.getCenter(new T.Vector3()),s=bounds.getSize(new T.Vector3())
     if(isTree){s.set(.26,Math.min(s.y,2.3),.26);c.y=bounds.min.y+s.y/2}
     const g=new T.BoxGeometry(s.x,s.y,s.z).translate(...c.toArray());g.deleteAttribute('normal');g.deleteAttribute('uv');solids.push(g)
    }return
   }
   const g=geometry(o,o.matrixWorld)
   if(water.test(n)||/水面|池水/.test(o.material.name)){wet.push(g);return}
   if(floors.test(n)&&!/围栏|扶手|立杆|绿窗框|灯|下墙|夹层实栏板|石板边柱/.test(n))floorsHere.push(g.clone())
   // All solid geometry, including glass, furniture, balcony rails and floor undersides.
   solids.push(g)
  })
  for(const [list,store] of [[solids,this.wall],[floorsHere,this.floor],[wet,this.water]]){const b=pack(list);if(b){store.push(b);handles.push([store,b])}}
  return ()=>{for(const [store,b] of handles){store.splice(store.indexOf(b),1);b.geometry.dispose()}}
 }
 surface(x,z,foot,reach=.32){
  ray.origin.set(x,foot+reach+.015,z);ray.direction.copy(down)
  let h=-Infinity
  for(const b of this.floor){const hit=b.raycastFirst(ray,T.DoubleSide,0,reach+1.2);if(hit&&Math.abs(hit.face.normal.y)>.60)h=Math.max(h,hit.point.y)}
  if(!Number.isFinite(h)||foot-h>.59)return null
  for(const b of this.water){const hit=b.raycastFirst(ray,T.DoubleSide,0,reach+9);if(hit&&hit.point.y>=h-1.1)return null}
  return h
 }
 permitted(x,z){
  if(!inRing(x,z,this.map.boundary)&&!this.map.extra.some(r=>inRing(x,z,r)))return false
  for(const b of this.map.private)if(b.some(r=>inRing(x,z,r)) && !(this.map.publicInterior||[]).some(r=>inRing(x,z,r)))return false
  return true
 }
 clear(x,z,h){
  for(const {a,b,edge} of this.perimeter){
   if(h>=(edge===0?1.32:1.77))continue
   const dx=b[0]-a[0],dy=b[1]-a[1]
   const t=Math.min(1,Math.max(0,((x-a[0])*dx+(-z-a[1])*dy)/(dx*dx+dy*dy)))
   if(Math.hypot(x-a[0]-t*dx,-z-a[1]-t*dy)<bodyRadius+.14)return false
  }
  if(this.furniture?.(x,z,h))return false
  segment.start.set(x,h+.32+bodyRadius,z);segment.end.set(x,h+1.72-bodyRadius,z)
  box.makeEmpty().expandByPoint(segment.start).expandByPoint(segment.end).expandByScalar(bodyRadius)
  for(const b of this.wall){
   const blocked=b.shapecast({intersectsBounds:v=>v.intersectsBox(box),intersectsTriangle:tri=>{
    if(tri.a.y<h+.315&&tri.b.y<h+.315&&tri.c.y<h+.315)return false
    return tri.closestPointToSegment(segment)<bodyRadius-.001
   }})
   if(blocked)return false
  }return true
 }
 place(p){
  const max=4
  for(let r=0;r<=max;r+=.25)for(let i=0;i<(r?16:1);i++){
   const x=p.x+Math.cos(i*Math.PI/8)*r,z=p.z+Math.sin(i*Math.PI/8)*r,h=this.surface(x,z,p.y-eyeHeight,.48)
   if(h!==null&&this.permitted(x,z)&&this.clear(x,z,h))return new T.Vector3(x,h,z)
  }return null
 }
 advance(feet,dx,dz){
  const count=Math.ceil(Math.hypot(dx,dz)/.11)
  for(let i=0;i<count;i++){
   const a=dx/count,b=dz/count;let accepted=false
   for(const [x,z] of [[a,b],[a,0],[0,b]]){
    if(Math.abs(x)+Math.abs(z)<1e-7)continue
    const nx=feet.x+x,nz=feet.z+z
    if(!this.permitted(nx,nz))continue
    const h=this.surface(nx,nz,feet.y);if(h===null||!this.clear(nx,nz,h))continue
    feet.set(nx,h,nz);accepted=true;break
   }
   if(!accepted){this.blocks++;break}
  }
 }
}
