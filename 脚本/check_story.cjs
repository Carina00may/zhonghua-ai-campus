const {chromium}=require('playwright-core'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const out=process.env.CAMPUS_TEST_OUTPUT||path.resolve(__dirname,'../核验/Phase15');fs.mkdirSync(out,{recursive:true})
const pack=(name,data)=>fs.writeFileSync(path.join(out,name),JSON.stringify(data,null,2))
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:false,args:['--enable-gpu','--ignore-gpu-blocklist']})
 try{
  const p=await b.newPage({viewport:{width:1280,height:720}}),errors=[],requests=[],checks=[]
  p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});p.on('request',r=>requests.push(r.url()))
  await p.goto(process.argv[2]);await p.waitForFunction(()=>window.campusTest,null,{timeout:120000})
  const clearance=await p.evaluate(async()=>{
   const c=campusTest,config=await(await fetch('story.json')).json();await c.loadTheatre();await Promise.all(['ZHC-001','ZHC-002','ZHC-003','ZHC-005','ZHC-008'].map(k=>c.rooms7.ensure(k)))
   const results=[]
   for(const shot of [config.opening,...config.chapters.flatMap(ch=>ch.shots)]){
    const start=c.camera.position.clone().fromArray(shot.start[0]),end=start.clone().fromArray(shot.end[0])
    const steps=Math.max(3,Math.ceil(start.distanceTo(end)/.08)),hit=[],furniture=[]
    for(let i=0;i<=steps;i++){
     const pos=start.clone().lerp(end,i/steps)
     // World-space BVHs used by the actual walking system. The camera near plane is .22 m.
     if(c.space.wall.some(b=>b.intersectsSphere({center:pos,radius:.30,intersectsBox:box=>box.distanceToPoint(pos)<=.30})))hit.push(i)
     if(c.space.furniture(pos.x,pos.z,pos.y-1.64))furniture.push(i)
    }
    results.push({shot:shot.label,steps:steps+1,radius:.30,hits:hit,blockedByRoomOrFurniture:furniture})
   }return results
  })
  pack('镜头净空.json',clearance)
  assert(clearance.every(v=>!v.hits.length&&!v.blockedByRoomOrFurniture.length),'镜头净空不通过')
  // Use the ordinary UI for every transition and the camera API for measurement only.
  if(await p.locator('#skipBoot').isVisible())await p.click('#skipBoot');await p.click('#freeExplore');await p.click('#settings');await p.selectOption('#season','冬季');await p.selectOption('#light','中雨');await p.locator('#hour').fill('20');await p.click('#settings')
  const env=await p.evaluate(()=>campusEnvironment.getState())
  await p.click('#journeyHome');if(await p.locator('#skipBoot').isVisible())await p.click('#skipBoot');await p.click('#startStory')
  await p.waitForFunction(()=>campusTest.story.model.screen==='story')
  for(const i of [6,1,3,2,4,5,0]){
   await p.click('#contents');await p.locator('#chapterList button').nth(i).click()
   await p.waitForFunction(i=>campusTest.story.model.index===i&&campusTest.story.model.playing,i)
   checks.push('目录重入 '+i)
  }
  await p.click('#nextStory');await p.waitForFunction(()=>campusTest.story.model.index===1);await p.click('#prevStory');await p.waitForFunction(()=>campusTest.story.model.index===0)
  const scriptedEye=await p.evaluate(()=>campusTest.camera.position.toArray());await p.mouse.move(600,310);await p.mouse.down();await p.mouse.move(670,329,{steps:18});await p.mouse.up();assert(await p.evaluate(()=>campusTest.story.model.observing));assert.notDeepEqual(await p.evaluate(()=>campusTest.camera.position.toArray()),scriptedEye)
  await p.waitForTimeout(1800);const a=await p.evaluate(()=>campusTest.camera.position.toArray());await p.waitForTimeout(480);const d=await p.evaluate(()=>campusTest.camera.position.toArray());assert(Math.hypot(...d.map((n,i)=>n-a[i]))<.01);await p.click('#togglePlay')
  await p.click('#hideText');assert(!await p.isVisible('#chapterCopy'));await p.click('#hideText');assert(await p.isVisible('#chapterCopy'))
  await p.click('#pure');assert(!await p.isVisible('#journey'));await p.keyboard.press('h');await p.click('#storySound')
  await p.locator('#scoreGain').fill('0.23');await p.locator('#airGain').fill('0.41');await p.click('#muteStory');assert.equal(await p.evaluate(()=>campusEnvironment.getState().bgm),0)
  await p.click('#muteStory');assert.equal(await p.evaluate(()=>campusEnvironment.getState().bgm),.23)
  await p.click('#storySound');await p.click('#quitStory');assert.deepEqual(await p.evaluate(()=>campusEnvironment.getState()),env)
  checks.push('上一章与跳过','手动接管后镜头停留','字幕与净览','双通道静音与恢复','退出故事后环境复原')
  for(const [alias,name] of [['倬云楼','元培楼'],['思诚楼','思危楼'],['如是楼','起孟楼'],['如如楼','厥文楼']]){
   await p.click('#catalog');await p.fill('#search',alias);await p.press('#search','Enter');assert.equal(await p.locator('#name').innerText(),name)
  }
  await p.click('[data-mode="art"]');await p.click('[data-mode="route"]');await p.click('[data-mode="film"]');await p.click('#filmStory');if(await p.locator('#skipBoot').isVisible())await p.click('#skipBoot');await p.click('#startStory')
  await p.click('#contents');await p.locator('#chapterList button').last().click();await p.waitForFunction(()=>campusTest.story.model.index===6);await p.click('#nextStory');await p.click('#letterSound')
  assert.equal(await p.locator('[data-visit-endpoint]').count(),0)
  const dl=p.waitForEvent('download');await p.click('#saveLetter');await (await dl).saveAs(path.join(out,'来自未来的一封邀请函.png'))
  assert.equal(await p.evaluate(()=>campusEnvironment.getState().audio),false)
  await p.click('#letterFree');await p.waitForFunction(()=>document.body.dataset.journey==='free')
  checks.push('四个旧称检索','建筑艺术、路线和电影入口','邀请函静音、保存与下次再来')
  await p.setViewportSize({width:390,height:844});await p.click('#journeyHome');if(await p.locator('#skipBoot').isVisible())await p.click('#skipBoot');await p.click('#startStory')
  assert(await p.locator('#nextStory').isVisible());await p.click('#contents');await p.locator('#chapterList button').last().click();await p.waitForFunction(()=>campusTest.story.model.index===6);await p.click('#nextStory')
  await p.waitForFunction(()=>document.body.dataset.journey==='free');checks.push('窄视口章节切换与邀请函免重复提醒')
  const origin=new URL(process.argv[2]).origin
  assert(requests.every(url=>url.startsWith(origin+'/')||url.startsWith('data:')||url.startsWith('blob:')))
  const campusFiles=requests.filter(s=>/\/(site|plaza|west|field|teaching|planting)\.glb$/.test(s))
  assert(campusFiles.some(s=>s.endsWith('/site.glb')))
  pack('交互回归.json',{checks,regionalRequests:campusFiles.map(s=>s.split('/').pop()),errors});assert.equal(errors.length,0)
  console.log('PASS',checks.length,'interaction checks')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
