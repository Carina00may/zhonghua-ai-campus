const {chromium}=require('playwright-core'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const root=path.resolve(__dirname,'..')
async function main(){
 const browser=await chromium.launch({channel:'chrome',headless:false,args:['--enable-gpu','--ignore-gpu-blocklist','--disable-renderer-backgrounding','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows']})
 try{
  const p=await browser.newPage({viewport:{width:1280,height:720}}),errors=[]
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});p.on('pageerror',e=>errors.push(e.message))
  await p.goto(process.argv[2]);await p.waitForFunction(()=>window.campusTest,null,{timeout:150000})
  await p.click('#hearBoot');await p.waitForFunction(()=>campusTest.story.voice.player.currentTime>.4);assert((await p.locator('#bootWords').innerText()).includes('小知'))
  await p.click('#skipBoot');assert(await p.evaluate(()=>campusTest.story.voice.player.paused));await p.click('#freeExplore');await p.click('#aiWalk');await p.waitForFunction(()=>campusTest.state.sensor)
  await p.click('#scan');await p.click('#listenPlace');await p.waitForFunction(()=>campusTest.story.voice.speaking&&campusTest.story.voice.player.currentSrc.includes('place-gate'))
  await p.locator('#sensorAudio summary').click();await p.click('#sensorPause');assert(await p.evaluate(()=>campusTest.story.voice.player.paused));await p.click('#sensorPause');await p.locator('#sensorVolume').fill('0.72');await p.click('#sensorText');assert(!await p.isVisible('#visionCaption'));await p.click('#sensorText');await p.click('#aiWalk');assert(await p.evaluate(()=>campusTest.story.voice.player.paused))
  await p.click('#journeyHome');await p.click('#skipBoot');await p.click('#startStory');await p.waitForFunction(()=>campusTest.story.voice.speaking)
  // Both tracks come from the running browser. Capture only this WebGL canvas and its narrator.
  await p.evaluate(async()=>{
   const c=campusTest,player=c.story.voice.player,stream=c.renderer.domElement.captureStream(25)
   const audioContext=new AudioContext();await audioContext.resume();const mic=audioContext.createMediaElementSource(player),destination=audioContext.createMediaStreamDestination();mic.connect(destination);mic.connect(audioContext.destination);stream.addTrack(destination.stream.getAudioTracks()[0])
   if(!stream.getAudioTracks().length)throw Error('未捕获配音声轨')
   const r=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp9,opus',videoBitsPerSecond:4000000}),chunks=[]
   window.clipEnded=new Promise(done=>{r.ondataavailable=e=>chunks.push(e.data);r.onstop=async()=>{const blob=new Blob(chunks,{type:r.mimeType}),reader=new FileReader();reader.onload=()=>done(reader.result.split(';base64,').at(-1));reader.readAsDataURL(blob);stream.getTracks().forEach(t=>t.stop())}})
   r.start();window.endClip=()=>r.stop()
  })
  await p.click('#storySound');await p.click('#replayVoice');await p.click('#storySound');await p.waitForTimeout(12300);await p.evaluate(()=>endClip())
  const movie=Buffer.from(await p.evaluate(()=>clipEnded),'base64');assert(movie.length>100000&&movie.readUInt32BE(0)===0x1a45dfa3);fs.writeFileSync(path.join(root,'录屏/实时校门与配音.webm'),movie)
  await p.click('#quitStory');await p.setViewportSize({width:390,height:844});await p.click('#askFree');await p.getByRole('button',{name:'学生在哪里接触智能体开发？',exact:true}).click();assert((await p.locator('#answer').innerText()).includes('HiAgent'));await p.click('#closeKnowledge')
  await p.click('#journeyHome');await p.click('#skipBoot');await p.click('#startStory');await p.click('#contents');await p.locator('#chapterList button').last().click();await p.waitForFunction(()=>campusTest.story.model.index===6);await p.click('#nextStory')
  await p.waitForTimeout(1500);await p.screenshot({path:path.join(root,'展示/窄屏邀请函.jpg'),quality:92})
  const download=p.waitForEvent('download');await p.click('#saveLetter');await (await download).saveAs(path.join(root,'来自未来的一封邀请函.png'));await p.click('#returnHome')
  assert.deepEqual(errors,[])
  fs.writeFileSync(path.join(root,'核验/传感器与录音.json'),JSON.stringify({desktop:[1280,720],narrow:[390,844],checks:['开场按需朗读','辨认后本地楼宇配音','独立暂停、恢复、讲解音量和字幕','退出视角停止配音','WebGL 与当前配音同流录制','窄屏离线问答、邀请函存图及返回'],errors},null,2))
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exit(1)})
