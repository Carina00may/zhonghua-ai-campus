const { chromium } = require('../脚本/node_modules/playwright-core')
const assert = require('node:assert/strict')
const crypto = require('node:crypto')
const fs = require('node:fs')
const path = require('node:path')

async function review() {
  const [base, output, screenshot] = process.argv.slice(2)
  const root = new URL(base)
  const browser = await chromium.launch({ channel: 'chrome', headless: false,
    ...(process.env.CAMPUS_TEST_PROXY ? {proxy: {server: process.env.CAMPUS_TEST_PROXY}} : {}) })
  const errors = [], failures = [], apiRequests = [], visits = [], audio = {}, hashes = {}
  try {
    const page = await browser.newPage({ viewport: {width: 1280, height: 720} })
    page.on('pageerror', error => errors.push(error.message))
    page.on('response', response => { if (response.status() >= 400) failures.push([response.status(), response.url()]) })
    page.on('request', request => { if (new URL(request.url()).pathname.includes('/api/')) apiRequests.push(request.url()) })
    await page.goto(new URL('campus.html#free', root).href, {waitUntil: 'domcontentloaded',timeout:120000})
    await page.waitForFunction(() => window.campusTest, null, {timeout:150000})
    for (const room of ['阶梯教室','工业互联网实训室','炎培楼二层回廊','炎培楼中庭']) {
      await page.evaluate(name => campusTest.openRoom(name), room)
      await page.waitForFunction(name => campusTest.state.room === name, room)
      visits.push(room)
    }
    await page.waitForTimeout(1800)
    assert.equal(await page.evaluate(() => campusTest.renderer.getContext().isContextLost()),false)
    await page.screenshot({path:screenshot,quality:90})
    await page.evaluate(async () => {
      for (const feature of ['一层休闲厅','三层篮球场','赛艇码头']) await campusTest.features.open(feature)
      for (const room of ['游泳馆池厅','观众厅']) await campusTest.openRoom(room)
      await campusTest.story.go(1)
    })
    for (const id of ['learning','place-ZHC-001','place-ZHC-005']) {
      audio[id] = await page.evaluate(async id => {
        const v = (await (await fetch('voice.json')).json())[id]
        const ctx = new AudioContext()
        try {
          const clip = await ctx.decodeAudioData(await (await fetch(v.file)).arrayBuffer())
          return {duration:clip.duration,subtitleEnd:v.cues.at(-1).end,voice:v.dictionary}
        } finally { await ctx.close() }
      }, id)
      assert(audio[id].duration + .1 >= audio[id].subtitleEnd)
    }
    const assets = ['campus.html','boot3d.js','preview.js','journey.css','overview.glb','teaching.glb','yanpei-shell.glb',
      'interior-ZHC-001.glb','interior-ZHC-005.glb','interior-ZHC-005-study.glb','校园路网.json','机位与室内照明.json','visit-registration.json','voice.json']
    for (const name of assets) {
      const local = crypto.createHash('sha256').update(fs.readFileSync(path.join('docs', name))).digest('hex')
      const digest = await page.evaluate(async file => {
        const res = await fetch(file)
        if (!res.ok) throw Error(res.status+' '+file)
        const bytes = await crypto.subtle.digest('SHA-256',await res.arrayBuffer())
        return Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2,'0')).join('')
      }, name)
      assert.equal(digest, local, name)
      hashes[name] = digest
    }
    await page.goto(new URL('lite.html', root).href)
    await page.locator('#buildings').selectOption('ZHC-005')
    await page.locator('#view').evaluate(img => img.decode())
    assert.equal(await page.locator('#title').innerText(),'炎培楼')
    await page.getByRole('link',{name:'校园参访'}).click()
    await page.locator('#apply').click()
    await page.waitForFunction(() => document.querySelector('#availability').textContent.includes('尚未开放'))
    assert.equal(await page.locator('#visitForm').isVisible(),false)
    assert.deepEqual(apiRequests,[]); assert.deepEqual(errors,[]); assert.deepEqual(failures,[])
    fs.writeFileSync(output, JSON.stringify({url:root.href,browser:browser.version(),visits,audio,hashes,priorFeatures:['一层休闲厅','三层篮球场','赛艇码头','游泳馆池厅','观众厅','故事第二章'],lite:true,invitation:true,apiRequests,errors,failures},null,2)+'\n')
  } finally {await browser.close()}
}
review().catch(error => {console.error(error); process.exitCode = 1})
