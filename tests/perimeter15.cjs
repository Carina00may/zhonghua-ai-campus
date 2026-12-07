const {chromium}=require('../脚本/node_modules/playwright-core')
const fs=require('node:fs'),path=require('node:path')
const root=path.join(__dirname,'..'),out=path.join(root,'图集/Phase15')
fs.mkdirSync(out,{recursive:true})
const views=[
 ['鸟瞰',[396,348,446],[-13,1,7],43],
 ['校门',[95,5.8,168],[69,1.55,152],44],
 ['转角',[213,2.2,104],[211,1.0,95],54],
 ['外围道路',[-139,2.1,81],[-160,1.55,62],50],
]
async function capture(){
 const b=await chromium.launch({channel:'chrome',headless:false})
 const p=await b.newPage({viewport:{width:1440,height:900}})
 try{
  await p.goto(process.argv[2]);await p.waitForFunction(()=>window.campusTest,null,{timeout:120000})
  await p.keyboard.press('h')
  for(const [name,eye,at,fov] of views){
   await p.evaluate(async({eye,at,fov})=>{
    const c=campusTest;c.state.flight=null;c.orbit.enabled=false;c.camera.position.fromArray(eye);c.orbit.target.fromArray(at);c.camera.lookAt(...at);c.camera.fov=fov;c.camera.updateProjectionMatrix()
    if(eye[1]<20)await c.ensureWalk(c.camera.position)
    campusEnvironment.update({hour:11.5,weather:'晴天'})
   },{eye,at,fov})
   await p.waitForTimeout(1500)
   await p.screenshot({path:path.join(out,name+'.jpg'),quality:90})
  }
 }finally{await b.close()}
}
capture().catch(e=>{console.error(e);process.exitCode=1})
