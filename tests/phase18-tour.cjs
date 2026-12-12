const fs=require('node:fs')
const {chromium}=require('../脚本/node_modules/playwright-core')
async function run(){
 const [url,output]=process.argv.slice(2)
 const browser=await chromium.launch({channel:'chrome',headless:false,args:['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding']})
 try{
  const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1})
  const errors=[],report=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(url)
  await page.waitForFunction(()=>window.campusTest,null,{timeout:120000})
  await page.selectOption('#quality','high',{force:true})
  for(const name of ['元培楼','炎培楼']){
   const result=await page.evaluate(async name=>{
    const c=campusTest,id=name==='元培楼'?'ZHC-001':'ZHC-005'
    c.story.free({immediate:true});c.orbit.enabled=false;c.state.flight=null
    document.body.classList.add('clean');campusEnvironment.update({season:'春季',hour:11,weather:'晴天'})
    await Promise.all([c.ensureRoom(id),c.rooms7.ensure(id)])
    const nav=await(await fetch('校园路网.json')).json(),world=(x,y)=>[-20.27+x*.993856+y*.110676,18.58+x*.110676-y*.993856]
    const yuan=name==='元培楼'
    const path=yuan?nav.walks.find(w=>w.name==='宿舍草坪至元培楼').points.map(([x,,z])=>[x,z]):[
     nav.stops['炎培楼'].filter((_,i)=>i!==1),[-3.20,25.36],world(15,-9),world(2.3,-9),world(2.3,-13.63),world(9.63,-13.63),world(9.63,-6.26)]
    c.camera.position.set(path[0][0],1.8,path[0][1])
    await c.ensureWalk(c.camera.position)
    const foot=c.space.place(c.camera.position)
    if(!foot)throw Error('无起点 '+name)
    const context=c.renderer.getContext(),m=c.renderer.domElement.captureStream(30)
    const rec=new MediaRecorder(m,{mimeType:'video/webm;codecs=vp9',videoBitsPerSecond:6000000}),chunks=[]
    rec.ondataavailable=e=>chunks.push(e.data)
    const blob=new Promise(resolve=>rec.onstop=()=>resolve(new Blob(chunks,{type:'video/webm'})))
    rec.start()
    const target=c.camera.position.clone(),frames=[],start=performance.now()
    let last=start,index=1,stall=0
    while(index<path.length && performance.now()-start<105000){
     await new Promise(requestAnimationFrame)
     const now=performance.now(),dt=Math.min(.09,(now-last)/1000);last=now
     const [x,z]=path[index],dx=x-foot.x,dz=z-foot.z,d=Math.hypot(dx,dz)
     if(d<.06){index++;continue}
     const prev=foot.clone(),step=Math.min(d,dt*(yuan?3.6:2.25))/d
     c.space.advance(foot,dx*step,dz*step)
     stall=prev.distanceTo(foot)<.00002?stall+dt:0
     if(stall>1.5)break
     c.camera.position.copy(foot);c.camera.position.y+=1.64
     target.set(yuan?30:x,Math.max(yuan?4.0:2.04,foot.y+1.64),yuan?-66:z)
     c.camera.lookAt(target);c.camera.fov=65;c.camera.updateProjectionMatrix()
     frames.push(now)
    }
    rec.stop();const clip=await blob;m.getTracks().forEach(t=>t.stop())
    const bytes=await new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result.split(',')[1]);r.readAsDataURL(clip)})
    return {name,bytes,waypoints:path.length,reached:index,foot:foot.toArray(),seconds:(last-start)/1000,frames:frames.length,lost:context.isContextLost()}
   },name)
   fs.writeFileSync(output+'/'+name+'.webm',Buffer.from(result.bytes,'base64'));delete result.bytes;report.push(result)
  }
  fs.writeFileSync(output+'/漫游.json',JSON.stringify({errors,report},null,2))
  if(errors.length||report.some(r=>r.lost||r.reached!==r.waypoints))throw Error('路线未完成')
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
