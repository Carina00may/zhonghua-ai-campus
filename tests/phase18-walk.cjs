const assert = require('node:assert/strict')
const fs = require('node:fs')
const {chromium} = require('../脚本/node_modules/playwright-core')
async function main() {
  const browser = await chromium.launch({channel:'chrome',headless:false})
  const page = await browser.newPage({viewport:{width:1280,height:720}})
  try {
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.goto(process.argv[2])
    await page.waitForFunction(()=>window.campusTest,null,{timeout:100000})
    const result=await page.evaluate(async()=>{
      const c=campusTest,nav=await (await fetch('校园路网.json')).json()
      await Promise.all(['ZHC-001','ZHC-005'].map(id=>Promise.all([c.ensureRoom(id),c.rooms7.ensure(id)])))
      const samples=[]
      function route(label,points) {
        const first=points[0],foot=c.camera.position.clone().set(first[0],first[1],first[2])
        let ok=true
        for (const [x,h,z] of points.slice(1)) {
          for (let i=0;i<2200;i++) {
            const dx=x-foot.x,dz=z-foot.z,len=Math.hypot(dx,dz)
            if(len<.025)break
            const old=foot.clone(),step=Math.min(.08,len)/len
            c.space.advance(foot,dx*step,dz*step)
            if(old.distanceTo(foot)<.00001)break
          }
          const gap=Math.hypot(x-foot.x,z-foot.z)
          const reached=gap<.08 && Math.abs(foot.y-h)<.26
          samples.push({label,target:[x,h,z],feet:foot.toArray(),gap,reached})
          if(!reached){ok=false;break}
        }
        return ok
      }
      function at(x,y,z) {
        const len=Math.hypot(35.47,-3.95),cs=35.47/len,sn=-3.95/len
        return [-20.27+cs*x-sn*y,z,18.58-sn*x-cs*y]
      }
      const [a,b,c1,d]=nav.publicInterior[1],mid=(a,b,h)=>[(a[0]+b[0])/2,h,(a[1]+b[1])/2]
      const entrance=route('炎培楼入口',[nav.stops['炎培楼'].map((v,i)=>i===1?.175:v),mid(a,b,.315),mid(c1,d,.315)])
      const stairs=[]
      for (let i=0;i<3;i++){
        const s=i%2?-1:1,yp=i%2?-35:-7,y=yp-s*6.63,z=[.315,4.76,9.22,13.67]
        stairs.push(route('炎培楼第'+(i+1)+'段',[at(2.45,y,z[i]),at(9.63,y,(z[i]+z[i+1])/2),at(9.63,yp+s*.44,z[i+1])]))
      }
      const doors=[]
      for(const [a,b] of [[[21.77,.315,-58.42],[24,.315,-58.42]],[[44.17,.315,-27.89],[47.16,.315,-27.89]]])doors.push(route('元培楼门厅',[a,b]))
      const courtyard=route('宿舍至元培楼',[[-91,.16,-49],[-73,.16,-49],[-48,.16,-47],[-24,.16,-44],[2,.16,-42],[13.8,.18,-45.8]])
      const stops=c.net.path('教学街','炎培楼')?.pts.length
      return {entrance,stairs,doors,courtyard,stops,samples}
    })
    fs.writeFileSync(process.argv[3],JSON.stringify({...result,errors},null,2))
    assert(result.entrance && result.stairs.every(Boolean) && result.doors.every(Boolean) && result.stops && result.courtyard)
    assert.deepEqual(errors,[])
  } finally {await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
