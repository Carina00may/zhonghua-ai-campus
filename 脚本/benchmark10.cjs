const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),os=require('os'),assert=require('assert/strict')
const out=path.resolve(__dirname,'..')
;(async()=>{const b=await chromium.launch({channel:'chrome',headless:false,args:['--enable-gpu','--ignore-gpu-blocklist','--disable-background-timer-throttling','--disable-renderer-backgrounding']})
try{
 const page=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1}),errors=[]
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,450))})
 await page.goto(process.argv[2]);await page.waitForFunction(()=>window.campusTest,null,{timeout:120000})
 if(await page.locator('#skipBoot').isVisible())await page.click('#skipBoot');await page.click('#freeExplore');await page.bringToFront()
 const meta=await page.evaluate(()=>{const c=campusTest,g=c.renderer.getContext(),e=g.getExtension('WEBGL_debug_renderer_info');return {gpu:e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):null,depth:c.depthMode,loadMs:performance.getEntriesByName('campus-ready')[0].startTime,size:[innerWidth,innerHeight]}})
 const samples=[],soak=[],seconds=+(process.env.CAMPUS_SOAK_SECONDS||120)
 async function sample(ms){return page.evaluate(ms=>new Promise(done=>{
  const c=campusTest,r=c.renderer,deltas=[],calls=[],tris=[];let first,last
  const render=r.render
  r.render=function(scene,camera){
   const main=scene===c.scene && camera===c.camera && r.getRenderTarget()===null
   const result=render.call(this,scene,camera)
   if(!main)return result
   const t=performance.now()
   if(first===undefined)first=t
   else deltas.push(t-last)
   last=t;calls.push(r.info.render.calls);tris.push(r.info.render.triangles)
   if(t-first<ms)return result
   r.render=render
   deltas.sort((a,b)=>a-b);const p=q=>+deltas[Math.floor(q*(deltas.length-1))].toFixed(2)
   const median=a=>a.sort((a,b)=>a-b)[Math.floor(a.length/2)]
   done({duration:(t-first)/1000,frames:deltas.length,fps:+(1000*deltas.length/(t-first)).toFixed(2),p50:p(.5),p95:p(.95),p99:p(.99),max:p(1),draws:median(calls),triangles:median(tris),geometries:r.info.memory.geometries,textures:r.info.memory.textures,contextLost:r.getContext().isContextLost(),heapMiB:Math.round(performance.memory.usedJSHeapSize/1048576)})
   return result
  }
 }),ms)}
 const gpuSamples=[]
 const gpuTimer=setInterval(()=>{try{const raw=require('child_process').execFileSync('/usr/sbin/ioreg',['-r','-c','AGXAccelerator','-d','1'],{encoding:'utf8'});const val=k=>Number(raw.match(new RegExp('"'+k+'"=(\\d+)'))?.[1]);gpuSamples.push({time:Date.now(),systemDevicePercent:val('Device Utilization %'),systemGPUBytes:val('In use system memory')})}catch{}},1700)
 for(const scenario of ['校名近景','元培楼与草坪','二层图书馆','三层篮球场','水上巡游','纵剖面','校园鸟瞰']){
  await page.evaluate(async s=>{campusEnvironment.update({hour:14,weather:'晴天'});const c=campusTest;if(['校名近景','元培楼与草坪'].includes(s)){const v=(await (await fetch('摄影机位.json')).json()).find(v=>v.name===s);c.orbit.enabled=false;c.state.flight=null;c.camera.position.fromArray(v.eye);c.orbit.target.fromArray(v.at);c.camera.lookAt(c.orbit.target);c.camera.fov=v.fov;c.camera.updateProjectionMatrix()}else if(s==='校园鸟瞰')c.overview();else await c.features.open(s)},scenario)
  for(const quality of ['low','mid','high']){
   await page.locator('#quality').selectOption(quality,{force:true});await page.waitForTimeout(900)
   samples.push({scenario,quality,...await sample(3000)})
  }
 }
 const report={chrome:b.version(),cpu:os.cpus()[0].model,ramGiB:os.totalmem()/2**30,...meta,samples,gpuSamples,errors}
 fs.writeFileSync(path.join(out,'核验/Phase14/主画面帧时间.json'),JSON.stringify(report,null,2));console.log('benchmark complete')
 await page.evaluate(()=>{campusTest.quality('mid');campusTest.overview();campusTest.orbit.autoRotate=true;campusTest.orbit.autoRotateSpeed=.25})
 const started=Date.now()
 for(let i=0;Date.now()-started<seconds*1000;i++){
  await page.evaluate(async i=>{const c=campusTest;if(i%4===0)c.overview();else await c.features.open(['','二层图书馆','三层篮球场','水上巡游'][i%4]);campusEnvironment.update({hour:[8,14,17.7,18.7,21][i%5],weather:['晴天','薄雾','中雨','阴天','飘雪','小雨'][i%6],season:['春季','夏季','秋季','冬季'][i%4]})},i)
  const row=await sample(Math.min(10000,Math.max(1000,seconds*1000-(Date.now()-started))));soak.push(row);assert(!row.contextLost);assert(row.frames>0)
  fs.writeFileSync(path.join(out,'核验/Phase14/连续巡游.json'),JSON.stringify({elapsedSeconds:(Date.now()-started)/1000,complete:Date.now()-started>=seconds*1000,mode:'平衡档循环全景、图书馆、篮球场和水岸，改变时间及天气',samples:soak,errors},null,2))
 }
 clearInterval(gpuTimer);assert.equal(errors.length,0);console.log('PASS soak',soak.length)
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})
