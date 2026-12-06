const {chromium} = require('playwright-core')
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const root = path.resolve(__dirname, '..')
const views = JSON.parse(fs.readFileSync(path.join(root,'实时/摄影机位.json')))
const names = ['校名近景','起孟楼绿色桁架','元培楼与草坪','厥文楼外观','剧场观众厅','小雨河岸','夜间校园']

async function run() {
  const browser = await chromium.launch({channel:'chrome',headless:false,args:['--enable-gpu','--ignore-gpu-blocklist','--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding']})
  const errors = [], results = []
  try {
    const p = await browser.newPage({viewport:{width:1280,height:720}})
    p.on('pageerror', e => errors.push(e.message))
    await p.goto(process.argv[2])
    await p.waitForFunction(() => window.campusTest, null, {timeout:120000})
    if (await p.locator('#skipBoot').isVisible()) await p.click('#skipBoot')
    await p.click('#freeExplore')
    await p.keyboard.press('h')
    await p.bringToFront()
    await p.evaluate(async () => {
      const c = campusTest
      await Promise.all([c.features.ensure(),c.loadTheatre(),...['ZHC-001','ZHC-003','ZHC-004'].map(id=>c.rooms7.ensure(id))])
      c.quality('mid')
    })
    for (const name of names) {
      const row = views.find(r=>r.name===name)
      await p.evaluate(v=>{
        const c=campusTest
        c.state.flight=null;c.orbit.enabled=false;c.camera.position.fromArray(v.eye)
        c.camera.lookAt(...v.at);c.camera.fov=v.fov;c.camera.updateProjectionMatrix()
        campusEnvironment.update({hour:v.hour,weather:v.weather,season:v.season})
      },row)
      await p.waitForTimeout(900)
      const stat = await p.evaluate(async v=>{
        const c=campusTest, canvas=document.createElement('canvas')
        // Average 16 x 9 regions for abrupt local loss and return of visible surfaces.
        canvas.width=256;canvas.height=144
        const ctx=canvas.getContext('2d',{willReadFrequently:true})
        ctx.imageSmoothingQuality='high'
        const start=performance.now(), camera=c.camera, eye=camera.position.clone(), target=eye.clone().fromArray(v.at)
        const right=target.clone().sub(eye).normalize().cross(camera.up).normalize()
        const frames=[]
        await new Promise(done=>{
          let previous=0
          function capture(t) {
            const elapsed=t-start
            camera.position.copy(eye).addScaledVector(right,.12*Math.sin(elapsed/4200*2*Math.PI));camera.lookAt(target)
            if(t-previous>45) {
              previous=t
              c.renderer.render(c.scene,camera)
              ctx.drawImage(c.renderer.domElement,0,0,256,144)
              const rgba=ctx.getImageData(0,0,256,144).data
              const areas=new Float64Array(144)
              for(let y=0;y<144;y++){
                for(let x=0;x<256;x++){
                  const i=(y*256+x)*4
                  areas[(y>>4)*16+(x>>4)]+=(.213*rgba[i]+.715*rgba[i+1]+.072*rgba[i+2])/256
                }
              }
              frames.push({t:Math.round(elapsed),l:areas})
            }
            if(elapsed<4200) requestAnimationFrame(capture);else done()
          }
          requestAnimationFrame(capture)
        })
        const candidates=[]
        for(let i=1;i+1<frames.length;i++){
          const a=frames[i-1].l,b=frames[i].l,z=frames[i+1].l
          for(let j=0;j<b.length;j++){
            if(Math.abs(a[j]-z[j])<12 && Math.abs(a[j]-b[j])>44 && Math.abs(z[j]-b[j])>44)
              candidates.push({t:frames[i].t,x:j%16,y:Math.floor(j/16)})
          }
        }
        const values=frames.flatMap(f=>Array.from(f.l))
        return {samples:frames.length,durationMs:frames.at(-1).t,minimum:Math.round(Math.min(...values)),maximum:Math.round(Math.max(...values)),candidates}
      }, row)
      assert(stat.samples>=20 && stat.maximum-stat.minimum>20)
      results.push({name,...stat})
    }
    fs.writeFileSync(path.join(root,'核验/局部亮度反转.json'),JSON.stringify({grid:[16,9],samplesPerCell:256,excursion:44,recovery:12,results,errors},null,2))
    assert.deepEqual(errors,[])
  } finally {await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
