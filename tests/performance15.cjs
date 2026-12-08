const {chromium}=require('../脚本/node_modules/playwright-core')
const fs=require('node:fs')
async function measure(){
 const browser=await chromium.launch({channel:'chrome',headless:false,args:['--disable-backgrounding-occluded-windows']})
 const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1})
 const errors=[], failed=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('requestfailed',r=>failed.push(r.url()))
 page.on('console',m=>{if(m.type()==='error') errors.push(m.text())})
 try{
  await page.goto(process.argv[2],{waitUntil:'domcontentloaded',timeout:120000})
  await page.waitForFunction(()=>window.campusTest,null,{timeout:240000})
  if(process.argv[4]==='high'){
     await page.evaluate(()=>{const s=document.getElementById('quality');s.value='high';s.dispatchEvent(new Event('change'))})
     await page.waitForTimeout(1200)
   }
   const result=await page.evaluate(async()=>{
   const c=campusTest,ready=performance.getEntriesByName('campus-ready')[0].startTime
   const entries=performance.getEntriesByType('resource').filter(r=>r.startTime<ready)
   const overview=performance.getEntriesByName('campus-overview-ready')[0]?.startTime
   const first=entries.filter(e=>e.responseEnd<=overview)
   const model=entries.filter(e=>e.name.includes('.glb'))
   const main=c.renderer.render.bind(c.renderer),times=[]
   c.renderer.render=(s,k)=>{main(s,k);if(k===c.camera&&!c.renderer.getRenderTarget())times.push(performance.now())}
   await new Promise(r=>setTimeout(r,6000))
   c.renderer.render=main
   const delta=times.slice(1).map((v,i)=>v-times[i]).sort((a,b)=>a-b)
   return {overviewMs:overview,firstContentfulPaintMs:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,overviewCompletedBytes:first.reduce((s,e)=>s+e.encodedBodySize,0),overviewCompletedRequests:first.length,readyRequests:entries.length,readyMs:ready,initialResourceBytes:entries.reduce((s,e)=>s+e.encodedBodySize,0),modelBytes:model.reduce((s,e)=>s+e.encodedBodySize,0),modelFiles:model.map(e=>decodeURIComponent(new URL(e.name).pathname.split('/').pop())),fps:1000*(times.length-1)/(times.at(-1)-times[0]),p95ms:delta[Math.floor(delta.length*.95)],heap:performance.memory?.usedJSHeapSize,...c.renderer.info.memory,...c.renderer.info.render,qualitySelection:document.getElementById('quality').value,shadowResolution:c.sun.shadow.mapSize.x,level:({512:'low',1024:'mid',2048:'high'})[c.sun.shadow.mapSize.x],ratio:c.renderer.getPixelRatio()}
  })
  if(process.argv[4]==='high' && (result.level!=='high' || result.qualitySelection!=='high')) throw Error('高画质参数未生效')
  fs.writeFileSync(process.argv[3],JSON.stringify({chrome:browser.version(),url:process.argv[2],result,errors,failed},null,2))
 } finally{await browser.close()}
}
measure().catch(e=>{console.error(e);process.exitCode=1})
