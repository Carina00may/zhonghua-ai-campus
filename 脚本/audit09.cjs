const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('assert/strict'),os=require('os')
const out=path.resolve(__dirname,'..'),save=(name,v)=>fs.writeFileSync(path.join(out,'核验',name),JSON.stringify(v,null,2))
;(async()=>{const browser=await chromium.launch({channel:'chrome',headless:false,args:['--enable-gpu','--ignore-gpu-blocklist','--disable-renderer-backgrounding']})
try{
 const p=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1}),errors=[],req=[],events=[]
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,600))});p.on('request',r=>req.push(r.url()))
 await p.goto(process.argv[2]);await p.waitForFunction(()=>window.campusTest,null,{timeout:120000})
 const wait=ms=>p.waitForTimeout(ms),click=s=>p.click(s),act=n=>p.locator('#actions').getByText(n,{exact:true}).click(),feature=n=>p.waitForFunction(n=>campusTest.features.current===n,n)
 const pic=n=>p.screenshot({path:path.join(out,'展示','验收_'+n+'.jpg'),quality:93})
 if(await p.locator('#skipBoot').isVisible())await click('#skipBoot');await click('#startStory');await p.waitForFunction(()=>campusTest.story.model.playing);await click('#inspect');await p.mouse.move(550,310);await p.mouse.down();await p.mouse.move(650,326,{steps:12});await p.mouse.up();await p.mouse.wheel(0,-250);await click('#quitStory')
 await click('#featureMenu');await act('厥文楼三层探索');await feature('完整建筑');await act('一层休闲厅');await feature('一层休闲厅');await act('窗边桌椅');await feature('窗边桌椅');await act('二层图书馆');await feature('二层图书馆');await act('在此步行');await p.waitForFunction(()=>campusTest.state.feet)
 const before=await p.evaluate(()=>campusTest.state.feet.toArray());await p.keyboard.down('w');await wait(450);await p.keyboard.up('w');const after=await p.evaluate(()=>campusTest.state.feet.toArray());assert(Math.hypot(...after.map((v,i)=>v-before[i]))>.15);events.push('大厅、家具、图书馆和实际键盘步行')
 await click('#featureMenu');await act('图书馆阅读时光');await act('窗边阅读席');await act('雨天');await act('环境音');await p.mouse.move(580,340);await p.mouse.down();await p.mouse.move(690,335,{steps:14});await p.mouse.up();await pic('阅读席');await act('三层篮球场');await act('篮架细部');await act('建筑剖面');await feature('纵剖面');await act('去顶');await act('完整建筑');await act('返回校园道路');await p.waitForFunction(()=>campusTest.state.feet);events.push('就座环顾、雨天环境音、球架和剖面复位')
 await p.click('#map [aria-label="朱雀河赛艇码头"]');await feature('赛艇码头');await act('查看赛艇');await act('开始水上巡游');await feature('水上巡游');await wait(1500);await act('暂停巡游');let pos=await p.evaluate(()=>campusTest.camera.position.toArray());await wait(360);assert.deepEqual(pos,await p.evaluate(()=>campusTest.camera.position.toArray()));await act('继续巡游');await act('回望艇尾');await act('日落');await wait(1600);await act('雨后河岸');await feature('雨后河岸');await act('返回校园道路');await p.waitForFunction(()=>campusTest.state.feet)
 for(let i=0;i<2;i++){await click('#featureMenu');await act('泛舟朱雀');await act('查看赛艇');await act('返回校园道路');await click('#featureMenu');await act('图书馆阅读时光');await act('一层休闲厅');await act('三层篮球场');await act('返回校园道路')}
 events.push('地图码头、设备、巡游暂停、回望、日落、雨岸和两轮重复进入退出')
 await click('#journeyHome');if(await p.locator('#skipBoot').isVisible())await click('#skipBoot');await click('#startStory');await click('#contents');await p.locator('#chapterList button').nth(3).click();await p.waitForFunction(()=>campusTest.story.model.index===3);await click('#places');await p.locator('#placePanel').getByText('朱雀河',{exact:true}).click();await p.locator('#placePanel').getByText('进入赛艇码头',{exact:true}).click();await feature('赛艇码头');await click('#togglePlay');await click('#contents');await p.locator('#chapterList button').nth(5).click();await p.waitForFunction(()=>campusTest.story.model.index===5);await click('#places');await p.locator('#placePanel').getByText('山峰剧场',{exact:true}).click();await p.locator('#placePanel').getByText('建筑剖面',{exact:true}).click();await p.waitForFunction(()=>campusTest.state.section==='纵向剖面');await click('#togglePlay');await click('#nextStory');await p.waitForFunction(()=>campusTest.story.model.index===6);await p.waitForFunction(()=>campusTest.story.model.screen==='letter',null,{timeout:65000});await pic('邀请函');await click('#letterFree');await click('#journeyHome');if(await p.locator('#skipBoot').isVisible())await click('#skipBoot');await click('#startStory');await p.waitForFunction(()=>campusTest.story.model.index===0&&campusTest.story.model.playing)
 events.push('故事热点、恢复播放、剧场原剖面、终章自然播放至邀请函、返回并重入故事')
 const geometry=await p.evaluate(async()=>{
  const c=campusTest,d=await(await fetch('特写机位.json')).json(),a=d.angle,cs=Math.cos(a),sn=Math.sin(a),v=(x,y,z)=>c.camera.position.clone().set(d.origin[0]+cs*x-sn*y,z,-d.origin[1]-sn*x-cs*y)
  const floors=[.18,4.2,8.65],results=[]
  for(const [i,name] of c.features.levels.entries()){
   const origin=c.camera.position.clone().fromArray(d.views[name][0]),feet=c.space.place(origin)
   results.push({name,support:feet?.y,expected:floors[i],clear:!!feet&&c.space.clear(feet.x,feet.z,feet.y)})
  }
  // Walk both stair flights via the same capsule, step and headroom checks as keyboard input.
  const stairs=[]
  let foot=v(5.58,31.15,.18)
  function walk(x,y){const dest=v(x,y,0);for(let i=0;i<180;i++){const dx=dest.x-foot.x,dz=dest.z-foot.z,l=Math.hypot(dx,dz);if(l<.03)break;const k=Math.min(.075,l)/l;c.space.advance(foot,dx*k,dz*k)}return {height:foot.y,remaining:Math.hypot(dest.x-foot.x,dest.z-foot.z)}}
  for(let level=0;level<2;level++){stairs.push(walk(10.6,31.15),walk(10.6,33.5),walk(4.8,33.5));if(level===0)stairs.push(walk(4.8,31.15))}
  const pass=stairs.every(r=>r.remaining<.08)
  let blocked=0;for(const [x,y,z] of d.obstacles){const p=v(x,y,z);if(!c.space.clear(p.x,p.z,z))blocked++}
  const cameras=[];for(const [name,[xyz]] of Object.entries(d.views)){const center=c.camera.position.clone().fromArray(xyz),radius=.19;cameras.push({name,hits:c.space.wall.filter(b=>b.intersectsSphere({radius,center,intersectsBox:b=>b.distanceToPoint(center)<=radius})).length})}
  // Sample the full occupied hull rather than only its camera point.
  const water=(await(await fetch('校园路网.json')).json()).water,clearances=[]
  function bankAt(x,i,j){return water[i][1]+(x-water[i][0])*(water[j][1]-water[i][1])/(water[j][0]-water[i][0])}
  for(let i=0;i<=340;i++){const t=i/340,dist=96*(t-Math.sin(t*2*Math.PI)/(2*Math.PI)),lateral=5.5*(1-Math.exp(-dist/18)),a=d.phi
   for(const u of [-8.75,0,8.75])for(const off of [-.84,.84]){
    const x=d.boatCenter[0]+Math.cos(a)*(u-dist)-Math.sin(a)*(lateral+off),z=d.boatCenter[2]-Math.sin(a)*(u-dist)-Math.cos(a)*(lateral+off)
    clearances.push(Math.min(z-bankAt(x,0,1),bankAt(x,3,2)-z))
   }
  }
  return {floors:results,stairs,stairPass:pass,furnitureBlocked:blocked,furnitureCount:d.obstacles.length,cameras,minimumBankMargin:Math.min(...clearances),pathHullSamples:clearances.length}
 })
 save('三层与水岸碰撞.json',geometry)
 save('阶段连续验收.json',{events,errors,requests:Object.fromEntries([...new Set(req.filter(x=>x.endsWith('.glb')))].map(x=>[x.split('/').pop(),req.filter(y=>x===y).length])),chrome:browser.version(),cpu:os.cpus()[0].model})
 console.log(JSON.stringify(geometry));assert(geometry.stairPass);assert(geometry.floors.every(r=>r.clear));assert(geometry.furnitureBlocked===geometry.furnitureCount);assert(geometry.minimumBankMargin>3);assert(!errors.length)
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)})
