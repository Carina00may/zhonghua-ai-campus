const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs')
const out=path.resolve(__dirname,'..')
;(async()=>{const b=await chromium.launch({channel:'chrome',headless:false,args:['--enable-gpu','--ignore-gpu-blocklist']})
try{const p=await b.newPage({viewport:{width:1440,height:810}});p.on('pageerror',console.error);await p.goto(process.argv[2]);await p.waitForFunction(()=>window.campusTest,null,{timeout:120000});if(await p.locator('#skipBoot').isVisible())await p.click('#skipBoot');await p.click('#freeExplore');await p.click('#featureMenu');await p.locator('#actions').getByText('厥文楼三层探索').click()
 const report={}
 for(const n of ['首层平切','二层平切','三层平切','完整建筑']){
  await p.locator('#actions').getByText(n,{exact:true}).click()
  await p.waitForTimeout(600);report[n]=await p.evaluate(()=>[campusTest.juewenBottom.constant,campusTest.juewenPlane.constant])
  if(n!=='完整建筑'){await p.keyboard.press('h');await p.screenshot({path:path.join(out,'展示','实机_'+n+'.jpg'),quality:91});await p.keyboard.press('h')}
 }
 assert.deepEqual(report['完整建筑'],[2000,2000])
 await p.click('#featureMenu');await p.locator('#actions').getByText('泛舟朱雀',{exact:true}).click();await p.locator('#actions').getByText('开始水上巡游',{exact:true}).click()
 const results=await p.evaluate(()=>new Promise(done=>{
  const c=campusTest,start=performance.now(),sphere={center:c.camera.position.clone(),radius:.24,intersectsBox(b){return b.distanceToPoint(this.center)<=this.radius}}
  let frames=0,hits=0,low=Infinity,high=-Infinity;const path=[]
  function tick(now){
   if(c.features.current!=='水上巡游'){done({frames,seconds:(now-start)/1000,hits,low,high,path,end:c.features.current});return}
   frames++
   if(frames%6===0){
    sphere.center.copy(c.camera.position);if(c.space.wall.some(b=>b.intersectsSphere(sphere)))hits++
    low=Math.min(low,c.camera.position.y+.96);high=Math.max(high,c.camera.position.y+.96)
    if(frames%120===0)path.push(c.camera.position.toArray())
   }requestAnimationFrame(tick)
  }requestAnimationFrame(tick)
 }))
 fs.writeFileSync(path.join(out,'核验/巡游终点与分层平切.json'),JSON.stringify({cuts:report,cruise:results},null,2))
 assert.equal(results.end,'赛艇码头');assert.equal(results.hits,0);assert(results.low>1)
 console.log('PASS',results.frames,results.seconds)
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})
