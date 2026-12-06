// Generate the 2D tour's illustrations from the currently deployed WebGL assets and poses.
const {chromium}=require('playwright-core')
const fs=require('node:fs/promises')
const path=require('node:path')
const output=path.join(__dirname,'..','实时','gallery')
async function capture(){
 const url=new URL(process.argv[2])
 if(!['localhost','127.0.0.1','[::1]'].includes(url.hostname))throw Error('请使用本机测试站。')
 const browser=await chromium.launch({channel:'chrome',headless:false,args:['--enable-gpu','--ignore-gpu-blocklist','--disable-renderer-backgrounding']})
 try{
  const p=await browser.newPage({viewport:{width:960,height:600}})
  await p.goto(new URL('campus.html',url).href)
  await p.waitForFunction(()=>window.campusTest,null,{timeout:120000})
  await p.evaluate(async()=>{
   const c=campusTest;c.story.free();await c.loadTheatre();await c.features.ensure()
   c.quality('high');c.renderer.setPixelRatio(1)
  })
  const chapters=await p.evaluate(async()=>(await(await fetch('story.json')).json()).chapters)
  async function image(file,pair,fov){
   await p.evaluate(({pair,fov})=>{
    const c=campusTest
    c.story.model.playing=false
    c.orbit.enabled=false
    c.camera.position.fromArray(pair[0]);c.camera.lookAt(...pair[1]);c.camera.fov=fov;c.camera.updateProjectionMatrix()
   },{pair,fov})
   // Give streamed props, shadow maps and interior lighting time to settle at the new eye.
   await p.waitForTimeout(800)
   const pixels=await p.evaluate(()=>{
    const c=campusTest;c.renderer.render(c.scene,c.camera)
    return c.renderer.domElement.toDataURL('image/jpeg',.82).split(',')[1]
   })
   await fs.writeFile(path.join(output,file+'.jpg'),Buffer.from(pixels,'base64'))
  }
  for(const [i,ch] of chapters.entries()){
   await p.evaluate(i=>campusTest.story.go(i),i)
   const shots=ch.shots[0].voiceId?ch.shots:[ch.id==='farewell'?ch.shots.at(-1):ch.shots[0]]
   if(ch.id==='farewell')await p.evaluate(h=>campusEnvironment.update({hour:h}),ch.endHour)
   for(const shot of shots)await image(shot.voiceId||'chapter-'+ch.id,shot.start,shot.fov)
  }
  await p.evaluate(()=>{campusTest.story.free();campusEnvironment.update({hour:13,weather:'晴天'})})
  const exteriors=await p.evaluate(()=>campusTest.buildings.map(b=>({
   id:b.id,pair:b.id==='RIVER'?campusTest.features.views['赛艇码头']:campusTest.facade(b)
  })))
  for(const {id,pair} of exteriors)await image('place-'+id,pair,50)
  console.log('已输出按地点及分镜编号的实时画面。')
 }finally{await browser.close()}
}
capture().catch(e=>{console.error(e);process.exitCode=1})
