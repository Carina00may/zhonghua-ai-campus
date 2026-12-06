// Capture the moving WebGL canvas of the running Phase13 site in Chrome.
const { chromium } = require('playwright-core')
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const project = path.resolve(__dirname,'..')
const views = JSON.parse(fs.readFileSync(path.join(project,'实时/摄影机位.json')))
const stages = ['校名近景','思危楼活动厅','元培楼与草坪','起孟楼绿色桁架','餐厅窗边桌椅','厥文楼外观','一层休闲厅',
                '二层图书馆','三层篮球场','剧场观众厅','炎培楼入口','芒种楼立面','谷雨楼立面','朱雀河与码头','小雨河岸','夜间校园']
async function run() {
  const folder = path.join(project,'核验','第十三阶段实机')
  fs.mkdirSync(folder,{recursive:true})
  const browser = await chromium.launch({channel:'chrome',headless:false,args:[
    '--enable-gpu','--ignore-gpu-blocklist','--disable-background-timer-throttling',
    '--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding']})
  const page = await browser.newPage({viewport:{width:1120,height:630},deviceScaleFactor:1})
  const errors=[], frames=[], failed=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200))})
  try {
    await page.goto(process.argv[2])
    await page.waitForFunction(()=>window.campusTest || location.pathname.includes('lite'),null,{timeout:120000})
    assert(await page.evaluate(()=>!!window.campusTest),'3D startup failed: '+JSON.stringify(errors))
    if(await page.locator('#skipBoot').isVisible()) await page.click('#skipBoot')
    await page.click('#freeExplore')
    await page.bringToFront()
    await page.evaluate(async()=>{
      const c=campusTest
      c.quality('mid')
      await Promise.all([c.features.ensure(),c.features.ensureRiver(),c.loadTheatre(),...['ZHC-001','ZHC-002','ZHC-003','ZHC-005','ZHC-008'].map(k=>c.rooms7.ensure(k))])
      document.documentElement.dataset.qa='capture'
      const stream=c.renderer.domElement.captureStream(24)
      const recorder=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:2250000})
      const chunks=[]
      window.recordingDone=new Promise(resolve=>recorder.onstop=()=>resolve(new Blob(chunks,{type:'video/webm'})))
      recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
      window.recorder=recorder
      recorder.start()
    })
    for(const name of stages) {
      const pose=views.find(v=>v.name===name)
      await page.evaluate(v=>{
        const c=campusTest
        c.state.flight=null;c.orbit.enabled=false;c.camera.position.fromArray(v.eye)
        c.orbit.target.fromArray(v.at);c.camera.lookAt(c.orbit.target)
        c.camera.fov=v.fov;c.camera.updateProjectionMatrix()
        campusEnvironment.update({hour:v.hour,season:v.season,weather:v.weather})
      },pose)
      await page.waitForTimeout(650)
      const stats=await page.evaluate(async v=>{
        const c=campusTest, camera=c.camera
        const eye=camera.position.clone(), target=c.orbit.target.clone()
        const right=target.clone().sub(eye).normalize().cross(camera.up).normalize()
        const frames=[], timing=[]
        const canvas=document.createElement('canvas')
        canvas.width=64;canvas.height=36
        const ctx=canvas.getContext('2d',{willReadFrequently:true})
        let initial, prior
        await new Promise(resolve=>{
          function tick(t) {
            if(initial===undefined)initial=t
            if(prior!==undefined)timing.push(t-prior)
            prior=t
            camera.position.copy(eye).addScaledVector(right,.17*Math.sin((t-initial)*.002))
            camera.lookAt(target)
            // Sample consecutive frames drawn by the renderer in this animation cycle.
            c.renderer.render(c.scene,camera)
            ctx.drawImage(c.renderer.domElement,0,0,64,36)
            const pixels=ctx.getImageData(0,0,64,36).data
            let mean=0,black=0,white=0
            for(let i=0;i<pixels.length;i+=4) {
              const l=.213*pixels[i]+.715*pixels[i+1]+.072*pixels[i+2]
              mean+=l;black+=l<9;white+=l>247
            }
            frames.push({mean:mean/2304,black,white})
            if(t-initial>=2300)resolve()
            else requestAnimationFrame(tick)
          } requestAnimationFrame(tick)
        })
        const sorted=[...timing].sort((a,b)=>a-b),total=timing.reduce((a,b)=>a+b,0)
        const reversals=frames.filter((f,i)=>i>0 && i<frames.length-1 && Math.abs(frames[i-1].mean-frames[i+1].mean)<12
          && Math.abs(f.mean-frames[i-1].mean)>44 && Math.abs(f.mean-frames[i+1].mean)>44).length
        return {name:v.name,frames:frames.length,seconds:total/1000,medianFrameMs:sorted[Math.floor(sorted.length*.5)],
          fpsIncludingReadback:1000*timing.length/total,nearBlack:frames.filter(f=>f.black>2270).length,
          nearWhite:frames.filter(f=>f.white>2270).length,reversals,contextLost:c.renderer.getContext().isContextLost()}
      },pose)
      frames.push(stats)
      console.log(name,stats.frames)
      const png=await page.locator('main > canvas').first().screenshot({type:'jpeg',quality:82})
      fs.writeFileSync(path.join(folder,name+'.jpg'),png)
    }
    const detail=await page.evaluate(async()=>{
      const c=campusTest, gl=c.renderer.getContext(), info=gl.getExtension('WEBGL_debug_renderer_info')
      recorder.stop()
      const blob=await window.recordingDone
      const url=await new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.readAsDataURL(blob)})
      return {video:url.split(',')[1],gpu:info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):null,
        readyMs:performance.getEntriesByName('campus-ready')[0]?.startTime,bytes:performance.getEntriesByType('resource').filter(r=>r.name.includes('.glb')).map(r=>[decodeURI(r.name).split('/').pop(),r.encodedBodySize])}
    })
    fs.writeFileSync(path.join(folder,'实机移动镜头.webm'),Buffer.from(detail.video,'base64'));delete detail.video
    fs.writeFileSync(path.join(folder,'连续画面.json'),JSON.stringify({chrome:browser.version(),...detail,frames,errors,failed},null,2))
    assert.equal(errors.length,0,JSON.stringify(errors))
    assert(frames.every(f=>f.frames>1&&!f.nearBlack&&!f.nearWhite&&!f.contextLost&&!f.reversals))
  } finally {await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
