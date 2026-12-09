const fs = require('node:fs')
const path = require('node:path')
const { chromium } = require('../脚本/node_modules/playwright-core')

async function capture() {
  const [base, series, destination] = process.argv.slice(2)
  const root = path.resolve(__dirname, '..')
  const poses = JSON.parse(fs.readFileSync(path.join(root, '核验/Phase17/机位.json')))
  const browser = await chromium.launch({channel: 'chrome', headless: false})
  const errors = []
  try {
    const page = await browser.newPage({viewport: {width: 1280, height: 720}, deviceScaleFactor: 1})
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(new URL('campus.html#free', base).href)
    await page.waitForFunction(() => window.campusTest, null, {timeout: 90000})
    await page.selectOption('#quality', 'high', {force: true})
    for (const [name, pose] of Object.entries(poses)) {
      await page.evaluate(async ({name, pose}) => {
        const c = window.campusTest
        c.story.free({immediate: true})
        document.body.classList.add('clean')
        campusEnvironment.update({season: '春季', hour: 11, weather: '晴天'})
        const [eye, target, fieldOfView] = pose
        const floors = {'图书馆静音舱': '二层图书馆', '休闲厅': '一层休闲厅', '篮球场': '三层篮球场'}
        const ids = {'泳池': 'ZHC-003', '炎培楼屋面': 'ZHC-005', '厥文楼屋面': 'ZHC-004'}
        await c.ensureWalk(c.camera.position.clone().fromArray(target))
        if (floors[name]) await c.features.open(floors[name])
        else if (ids[name]) await c.ensureRoom(ids[name])
        if (name === '运动场') await c.ensureWalk(c.camera.position.clone().fromArray(eye))
        c.state.flight = null
        c.orbit.enabled = false
        c.camera.position.fromArray(eye)
        c.orbit.target.fromArray(target)
        c.camera.lookAt(...target)
        c.camera.fov = fieldOfView
        c.camera.updateProjectionMatrix()
      }, {name, pose})
      await page.waitForTimeout(2300)
      await page.screenshot({path: path.join(destination, series + '-' + name + '.jpg'), quality: 92})
    }
    if (errors.length) throw Error(errors.join('\n'))
  } finally {
    await browser.close()
  }
}
capture().catch(error => { console.error(error); process.exitCode = 1 })
