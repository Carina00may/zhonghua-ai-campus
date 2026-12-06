const {chromium}=require('playwright-core')
const fs=require('node:fs'),path=require('node:path')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:false,args:['--enable-gpu','--ignore-gpu-blocklist','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']})
 try {
  const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1})
  await page.goto(process.argv[2])
  await page.waitForFunction(()=>window.campusTest,null,{timeout:90000})
  if(await page.locator('#skipBoot').isVisible())await page.click('#skipBoot')
  await page.click('#freeExplore');await page.bringToFront()
  const results=[]
  for(const name of ['校园鸟瞰','二层图书馆','赛艇码头']){
   await page.evaluate(async n=>{
    const c=campusTest
    if(n==='校园鸟瞰')c.overview()
    else await c.features.open(n)
   },name)
   for(const quality of ['low','mid','high']){
    await page.evaluate(value=>{
     const select=document.getElementById('quality')
     select.value=value;select.dispatchEvent(new Event('change'))
    },quality)
    await page.waitForTimeout(600)
    const sample=await page.evaluate(()=>new Promise(resolve=>{
     const c=campusTest, intervals=[]
     let first,last
     function frame(t){
      if(first===undefined)first=t
      else intervals.push(t-last)
      last=t
      if(t-first<2600){requestAnimationFrame(frame);return}
      const sorted=intervals.sort((a,b)=>a-b), stats=c.renderer.info
      resolve({frames:intervals.length,ms:t-first,fps:1000*intervals.length/(t-first),
       p50:sorted[Math.floor(intervals.length*.5)],p95:sorted[Math.floor(intervals.length*.95)],max:sorted.at(-1),
       calls:stats.render.calls,triangles:stats.render.triangles,geometries:stats.memory.geometries,textures:stats.memory.textures,
       pixelRatio:c.renderer.getPixelRatio(),heapMiB:Math.round(performance.memory.usedJSHeapSize/1048576)})
     }
     requestAnimationFrame(frame)
    }))
    results.push({name,quality,...sample})
   }
  }
  fs.writeFileSync(path.join(__dirname,'../核验/第十三阶段三档帧率.json'),JSON.stringify({chrome:browser.version(),viewport:[1280,720],results},null,2))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
