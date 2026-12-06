const {chromium}=require('playwright-core'),fs=require('fs'),assert=require('assert/strict')
const path=require('node:path'), evidence=path.join(__dirname,'../核验')
;(async()=>{const b=await chromium.launch({channel:'chrome',headless:false,args:['--enable-gpu','--ignore-gpu-blocklist']});try{
const p=await b.newPage({viewport:{width:1000,height:624}});await p.goto(process.argv[2]);await p.waitForFunction(()=>window.campusTest,null,{timeout:90000})
await p.evaluate(async()=>{await Promise.all([campusTest.features.ensure(),campusTest.features.ensureRiver(),campusTest.loadTheatre()])})
const clearance=await p.evaluate(async()=>{
   const c=campusTest,config=await(await fetch('story.json')).json();await c.loadTheatre();await Promise.all(['ZHC-001','ZHC-002','ZHC-003','ZHC-005','ZHC-008'].map(k=>c.rooms7.ensure(k)))
   const results=[]
   for(const shot of [config.opening,...config.chapters.flatMap(ch=>ch.shots)]){
    const start=c.camera.position.clone().fromArray(shot.start[0]),end=start.clone().fromArray(shot.end[0])
    const steps=Math.max(3,Math.ceil(start.distanceTo(end)/.08)),hit=[],furniture=[]
    for(let i=0;i<=steps;i++){
     const pos=start.clone().lerp(end,i/steps)
     // World-space BVHs used by the actual walking system. The camera near plane is .22 m.
     if(c.space.wall.some(b=>b.intersectsSphere({center:pos,radius:.30,intersectsBox:box=>box.distanceToPoint(pos)<=.30})))hit.push(i)
     if(c.space.furniture(pos.x,pos.z,pos.y-1.64))furniture.push(i)
    }
    results.push({shot:shot.label,steps:steps+1,radius:.30,hits:hit,blockedByRoomOrFurniture:furniture})
   }return results
  })

const geometry=await p.evaluate(async()=>{
  const c=campusTest,d=await(await fetch('特写机位.json')).json(),a=d.angle,cs=Math.cos(a),sn=Math.sin(a),v=(x,y,z)=>c.camera.position.clone().set(d.origin[0]+cs*x-sn*y,z,-d.origin[1]-sn*x-cs*y)
  const floors=[.18,4.2,8.65],results=[]
  for(const [i,name] of c.features.levels.entries()){
   const origin=c.camera.position.clone().fromArray(d.views[name][0]),feet=c.space.place(origin)
   results.push({name,support:feet?.y,expected:floors[i],clear:!!feet&&c.space.clear(feet.x,feet.z,feet.y)})
  }
  // Walk both stair flights via the same capsule, step and headroom checks as keyboard input.
  const stairs=[]
  let foot=v(5.58,31.15,.18)
  function walk(x,y){const dest=v(x,y,0);for(let i=0;i<180;i++){const dx=dest.x-foot.x,dz=dest.z-foot.z,l=Math.hypot(dx,dz);if(l<.03)break;const k=Math.min(.075,l)/l;c.space.advance(foot,dx*k,dz*k)}return {height:foot.y,remaining:Math.hypot(dest.x-foot.x,dest.z-foot.z)}}
  for(let level=0;level<2;level++){stairs.push(walk(10.6,31.15),walk(10.6,33.5),walk(4.8,33.5));if(level===0)stairs.push(walk(4.8,31.15))}
  const pass=stairs.every(r=>r.remaining<.08)
  let blocked=0;for(const [x,y,z] of d.obstacles){const p=v(x,y,z);if(!c.space.clear(p.x,p.z,z))blocked++}
  const cameras=[];for(const [name,[xyz]] of Object.entries(d.views)){const center=c.camera.position.clone().fromArray(xyz),radius=.19;cameras.push({name,hits:c.space.wall.filter(b=>b.intersectsSphere({radius,center,intersectsBox:b=>b.distanceToPoint(center)<=radius})).length})}
  // Sample the full occupied hull rather than only its camera point.
  const water=(await(await fetch('校园路网.json')).json()).water,clearances=[]
  function bankAt(x,i,j){return water[i][1]+(x-water[i][0])*(water[j][1]-water[i][1])/(water[j][0]-water[i][0])}
  for(let i=0;i<=340;i++){const t=i/340,dist=96*(t-Math.sin(t*2*Math.PI)/(2*Math.PI)),lateral=5.5*(1-Math.exp(-dist/18)),a=d.phi
   for(const u of [-8.75,0,8.75])for(const off of [-.84,.84]){
    const x=d.boatCenter[0]+Math.cos(a)*(u-dist)-Math.sin(a)*(lateral+off),z=d.boatCenter[2]-Math.sin(a)*(u-dist)-Math.cos(a)*(lateral+off)
    clearances.push(Math.min(z-bankAt(x,0,1),bankAt(x,3,2)-z))
   }
  }
  return {floors:results,stairs,stairPass:pass,furnitureBlocked:blocked,furnitureCount:d.obstacles.length,cameras,minimumBankMargin:Math.min(...clearances),pathHullSamples:clearances.length}
 })

const seats=JSON.parse(fs.readFileSync(path.join(evidence,'第十三阶段建模.json'))).hall.seatCenters
const blocked=await p.evaluate(seats=>seats.filter(([x,y])=>!campusTest.space.clear(x,-y,.18)).length,seats)
fs.writeFileSync(path.join(evidence,'第十三阶段碰撞.json'),JSON.stringify({clearance,geometry,hallStools:seats.length,blocked},null,2))
assert(clearance.every(v=>!v.hits.length&&!v.blockedByRoomOrFurniture.length))
assert(geometry.stairPass && geometry.floors.every(r=>r.clear) && geometry.minimumBankMargin>3 && geometry.furnitureBlocked===geometry.furnitureCount)
assert.equal(blocked,seats.length)
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
