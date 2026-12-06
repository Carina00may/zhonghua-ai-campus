const {chromium}=require('playwright-core')
const path=require('node:path')
async function capture(url, name) {
  const browser=await chromium.launch({channel:'chrome',headless:false,args:['--enable-gpu','--ignore-gpu-blocklist']})
  try {
    const page=await browser.newPage({viewport:{width:1440,height:810},deviceScaleFactor:1})
    await page.goto(url)
    await page.waitForFunction(()=>window.campusTest,null,{timeout:120000})
    if(await page.locator('#skipBoot').isVisible())await page.click('#skipBoot')
    await page.click('#freeExplore');await page.keyboard.press('h')
    await page.evaluate(()=>{
      const c=campusTest;c.quality('mid');c.state.flight=null;c.orbit.enabled=false
      campusEnvironment.update({hour:10.5,weather:'晴天',season:'夏季'})
      c.camera.position.set(-65,4.2,134.5)
      c.camera.lookAt(-76.7,2.7,118.9);c.camera.fov=42;c.camera.updateProjectionMatrix()
    })
    await page.waitForTimeout(1400)
    await page.screenshot({path:path.join(__dirname,'../展示',name+'.jpg'),quality:94})
  } finally {await browser.close()}
}
;(async()=>{
  await capture(process.argv[2],'起孟楼西南幕墙 · 修改前')
  await capture(process.argv[3],'起孟楼西南幕墙 · 修改后')
})().catch(e=>{console.error(e);process.exitCode=1})
