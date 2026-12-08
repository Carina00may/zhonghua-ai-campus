const fs=require('node:fs'),assert=require('node:assert/strict')
const {chromium}=require('../脚本/node_modules/playwright-core')
async function run(){
 const [url,out,minutes='30']=process.argv.slice(2)
 const b=await chromium.launch({channel:'chrome',headless:false,args:['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-background-timer-throttling']})
 const p=await b.newPage({viewport:{width:960,height:640}}),samples=[],errors=[]
 p.on('pageerror',e=>errors.push(e.message));p.on('crash',()=>errors.push('page crash'))
 try{
  await p.goto(url,{waitUntil:'domcontentloaded'})
  await p.waitForFunction(()=>window.campusTest,null,{timeout:120000})
  const cdp=await p.context().newCDPSession(p),start=Date.now()
  const views=['二层图书馆','三层篮球场','水上巡游','观众厅','起孟楼','自由探索','故事']
  let n=0, continuousMs=0, lastSample=start
  while(continuousMs<Number(minutes)*60000){
   const view=views[n%views.length]
   await p.evaluate(async({view,n})=>{
    const c=campusTest
    c.story.free({immediate:true})
    if(view==='观众厅')await c.openRoom(view)
    else if(view==='起孟楼')c.selectBuilding('ZHC-003')
    else if(view==='自由探索')c.overview()
    else if(view==='故事')await c.story.go(n%6)
    else await c.features.open(view)
    const select=document.getElementById('quality')
    select.value=['mid','low','high'][n%3];select.dispatchEvent(new Event('change'))
    campusEnvironment.update({hour:[10,18,21,13][n%4],season:['春季','夏季','秋季','冬季'][n%4],weather:['晴天','小雨','阴天'][n%3]})
   },{view,n})
   await p.mouse.move(420,280);await p.mouse.down();await p.mouse.move(455,300,{steps:6});await p.mouse.up();await p.mouse.wheel(0,n%2?60:-60)
   await p.waitForTimeout(10000)
   const row=await p.evaluate(()=>({heap:performance.memory.usedJSHeapSize,...campusTest.renderer.info.memory,calls:campusTest.renderer.info.render.calls,frame:campusTest.renderer.info.render.frame,lost:campusTest.renderer.getContext().isContextLost()}))
   const sampledAt=Date.now(), gap=sampledAt-lastSample
   continuousMs=gap>30000 || row.frame<=(samples.at(-1)?.frame??0) ? 0 : continuousMs+gap
   lastSample=sampledAt
   samples.push({sec:(sampledAt-start)/1000,continuousSeconds:continuousMs/1000,view,...row})
   if(n%views.length===views.length-1){await cdp.send('HeapProfiler.collectGarbage');samples.at(-1).postGC=(await cdp.send('Runtime.getHeapUsage')).usedSize}
   fs.writeFileSync(out,JSON.stringify({chrome:b.version(),targetMinutes:Number(minutes),samples,errors},null,2))
   assert(!row.lost);assert.deepEqual(errors,[]);n++
  }
 }finally{await b.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
