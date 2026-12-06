// Run against a local Phase13 build with playwright-core and Chrome.
const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const path=require('node:path')
const output=path.join(__dirname,'..','核验','建筑讲解')

async function main(){
 const url=new URL(process.argv[2])
 if(!['localhost','127.0.0.1','[::1]'].includes(url.hostname))throw Error('请使用独立本机测试站点。')
 await fs.mkdir(output,{recursive:true})
 const browser=await chromium.launch({channel:'chrome',headless:false,args:['--enable-gpu','--ignore-gpu-blocklist','--disable-renderer-backgrounding','--disable-background-timer-throttling']})
 const report={buildings:[],questions:[],shots:[],errors:[]}
 try{
  const p=await browser.newPage({viewport:{width:1024,height:640}})
  p.on('pageerror',e=>report.errors.push(e.message))
  await p.goto(url.href)
  if(await p.locator('#enter').count())await p.goto(new URL('campus.html',url).href)
  await p.waitForFunction(()=>window.campusTest,null,{timeout:120000})
  report.buildings=await p.evaluate(()=>{
   const c=campusTest
   return c.buildings.filter(b=>b.id.startsWith('ZHC')).map(b=>{
    const pose=c.facade(b)
    c.camera.position.fromArray(pose[0]);c.camera.lookAt(...pose[1]);c.camera.updateMatrixWorld(true)
    c.records.scan()
    return {id:b.id,name:b.name,detected:c.records.target?.id}
   })
  })
  for(const row of report.buildings)assert.equal(row.detected,row.id)
  if(await p.locator('#skipBoot').isVisible())await p.click('#skipBoot')
  await p.click('#startStory');await p.waitForFunction(()=>campusTest.story.model.screen==='story')
  async function chapter(index){
   await p.click('#contents');await p.locator('#chapterList button').nth(index).click()
   await p.waitForFunction(i=>campusTest.story.model.index===i&&campusTest.story.model.playing,index)
  }
  // Advance at normal speed, including network fetches, crossfades and new AAC playback.
  for(const [chapterIndex,timeLimit] of [[3,100000],[4,85000],[5,65000]]){
   await chapter(chapterIndex)
   const shots=await p.evaluate(async i=>(await(await fetch('story.json')).json()).chapters[i].shots,chapterIndex)
   for(const [index,shot] of shots.entries()){
    await p.waitForFunction(([i,j,id])=>{
     const m=campusTest.story.model,v=campusTest.story.voice.player
     return m.index===i&&m.shot===j&&v.currentSrc.endsWith('/'+id+'.m4a')&&v.currentTime>1
    },[chapterIndex,index,shot.voiceId],{timeout:timeLimit})
    const state=await p.evaluate(()=>({
     label:document.getElementById('locator').textContent,
     caption:document.getElementById('narration').textContent,
     pins:[...document.querySelectorAll('.hotspot:not([hidden])')].map(p=>p.dataset.placeId),
     audio:campusTest.story.voice.player.currentSrc.split('/').pop(),
     currentTime:campusTest.story.voice.player.currentTime
    }))
    assert(state.pins.every(id=>id===shot.placeId))
    assert(state.caption,'字幕为空')
    report.shots.push({chapterIndex,index,buildingId:shot.placeId,...state})
    if(chapterIndex===3&&index<2)await p.screenshot({path:path.join(output,index?'修正后-厥文楼长檐.jpg':'修正后-思危楼活动厅.jpg'),quality:90})
   }
  }
  await chapter(3)
  await p.click('#storyWalk');await p.waitForFunction(()=>campusTest.state.sensor)
  await p.click('#scan');assert((await p.locator('#identified').innerText()).includes('思危楼'))
  await p.click('#listenPlace')
  await p.waitForFunction(()=>campusTest.story.voice.player.currentSrc.endsWith('place-ZHC-002.m4a')&&campusTest.story.voice.player.currentTime>.2)
  await p.locator('#askFree').click({force:true})
  for(const [query,must,absent] of [
   ['思危楼每层有什么','学生活动中心','图书馆'],
   ['思诚楼篮球场','学生活动中心','三层是篮球场'],
   ['如如楼','二层是图书馆','思危楼'],
   ['厥文楼每层有什么','三层是篮球场','思危楼'],
   ['思危楼和厥文楼有什么区别','学生文体中心','如如楼']
  ]){
   await p.fill('#askText',query);await p.locator('#askForm button').click()
   const answer=await p.locator('#answer').innerText()
   assert(answer.includes(must)&&!answer.includes(absent));report.questions.push({query,answer})
  }
  report.routeLength=await p.evaluate(()=>campusTest.net.path('思危楼','厥文楼').size)
  assert(report.routeLength>0);assert.deepEqual(report.errors,[])
  await fs.writeFile(path.join(output,'浏览器回归.json'),JSON.stringify(report,null,2))
  console.log('通过',report.buildings.length,'处模型辨认、',report.shots.length,'处分镜、',report.questions.length,'个楼宇问答')
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
