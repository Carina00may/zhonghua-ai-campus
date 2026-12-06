const {chromium}=require('playwright-core'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:false,args:['--enable-gpu','--ignore-gpu-blocklist']})
 const out=path.resolve(__dirname,'../核验/Phase14'),origin=process.argv[2]||'http://127.0.0.1:59413'
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true}),cdp=await p.context().newCDPSession(p)
  await cdp.send('Network.enable');await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:300,downloadThroughput:160000,uploadThroughput:64000})
  const start=Date.now();await p.goto(origin,{waitUntil:'domcontentloaded'});await p.locator('#enter').waitFor();const firstMs=Date.now()-start
  const sizes=await p.evaluate(()=>performance.getEntriesByType('resource').map(r=>({path:new URL(r.name).pathname,transfer:r.transferSize})))
  await p.getByRole('link',{name:'轻量导览'}).click();await p.locator('audio[src]').waitFor();await p.locator('#view').evaluate(img=>img.decode());const tourMs=Date.now()-start
  await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1})
  await p.route('**/teaching.glb',r=>r.abort('failed'),{times:1})
  await p.goto(origin+'/campus.html');await p.waitForURL('**/lite.html?reason=load',{timeout:90000})
  await p.getByRole('link',{name:'校园参访'}).click();await p.locator('#apply').click();await p.waitForFunction(()=>document.querySelector('#availability').textContent.includes('尚未开放'))
  await p.goto(origin+'/campus.html')
  await p.waitForFunction(()=>window.campusTest,null,{timeout:90000})
  const runtime=await p.evaluate(()=>({readyMs:performance.getEntriesByName('campus-ready')[0]?.startTime,jsHeap:performance.memory?.usedJSHeapSize,geometries:campusTest.renderer.info.memory.geometries,textures:campusTest.renderer.info.memory.textures}))
  await p.evaluate(()=>campusTest.renderer.forceContextLoss());await p.waitForURL('**/lite.html?reason=gpu',{timeout:30000});await p.locator('audio[src]').waitFor()
  const q=await browser.newPage()
  await q.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type==='webgl2'?null:get.call(this,type,...args)}})
  await q.goto(origin);await q.locator('#enter').click();await q.waitForURL('**/lite.html?reason=performance');await q.locator('audio[src]').waitFor()
  fs.writeFileSync(path.join(out,'网络与降级.json'),JSON.stringify({latencyMs:300,downloadBytesSec:160000,firstMs,tourMs,firstResources:sizes,brokenModel:'recovered',contextLoss:'recovered',noWebGL:'recovered',runtime},null,2))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
