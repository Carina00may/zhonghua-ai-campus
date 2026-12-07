const assert = require('node:assert/strict')
const {chromium} = require('../脚本/node_modules/playwright-core')

;(async()=>{
 const url = new URL('campus.html#free',process.argv[2] || 'http://127.0.0.1:8000/')
 const browser = await chromium.launch({channel:'chrome',headless:false})
 try {
  const page = await browser.newPage({viewport:{width:960,height:640}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  let release
  const gate=new Promise(r=>{release=r})
  await page.route('**/west.glb',async route=>{await gate;await route.continue()})
  await page.goto(url.href,{waitUntil:'domcontentloaded'})
  await page.waitForFunction(()=>performance.getEntriesByName('campus-overview-ready').length!==0)
  assert.equal(await page.evaluate(()=>!!window.campusTest),false)
  const view=page.locator('#openingView canvas')
  const before=await view.screenshot()
  await page.mouse.move(650,230);await page.mouse.down();await page.mouse.move(380,230,{steps:12});await page.mouse.up()
  assert(!(await view.screenshot()).equals(before),'The preview should rotate before the districts have loaded')
  release()
  await page.waitForFunction(()=>document.body.dataset.journey==='free' && window.campusTest,null,{timeout:90000})
  const eye=await page.evaluate(()=>campusTest.camera.position.toArray())
  assert(Math.hypot(eye[0]-205,eye[2]-254)>30,'Keep the rotated view at handoff')
  assert.equal(await view.count(),0)
  await page.evaluate(()=>campusTest.features.open('二层图书馆'))
  assert.equal(await page.evaluate(()=>campusTest.features.current),'二层图书馆')
  assert.deepEqual(errors,[])
  console.log('Interactive overview, camera handoff, full campus and library passed')
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
