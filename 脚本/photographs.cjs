const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path')
const root=path.resolve(__dirname,'..'),views=JSON.parse(fs.readFileSync(path.join(root,'实时/摄影机位.json')))
;(async()=>{const [url,folder]=process.argv.slice(2),dst=path.join(root,'展示',folder);fs.mkdirSync(dst,{recursive:true});const b=await chromium.launch({channel:'chrome',headless:false,args:['--enable-gpu','--ignore-gpu-blocklist','--disable-background-timer-throttling']})
try{const p=await b.newPage({viewport:{width:1600,height:900},deviceScaleFactor:1}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
await p.goto(url);await p.waitForFunction(()=>window.campusTest,null,{timeout:120000});await p.screenshot({path:path.join(dst,'首页.jpg'),quality:90})
if(await p.locator('#skipBoot').isVisible())await p.click('#skipBoot');await p.click('#startStory');await p.waitForFunction(()=>campusTest.story.model.playing);await p.click('#quitStory');await p.click('#featureMenu');await p.locator('#actions').getByText('图书馆阅读时光',{exact:true}).click();await p.locator('#actions').getByText('三层篮球场',{exact:true}).click();await p.locator('#actions').getByText('一层休闲厅',{exact:true}).click();await p.click('#featureMenu');await p.locator('#actions').getByText('泛舟朱雀',{exact:true}).click();await p.locator('#actions').getByText('开始水上巡游',{exact:true}).click();await p.waitForTimeout(1500);await p.keyboard.press('Escape');await p.keyboard.press('h')
await p.evaluate(async()=>{const c=campusTest;await c.features.ensure();await c.loadTheatre();for(const k of ['ZHC-001','ZHC-002','ZHC-003','ZHC-005','ZHC-008'])await c.rooms7.ensure(k);c.quality('mid')})
for(const pose of views.filter(v=>!process.env.NAMES||process.env.NAMES.split(",").includes(v.name))){
 await p.evaluate(row=>{const c=campusTest;c.orbit.enabled=false;c.state.flight=null;c.camera.position.fromArray(row.eye);c.orbit.target.fromArray(row.at);c.camera.lookAt(c.orbit.target);c.camera.fov=row.fov;c.camera.updateProjectionMatrix();campusEnvironment.update({season:row.season,hour:row.hour,weather:row.weather});for(let i=0;i<240;i++)c.climate.draw(1/12,c.level)},pose)
 await p.waitForTimeout(2000);await p.screenshot({path:path.join(dst,pose.name+'.jpg'),quality:94})
}
console.log(JSON.stringify(errors));if(errors.length)throw Error('页面错误')
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})
