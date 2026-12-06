const fs = require('node:fs')
const path = require('node:path')
const {webkit,firefox,chromium,devices}=require('playwright-core')
const root=path.resolve(__dirname,'..')
async function check(label,engine,options,context) {
  const errors=[],failed=[]
  const result={label,errors,failed}
  let browser
  try {
    browser=await engine.launch(options)
    result.engine=browser.version()
    const page=await browser.newPage(context)
    page.on('pageerror',e=>errors.push(e.message))
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,220))})
    page.on('response',r=>{if(r.status()>=400)failed.push([r.url().split('/').pop(),r.status()])})
    const start=Date.now()
    await page.goto(process.argv[2],{timeout:35000})
    await page.waitForFunction(()=>!!window.campusTest||location.pathname.endsWith('lite.html'),null,{timeout:60000})
    result.ms=Date.now()-start
    result.mode=await page.evaluate(()=>window.campusTest?'3D':'light')
    if(result.mode==='3D') {
      result.inside=await page.evaluate(async()=>{
        const c=campusTest
        await c.loadTheatre();await c.features.ensure()
        const ctx=c.renderer.getContext()
        return {webgl:ctx.getParameter(ctx.VERSION),contextLost:ctx.isContextLost(),
          loadedDistricts:[...c.districts.keys()],meshes:c.renderer.info.memory.geometries,
          frames:c.renderer.info.render.frame}
      })
    }
    result.page=page.url().split('/').pop()
  } catch(e) {result.failure=String(e.message).slice(0,600)}
  finally{if(browser)await browser.close()}
  console.log(label,result.mode,result.failure||'')
  return result
}
(async()=>{
  const cases=[
    ['WebKit / iPhone 13 视口模拟',webkit,{headless:false},devices['iPhone 13']],
    ['Firefox / Mac 桌面',firefox,{headless:false},{viewport:{width:1100,height:700}}],
    ['Chrome / Pixel 7 视口模拟',chromium,{channel:'chrome',headless:false,args:['--enable-gpu','--ignore-gpu-blocklist']},devices['Pixel 7']]
  ]
  const results=[]
  for(const args of cases) {
    results.push(await check(...args))
    fs.writeFileSync(path.join(root,'核验','第十三阶段解码兼容.json'),JSON.stringify(results,null,2))
  }
})().catch(e=>{console.error(e);process.exitCode=1})
