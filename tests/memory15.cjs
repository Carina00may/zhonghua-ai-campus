const {chromium}=require('../脚本/node_modules/playwright-core')
const fs=require('node:fs'),assert=require('node:assert/strict')
async function run(){
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
  const page=await browser.newPage({viewport:{width:1024,height:640}}),errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(process.argv[2])
  await page.waitForFunction(()=>window.campusTest,null,{timeout:120000})
  const cdp=await page.context().newCDPSession(page)
  await cdp.send('Performance.enable')
  const samples=[]
  async function measure(name,snapshot){
   await cdp.send('HeapProfiler.collectGarbage')
   const heap=await cdp.send('Runtime.getHeapUsage'),dom=await cdp.send('Memory.getDOMCounters')
   const metrics=(await cdp.send('Performance.getMetrics')).metrics.filter(v=>['TaskDuration','ScriptDuration','JSHeapUsedSize','LayoutDuration','RecalcStyleDuration'].includes(v.name))
   const gpu=await page.evaluate(()=>({memory:{...campusTest.renderer.info.memory},programs:campusTest.renderer.info.programs.length,rooms:[...campusTest.rooms7.zones.keys()],theatre:campusTest.districts.has('theatre')}))
   let nodes
   if(snapshot){
    const chunks=[],append=({chunk})=>chunks.push(chunk)
    cdp.on('HeapProfiler.addHeapSnapshotChunk',append)
    await cdp.send('HeapProfiler.takeHeapSnapshot',{reportProgress:false})
    cdp.off('HeapProfiler.addHeapSnapshotChunk',append)
    const {snapshot:s,nodes:data}=JSON.parse(chunks.join('')),fields=s.meta.node_fields,types=s.meta.node_types[0]
    nodes={}
    for(let i=0;i<data.length;i+=fields.length){
     const type=types[data[i]],row=nodes[type]??={count:0,selfBytes:0}
     row.count++;row.selfBytes+=data[i+fields.indexOf('self_size')]
    }
   }
   samples.push({name,heap,dom,gpu,metrics,nodes})
  }
  await measure('cold aerial',true)
  for(let i=0;i<6;i++){
   await page.evaluate(async()=>{
    const c=campusTest;c.story.free({immediate:true});await c.features.open('二层图书馆');await c.features.open('三层篮球场')
    await c.openRoom('观众厅');await c.features.open('赛艇码头')
   })
   await page.waitForTimeout(800)
   if(i===0||i===5)await measure('return to dock '+(i+1),i===5)
  }
  await page.evaluate(()=>{const c=campusTest;c.story.free({immediate:true});c.overview()
   const q=document.querySelector('#quality');q.value='low';q.dispatchEvent(new Event('change'))})
  await page.waitForTimeout(96500)
  await measure('aerial after eviction',true)
  assert.equal(samples.at(-1).gpu.theatre,false);assert.deepEqual(samples.at(-1).gpu.rooms,[])
  await page.evaluate(()=>campusTest.features.open('二层图书馆'))
  assert.equal(await page.evaluate(()=>campusTest.features.current),'二层图书馆')
  fs.writeFileSync(process.argv[3],JSON.stringify({browser:browser.version(),samples,errors},null,2))
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
