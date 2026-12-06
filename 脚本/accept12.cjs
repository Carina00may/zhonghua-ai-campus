const {chromium}=require('playwright-core')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),os=require('node:os')
const root=path.resolve(__dirname,'..'),dst=path.join(root,'展示'),url=process.argv[2]
async function run(){
 const browser=await chromium.launch({channel:'chrome',headless:false,args:['--enable-gpu','--ignore-gpu-blocklist','--disable-renderer-backgrounding','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows']})
 const ctx=await browser.newContext({viewport:{width:1280,height:720},recordVideo:{dir:os.tmpdir(),size:{width:1280,height:720}}})
 const p=await ctx.newPage(),errors=[],audit=[],voices=[]
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 const note=s=>{audit.push(s);console.log(s)}
 const shot=async n=>{await p.waitForFunction(()=>document.querySelectorAll('main canvas').length===1);await p.waitForTimeout(180);await p.screenshot({path:path.join(dst,n+'.jpg'),quality:94})}
 const chapter=async id=>{await p.waitForFunction(i=>campusTest.story.model.index===i&&campusTest.story.model.screen==='story'&&campusTest.story.model.playing,id)}
 const act=text=>p.locator('#actions').getByText(text,{exact:true}).click()
 try{
  await p.goto(url);await p.bringToFront();await p.waitForFunction(()=>window.campusTest,null,{timeout:120000});note('首页与初始化')
  await p.waitForTimeout(3400);await shot('开场 · 校名字槽');await p.waitForTimeout(4900);await shot('开场 · 小知')
  await p.waitForFunction(()=>!document.querySelector('#landing').classList.contains('booting'));await p.waitForTimeout(1500);await shot('首页');note('自然开场结束')
  await p.click('#startStory');await chapter(0)
  await p.waitForFunction(()=>campusTest.story.voice.player.currentTime>.3);await p.click('#togglePlay')
  const cursor=await p.evaluate(()=>campusTest.story.voice.player.currentTime)
  await p.waitForTimeout(450);assert(Math.abs(await p.evaluate(()=>campusTest.story.voice.player.currentTime)-cursor)<.06)
  await p.click('#storySound');await p.locator('#voiceGain').fill('0.64');await p.click('#replayVoice')
  await p.waitForFunction(()=>campusTest.story.voice.player.currentTime>2.2&&campusTest.story.voice.player.volume===.64)
  await p.click('#holdVoice');assert(await p.evaluate(()=>campusTest.story.voice.player.paused));await p.click('#holdVoice');await p.click('#skipVoice');assert(await p.evaluate(()=>campusTest.story.voice.player.paused));await p.click('#voiceEnable');await p.click('#voiceEnable');await p.click('#storySound')
  await p.click('#storyWalk');await p.waitForFunction(()=>campusTest.state.feet&&campusTest.state.sensor)
  await p.click('#scan');assert((await p.locator('#identified').innerText()).includes('学校大门'));await shot('传感器 · 校名辨认')
  const feet=()=>p.evaluate(()=>campusTest.state.feet.toArray()),before=await feet()
  await p.keyboard.down('w');await p.waitForTimeout(740);await p.keyboard.up('w');const after=await feet()
  assert(Math.hypot(...before.map((x,i)=>x-after[i]))>.12)
  await p.click('#height');await p.waitForTimeout(1000);assert(Math.abs(await p.evaluate(()=>campusTest.camera.position.y-campusTest.state.feet.y)-1.64)<.03)
  await p.keyboard.press('h');assert(!await p.isVisible('#vision'));await p.keyboard.press('h')
  await p.click('#askFree');await p.waitForSelector('#knowledge[open]');await p.getByRole('button',{name:'学校有哪些人工智能特色？',exact:true}).click();assert((await p.locator('#answerSources a').count())===2)
  await p.getByRole('button',{name:'学生怎样练习机器人？',exact:true}).click();await shot('知识库 · 竞赛与来源')
  await p.fill('#askText','有没有太空航天学院');await p.click('#askForm button');assert((await p.locator('#answer').innerText()).includes('没有核实'))
  await p.click('#archiveTab');assert((await p.locator('#recordList li.known').count())>=2);await p.click('#closeKnowledge')
  await p.click('#aiWalk');assert(!await p.isVisible('#vision'));await p.click('#settings');await p.selectOption('#season','冬季');await p.selectOption('#light','飘雪');await p.click('[data-hour="17.85"]');await p.click('#settings')
  await p.click('#journeyHome');await p.click('#skipBoot');await p.click('#continueChapter');await chapter(0);note('中文配音、重听暂停、传感器移动、视角切换、建筑辨认、知识库、记录、环境与续章')
  // Visit the immersive spaces through the chapter's own points of interest.
  for(const [i,id] of ['arrival','learning','reading','discovery','everyday','theatre','farewell'].entries()){
   await chapter(i);console.log('章节',id)
   await p.waitForFunction(()=>campusTest.story.voice.player.currentTime>2&&campusTest.story.voice.speaking&&document.querySelector('#narration').textContent.length>0)
   voices.push(await p.evaluate(id=>({id,currentTime:campusTest.story.voice.player.currentTime,src:campusTest.story.voice.player.currentSrc.split('/').pop(),caption:document.querySelector('#narration').textContent}),id))
   await shot('故事 '+(i+1)+' · '+id)
   if(i===2||i===3||i===4||i===5){
    const where={2:['厥文楼','二层图书馆'],3:['朱雀河','水上巡游'],4:['起孟楼','餐厅窗边席位'],5:['山峰剧场','观众厅']}[i]
    await p.click('#places');await p.locator('#placePanel').getByText(where[0],{exact:true}).click();await p.locator('#placePanel').getByText('进入'+where[1],{exact:true}).click()
    if(i===2){await act('窗边阅读席');await p.waitForTimeout(650);await shot('实机 · 窗边阅读');await act('三层篮球场');await act('一层休闲厅')}
    if(i===3){await p.waitForTimeout(2400);await shot('实机 · 水上巡游')}
    if(i===4||i===5){await p.waitForTimeout(800);await shot('实机 · '+where[1])}
    await p.click('#togglePlay')
   }
   // Let the chapter and speech both finish at their normal pace.
   if(i<6)await p.waitForFunction(idx=>campusTest.story.model.index===idx+1,i,{timeout:90000})
  }
  await p.waitForFunction(()=>campusTest.story.model.screen==='letter',null,{timeout:90000});await p.waitForTimeout(1600);await shot('邀请函')
  const dl=p.waitForEvent('download');await p.click('#saveLetter');await (await dl).saveAs(path.join(root,'来自未来的一封邀请函.png'));assert.equal(await p.locator('[data-visit-endpoint]').count(),0)
  await p.click('#letterFree');await p.click('#askFree');await p.click('#archiveTab');await shot('校园认知档案');await p.click('#closeKnowledge')
  await p.reload();await p.waitForFunction(()=>window.campusTest,null,{timeout:120000});await p.click('#skipBoot');assert(await p.locator('#continueChapter').isVisible());await p.click('#startStory');await chapter(0)
  note('七章自然播放、教学草坪、三层参观、就座、巡游、餐厅、剧场、蓝调告别、邀请函保存、返回重入和刷新恢复')
  const marks=await p.evaluate(()=>[...campusTest.records.marks]);assert(marks.includes('farewell')&&marks.includes('ai'));assert.deepEqual(errors,[])
  fs.writeFileSync(path.join(root,'核验/AI连续体验.json'),JSON.stringify({audit,voices,marks,errors,browser:browser.version(),recording:'1280 × 720 桌面 Chrome，连续界面实录，无系统声音'},null,2))
 }catch(e){await p.screenshot({path:path.join(os.tmpdir(),'phase12-accept-failure.jpg')});console.error('状态',errors,await p.locator('#loadLabel').textContent(),await p.locator('body').getAttribute('data-journey'));throw e}finally{
  const v=p.video();await ctx.close();if(v){await v.saveAs(path.join(root,'录屏/完整交互实录.webm'));await v.delete()}await browser.close()
 }
}
run().catch(e=>{console.error(e);process.exit(1)})
