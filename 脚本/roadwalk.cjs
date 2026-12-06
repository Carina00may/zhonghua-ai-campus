const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('assert/strict')
const out=path.resolve(__dirname,'..'),save=(name,v)=>fs.writeFileSync(path.join(out,'核验',name),JSON.stringify(v,null,2))
;(async()=>{const b=await chromium.launch({channel:'chrome',headless:false,args:['--enable-gpu','--ignore-gpu-blocklist','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding']})
try{
 const p=await b.newPage({viewport:{width:1152,height:648}}),errors=[],results={};p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,1200))})
 await p.goto(process.argv[2]);await p.waitForFunction(()=>window.campusTest,null,{timeout:120000});if(await p.locator('#skipBoot').isVisible())await p.click('#skipBoot');await p.click('#freeExplore')
 const walk=async(name,pose)=>{await p.evaluate(async([n,pose])=>{await campusTest.enterWalk(pose,n)},[name,pose]);await p.waitForFunction(()=>campusTest.state.mode==='walk'&&campusTest.state.feet)
  const before=await p.evaluate(()=>campusTest.state.feet.toArray());await p.keyboard.down('w');await p.waitForTimeout(1350);await p.keyboard.up('w')
  const after=await p.evaluate(()=>campusTest.state.feet.toArray());const metres=Math.hypot(...after.map((x,i)=>x-before[i]));assert(metres>.15,name);return {before,after,metres}}
 const stops=await p.evaluate(async()=> (await(await fetch('校园路网.json')).json()).stops)
 const origin=stops['校门'];results.gate=await walk('校门步行',[origin,[origin[0]-2,origin[1],origin[2]-3]])
 await p.click('[data-mode=route]');await p.selectOption('#from','校门');await p.selectOption('#to','元培楼')
 await p.locator('#actions').getByText('跟随路线',{exact:true}).click()
 const route=await p.evaluate(()=>({metres:campusTest.state.track.size,points:campusTest.state.track.pts.length,first:campusTest.state.track.pts[0].toArray(),last:campusTest.state.track.pts.at(-1).toArray()}))
 console.log('route',route);await p.waitForFunction(()=>campusTest.state.track===null,null,{timeout:440000});results.route=route
 results.lawn=await walk('元培楼前草坪',[[-49,1.7,-51],[10,4,-56]])
 const panel=()=>p.locator('#actions')
 await p.click('#featureMenu');await panel().getByText('图书馆阅读时光',{exact:true}).click()
 for(const name of ['一层休闲厅','二层图书馆','三层篮球场']){await panel().getByText(name,{exact:true}).click();await p.waitForFunction(n=>campusTest.features.current===n,name)}
 await p.click('#featureMenu');await panel().getByText('泛舟朱雀',{exact:true}).click();await panel().getByText('开始水上巡游',{exact:true}).click();await p.waitForTimeout(4500);await p.keyboard.press('Escape')
 await p.click('#settings')
 for(const [season,weather] of [['春季','日光'],['夏季','中雨'],['秋季','薄雾'],['冬季','飘雪']]){await p.selectOption('#season',season);await p.selectOption('#light',weather);await p.waitForTimeout(600)}
 await p.click('[data-hour="21.5"]');await p.click('#settings');results.environment=await p.evaluate(()=>campusEnvironment.getState())
 results.errors=errors;save('校门至教学区实走.json',results);assert.equal(errors.length,0);console.log('PASS')
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})
