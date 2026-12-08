const {chromium}=require('playwright-core')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:false,args:['--enable-gpu','--ignore-gpu-blocklist']})
 try{
  const page=await browser.newPage({viewport:{width:1100,height:650}})
  const requests=[],errors=[]
  page.on('request',r=>{const file=decodeURIComponent(new URL(r.url()).pathname).split('/').pop();if(file.endsWith('.glb'))requests.push(file)})
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(process.argv[2]);await page.waitForFunction(()=>!!window.campusTest,null,{timeout:120000})
  await page.waitForTimeout(1200)
  const initial=[...requests]
  assert(initial.includes('juewen-shell.glb'))
  assert(!initial.some(f=>['reading-library.glb','juewen.glb','eight.glb','dock.glb'].includes(f)),initial.join(','))
  if(await page.locator('#skipBoot').isVisible())await page.click('#skipBoot')
  await page.click('#freeExplore')
  let fail=true
  await page.route('**/dock.glb',route=>{if(fail){fail=false;return route.abort('failed')}return route.continue()})
  await page.evaluate(()=>campusTest.features.open('赛艇码头'))
  await page.getByRole('button',{name:'重新载入'}).click()
  await page.waitForFunction(()=>campusTest.features.current==='赛艇码头')
  await page.evaluate(async()=>{await campusTest.features.open('水上巡游');await campusTest.features.open('赛艇码头')})
  const afterRiver=[...requests]
  assert.equal(afterRiver.filter(f=>f==='dock.glb').length,2)
  assert.equal(afterRiver.filter(f=>f==='eight.glb').length,1)
  assert(!afterRiver.includes('reading-library.glb'))
  await page.evaluate(async()=>{await campusTest.features.open('二层图书馆');await campusTest.features.open('三层篮球场');await campusTest.features.open('纵剖面')})
  assert.equal(requests.filter(f=>f==='reading-library.glb').length,1)
  assert.equal(requests.filter(f=>f==='juewen.glb').length,1)
  assert.deepEqual(errors,[])
  fs.writeFileSync(path.join(__dirname,'../核验/分区按需加载.json'),JSON.stringify({initial,afterRiver,all:requests,errors,mode:'首次码头模型请求由测试主动中断，点击重新载入完成体验'},null,2))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
