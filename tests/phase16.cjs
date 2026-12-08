const {chromium} = require('../脚本/node_modules/playwright-core')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

async function run() {
  const [url, evidence, gallery] = process.argv.slice(2)
  const browser = await chromium.launch({channel:'chrome',headless:false})
  try {
    const page = await browser.newPage({viewport:{width:1280,height:720}})
    const requests = [], errors = []
    page.on('pageerror',e=>errors.push(e.message))
    page.on('request',req=>{
      const file=decodeURIComponent(new URL(req.url()).pathname.split('/').pop())
      if (file.endsWith('.glb')) requests.push(file)
    })
    function hold(pattern) {
      let release, arrived
      const waiting = new Promise(resolve=>{release=resolve})
      const requested = new Promise(resolve=>{arrived=resolve})
      return {requested,release,route:page.route(pattern,async route=>{
        arrived()
        await waiting
        await route.continue()
      },{times:1})}
    }
    const screenshot = name=>page.screenshot({path:path.join(gallery,name+'.jpg'),quality:88})
    const opening = hold('**/overview.glb*')
    await opening.route
    await page.goto(url,{waitUntil:'domcontentloaded'})
    await opening.requested
    await page.locator('.campusDrawing img').waitFor()
    await page.waitForTimeout(950)
    await screenshot('首次加载')
    opening.release()
    await page.waitForFunction(()=>Boolean(window.campusTest),null,{timeout:90000})
    await page.evaluate(()=>campusTest.story.free({immediate:true}))
    await page.evaluate(()=>campusTest.features.open('一层休闲厅'))
    assert(requests.includes('reading-lounge.glb'))
    assert(!requests.includes('reading-library.glb'))
    const camera=()=>page.evaluate(()=>campusTest.camera.position.toArray())
    const previous=await camera()
    const library=hold('**/library-finish.glb*')
    await library.route
    await page.evaluate(()=>{window.pendingLibrary=campusTest.features.open('二层图书馆')})
    await library.requested
    await page.locator('#sceneTransition[data-kind=library]').waitFor()
    assert.deepEqual(await camera(),previous)
    await screenshot('图书馆载入中')
    await page.evaluate(()=>campusTest.features.open('三层篮球场'))
    library.release()
    await page.evaluate(()=>window.pendingLibrary)
    assert.equal(await page.evaluate(()=>campusTest.features.current),'三层篮球场')
    for (const [room,id] of [['计算机房','001'],['工业互联网实训室','005']]) {
      await page.evaluate(name=>campusTest.openRoom(name),room)
      await page.waitForFunction(name=>campusTest.state.room===name,room)
      assert(requests.includes('interior-ZHC-'+id+'-study.glb'))
      await page.evaluate(()=>document.body.classList.add('clean'))
      await page.waitForTimeout(1300)
      await screenshot('实时修改后-'+room)
      await page.evaluate(()=>document.body.classList.remove('clean'))
    }
    assert(!requests.includes('室内结构.glb'))
    assert.deepEqual(errors,[])
    fs.writeFileSync(evidence,JSON.stringify({chrome:browser.version(),firstFloorIsolated:true,
      pendingCameraHeld:true,lastSelectionWon:true,rooms:['计算机房','工业互联网实训室'],requests,errors},null,2))
  } finally {await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1})
