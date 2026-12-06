const { chromium } = require('playwright-core')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

async function run() {
  const url = process.argv[2]
  const browser = await chromium.launch({channel:'chrome', headless:false, args:['--enable-gpu','--ignore-gpu-blocklist']})
  const ctx = await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2})
  const page = await ctx.newPage()
  const errors = [], requests = []
  page.on('pageerror',error => errors.push(error.message))
  page.on('response',response => { if (response.status() >= 400) errors.push(response.url()) })
  page.on('request',request => requests.push(request.url()))
  try {
    await page.goto(url)
    await page.locator('#enter').tap()
    await page.waitForFunction(() => window.campusTest,null,{timeout:120000})
    if (await page.locator('#skipBoot').isVisible()) await page.locator('#skipBoot').tap()
    await page.locator('#freeExplore').tap()
    const camera = () => page.evaluate(() => campusTest.camera.position.toArray())
    const cdp = await ctx.newCDPSession(page)
    const touch = (type,touchPoints) => cdp.send('Input.dispatchTouchEvent',{type,touchPoints})
    const move = async points => { await touch('touchMove',points); await page.waitForTimeout(24) }
    const before = await camera()
    await touch('touchStart',[{x:160,y:400}])
    for(let x=170;x<=240;x+=10) await move([{x,y:400}])
    await touch('touchEnd',[])
    const after = await camera()
    assert(Math.hypot(...after.map((n,i) => n-before[i]))>.05)
    const distance = () => page.evaluate(() => campusTest.camera.position.distanceTo(campusTest.orbit.target))
    const radius = await distance()
    await touch('touchStart',[{x:140,y:400,id:1},{x:230,y:400,id:2}])
    for(let d=5;d<=50;d+=5) await move([{x:140-d,y:400,id:1},{x:230+d,y:400,id:2}])
    await touch('touchEnd',[])
    await page.waitForTimeout(200)
    assert(Math.abs(await distance()-radius)>.5)
    await page.setViewportSize({width:844,height:390})
    await page.locator('header .visitLink').tap()
    await page.locator('#apply').tap()
    await page.waitForFunction(() => document.querySelector('#availability').textContent.includes('尚未开放'))
    assert.equal(await page.locator('#visitForm').isVisible(),false)
    assert(!requests.some(value => new URL(value).pathname.includes('/api/')))
    const outside = requests.filter(value => !value.startsWith(url) && /^https?:/.test(value))
    assert.deepEqual(outside,[])
    assert.deepEqual(errors,[])
    const report = {model:'macOS Chrome 触控模拟',subpath:new URL(url).pathname,rotation:true,pinch:true,
      orientation:true,staticCollectionClosed:true,sharedTextures:[...new Set(requests.filter(s=>s.includes('/texture-')).map(s=>s.split('/').pop()))],errors}
    assert(report.sharedTextures.length===3)
    fs.writeFileSync(path.join(__dirname,'../核验/Phase14/静态子路径与触控.json'),JSON.stringify(report,null,2))
  } finally { await browser.close() }
}
run().catch(err=>{console.error(err);process.exitCode=1})
