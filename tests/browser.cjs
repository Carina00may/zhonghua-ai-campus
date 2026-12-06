const {chromium,webkit,firefox}=require('playwright-core')
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path')
const out=path.resolve(__dirname,'../核验/Phase14'),origin=process.argv[2]||'http://127.0.0.1:59524'
fs.mkdirSync(out,{recursive:true})
async function suite(engine,name,viewport,touch){
 const browser=await engine.launch(engine===chromium?{channel:'chrome'}:{})
 const ctx=await browser.newContext({viewport,hasTouch:touch})
 const page=await ctx.newPage(),errors=[],failed=[],requests=[]
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()))
 page.on('response',r=>{if(r.status()>=400)failed.push([r.url(),r.status()])})
 try{
  const t=Date.now()
  await page.goto(origin)
  await page.locator('#enter').waitFor()
  const first=Date.now()-t
  assert(!requests.some(s=>s.endsWith('.glb')))
  await page.screenshot({path:path.join(out,name+'-首页.jpg'),type:'jpeg',quality:78})
  await page.getByRole('link',{name:'校园参访'}).click()
  await page.getByRole('button',{name:'下次再来参观'}).click()
  await page.waitForURL('**/lite.html')
  await page.getByLabel('建筑目录').selectOption('ZHC-002')
  await page.waitForFunction(()=>document.getElementById('title').textContent==='思危楼')
  await page.getByRole('link',{name:'阅读邀请函'}).click()
  await page.getByRole('button',{name:'我想实地参观学校'}).click()
  const f=page.locator('#visitForm')
  await f.locator('[name=name]').fill('虚构测试')
  await f.locator('[name=phone]').fill('13800000000')
  await f.locator('[name=count]').selectOption('5')
  assert.equal(await page.locator('#extra').isVisible(),false)
  await f.locator('[name=count]').selectOption('6');await f.locator('[name=actual]').fill('6')
  const day=await f.locator('[name=visit_date]').getAttribute('min')
  await f.locator('[name=visit_date]').fill(day)
  await f.locator('[name=slot]').fill('16:37')
  await f.locator('[name=consent]').check()
  await page.screenshot({path:path.join(out,name+'-表单.jpg'),type:'jpeg',quality:76,fullPage:true})
  // Commit once, then drop that HTTP response. Retry from the same in-memory form.
  let committed
  await page.route('**/api/visits',async route=>{const res=await route.fetch();assert.equal(res.status(),201);committed=(await res.json()).id;await route.abort('failed')},{times:1})
  await f.locator('#submit').click()
  await page.waitForFunction(()=>document.getElementById('error').textContent.includes('中断'))
  assert.equal(await f.locator('[name=name]').inputValue(),'虚构测试')
  assert.equal(await page.locator('#success').isVisible(),false)
  await f.locator('#submit').click();await page.locator('#success').waitFor();assert.equal(await page.locator('#promise').innerText(),'24小时内会有招生办老师联系您，请保持联系！')
  assert((await page.locator('#receipt').innerText()).includes(committed))
  await page.locator('#explore').click();await page.waitForURL('**/lite.html');await page.locator('#audio[src]').waitFor()
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false)
  assert.equal(errors.length,0,JSON.stringify(errors))
  return {name,engine:browser.version(),width:viewport.width,height:viewport.height,firstOperableMs:first,jsErrors:errors,failedHTTP:failed,result:'passed'}
 }finally{await browser.close()}
}
;(async()=>{
 const result=[]
 for(const spec of [[chromium,'Chrome-桌面',{width:1360,height:800},false],[chromium,'Chrome-手机视口',{width:390,height:844},true],[webkit,'WebKit-平板视口',{width:820,height:1180},true],[webkit,'WebKit-手机竖屏',{width:390,height:844},true],[webkit,'WebKit-手机横屏',{width:844,height:390},true],[chromium,'Chrome-平板横屏',{width:1180,height:820},true],[firefox,'Firefox-桌面',{width:1280,height:760},false]]){
  try{result.push(await suite(...spec))}catch(e){result.push({name:spec[1],result:'failed',error:String(e)})}
  fs.writeFileSync(path.join(out,'浏览器回归.json'),JSON.stringify(result,null,2));console.log(spec[1],result.at(-1).result,result.at(-1).error||'')
 }
 if(result.some(r=>r.result!=='passed'))process.exitCode=1
})()
