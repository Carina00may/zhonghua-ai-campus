import * as T from 'three'
import {entranceContact} from './ground-contact.js'
import {surfaceWeather} from './weather-surfaces.js'
import {makeSound} from './sound.js'
export const seasons=['春季','夏季','秋季','冬季']
export const weathers=['晴天','阴天','小雨','中雨','薄雾','飘雪']
export const defaults=Object.freeze({season:'夏季',hour:10.5,timeOfDay:'上午',weather:'晴天',light:'日光',wind:.24,water:.65,audio:false,ambience:.64,bgm:0})
const times={'清晨':6.25,'上午':10.5,'日间':10.5,'正午':12,'下午':15,'黄金时刻':17,'日落':17.85,'蓝调':18.55,'夜晚':21.5}
const clamp=T.MathUtils.clamp,smooth=T.MathUtils.smoothstep
const profiles={'晴天':[.08,0,0,.00048,.0],'阴天':[.83,0,0,.00094,.13],'小雨':[.84,.42,0,.00118,.20],'中雨':[.98,1,0,.00155,.38],'薄雾':[.45,0,0,.00182,.06],'飘雪':[.78,0,1,.00132,.14]}
const colors={
 春季:[[1.13,1.22,.81],[1.09,1.14,.90],.04],夏季:[[.89,1.05,.90],[.97,1.03,.94],0],
 秋季:[[2.27,1.02,.49],[1.31,1.07,.80],.20],冬季:[[1.36,.94,.69],[1.46,1.03,.80],.96]
}
function precipitation(scene,uniforms,snow){
 const N=snow?1650:3200,geo=new T.BufferGeometry(),xyz=new Float32Array(N*3);let seed=15651
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 for(let i=0;i<xyz.length;i++)xyz[i]=random()
 geo.setAttribute('position',new T.BufferAttribute(xyz,3))
 const mat=new T.PointsMaterial({size:1,transparent:true,depthWrite:false,color:snow?0xe4ebee:0xbdd2db,fog:true})
 mat.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,uniforms)
  shader.vertexShader='uniform float eClock,eWind,eRain,eFlakes,ePixel; uniform sampler2D roofMap; varying float pFade;\n'+shader.vertexShader
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`
   float band=clamp(1.+(cameraPosition.y-12.)*.012,1.,3.);
   vec3 extent=vec3(45.,26.,45.)*band;
   vec3 raw=position*extent+vec3(eClock*(.35+eWind*1.2),-eClock*${snow?'1.3':'12.'},eClock*eWind*.37);
   ${snow?'raw.x+=.65*sin(position.z*44.+eClock*.85);raw.z+=.30*cos(position.x*37.+eClock*.63);':''}
   vec3 transformed=cameraPosition+mod(raw-cameraPosition+.5*extent,extent)-.5*extent;
   float roof=texture2D(roofMap,(transformed.xz+vec2(320.,280.))/640.).r*42.5;
   pFade=smoothstep(.0,.5,transformed.y-roof)*(1.-smoothstep(.36,.50,length((transformed-cameraPosition).xz/extent.x)));
  `).replace('#include <logdepthbuf_vertex>',`gl_PointSize=ePixel*clamp(${snow?'17.':'40.'}*band/max(2.,-mvPosition.z),${snow?'1.2,3.4':'2.5,10.'});\n#include <logdepthbuf_vertex>`)
  shader.fragmentShader='varying float pFade;uniform float eRain,eFlakes;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec2 coord=gl_PointCoord-.5;
  diffuseColor.a*=pFade*${snow?'eFlakes*(1.-smoothstep(.16,.5,length(coord)))*.70':'eRain*(1.-smoothstep(.025,.17,abs(coord.x+coord.y*.16)))*(1.-smoothstep(.29,.5,abs(coord.y)))*.63'};`)
 }
 const p=new T.Points(geo,mat);p.frustumCulled=false;p.renderOrder=4;scene.add(p);p.visible=false;return p
}
export async function environmentSystem({scene,camera,renderer,sky,sun,hemi,rooms7}){
 const response=await fetch('遮雨高度.bin');if(!response.ok)throw Error('遮雨高度 '+response.status)
 const bytes=new Uint8Array(await response.arrayBuffer());if(bytes.length!==640*640)throw Error('遮雨高度尺寸')
 const roof=new T.DataTexture(bytes,640,640,T.RedFormat);roof.needsUpdate=true
 const groundResponse=await fetch('树冠与灯位.bin');if(!groundResponse.ok)throw Error('树冠与灯位 '+groundResponse.status)
 const ground=new T.DataTexture(new Uint8Array(await groundResponse.arrayBuffer()),320,320,T.RGFormat);ground.minFilter=ground.magFilter=T.LinearFilter;ground.needsUpdate=true
 const uniform=v=>({value:v})
 const aoResponse=await fetch('建筑遮蔽.bin')
 if(!aoResponse.ok)throw Error('建筑遮蔽 '+aoResponse.status)
 const aoBytes=new Uint8Array(await aoResponse.arrayBuffer())
 if(aoBytes.length!==192*152*14)throw Error('建筑遮蔽尺寸')
 const skyAccess=new T.Data3DTexture(aoBytes,192,152,14)
 skyAccess.format=T.RedFormat;skyAccess.minFilter=skyAccess.magFilter=T.LinearFilter;skyAccess.unpackAlignment=1;skyAccess.needsUpdate=true
 const u={facadeMix:uniform(0),facadePlane:uniform(new T.Vector4()),facadeMatrix:uniform(new T.Matrix4()),facadeMap:uniform(null),gateContact:uniform(entranceContact()),floorImage:uniform(null),floorProjection:uniform(new T.Matrix4()),floorHeight:uniform(0),floorAmount:uniform(0),riverImage:uniform(null),riverMix:uniform(0),riverProjection:uniform(new T.Matrix4()),eWake:uniform(new T.Vector3()),skyAccess:uniform(skyAccess),roofMap:uniform(roof),groundContext:uniform(ground),eAutumn:uniform(0),eClock:uniform(0),eWind:uniform(.24),eWinter:uniform(0),eSnow:uniform(0),eRain:uniform(0),eFlakes:uniform(0),eNight:rooms7.night,eWet:uniform(0),eWater:uniform(.65),ePixel:uniform(1),eLeaf:uniform(new T.Vector3(...colors.夏季[0])),eGrass:uniform(new T.Vector3(...colors.夏季[1]))}
 const turfMap=await new T.TextureLoader().loadAsync('修剪草坪.jpg');turfMap.wrapS=turfMap.wrapT=T.RepeatWrapping;turfMap.colorSpace=T.SRGBColorSpace;turfMap.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());u.swardMap=uniform(turfMap)
 const tiles=await Promise.all(['草坪长势.png','矿物颗粒.png'].map(file=>new T.TextureLoader().loadAsync(file)))
 for(const map of tiles){map.colorSpace=T.NoColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())}
 u.swardField=uniform(tiles[0]);u.mineralTile=uniform(tiles[1])
 const localResponse=await fetch('厥文分层遮蔽.bin');if(!localResponse.ok)throw Error('厥文楼遮蔽')
 const localBytes=new Uint8Array(await localResponse.arrayBuffer());if(localBytes.length!==112*64*20*2)throw Error('厥文楼遮蔽尺寸')
 const localSky=new T.Data3DTexture(localBytes,112,64,20);localSky.format=T.RGFormat;localSky.unpackAlignment=1;localSky.minFilter=localSky.magFilter=T.LinearFilter;localSky.needsUpdate=true;u.localSky=uniform(localSky)
 const surfaces=surfaceWeather(u),sound=makeSound(),rain=precipitation(scene,u,false),flakes=precipitation(scene,u,true),st={...defaults},events=new EventTarget()
 const su=sky.material.uniforms;Object.assign(su,{cover:uniform(.08),eNight:u.eNight,eClock:u.eClock})
 sky.material.fragmentShader='uniform float cover,eNight,eClock;\n'+surfaces.noise+sky.material.fragmentShader.replace('gl_FragColor = vec4( retColor, 1.0 );',`
  vec2 cloudUV=direction.xz/(.25+max(.0,direction.y))*2.4+vec2(eClock*.0012,0.);
  vec2 flow=cloudUV+vec2(cNoise(cloudUV*1.4),cNoise(cloudUV*1.6+23.))*.37;
  float bank=cNoise(flow*1.8)*.48+.27*cNoise(flow*3.6)+.15*cNoise(flow*7.2)+.07*cNoise(flow*14.4)+.03*cNoise(flow*28.8);
  float cloud=smoothstep(.51-cover*.32,.72-cover*.33,bank);
  vec3 daylightSky=mix(vec3(.76,.96,1.26),vec3(.18,.48,1.04),smoothstep(-.035,.62,direction.y));
  retColor=mix(retColor,daylightSky,(1.-cover)*.43*smoothstep(.08,.5,vSunDirection.y));
  vec3 shade=mix(vec3(.34,.42,.51),vec3(1.35,1.37,1.37),smoothstep(.30,.66,bank));
  retColor=mix(retColor,shade,min(.92,cover*.30+cloud*(.48+.18*cover)));
  vec3 dusk=mix(vec3(.053,.080,.135),vec3(.007,.016,.041),smoothstep(-.05,.78,direction.y));
  vec3 horizon=mix(vec3(.59,.70,.80),vec3(.075,.11,.15),eNight);
  vec3 skyColor=mix(retColor,dusk,eNight);
  gl_FragColor=vec4(mix(horizon,skyColor,smoothstep(-.085,.09,direction.y)),1.);`)
 sky.material.needsUpdate=true
 let hour=10.5,cover=.08,fog=.0016,elapsed=0,lastSound=-1,lastShadow=new T.Vector3(20,20,20),lastData=-1,wet=0,inside=0,seasonElevation=0
 const sunDir=new T.Vector3(),scratch=new T.Vector3(),aim=new T.Vector3(),groundColor=new T.Color(),warm=new T.Color(0xffb97c),white=new T.Color(0xfff8ee),nightFog=new T.Color(0x35465b),dayFog=new T.Color(0xd7e1e7),midFog=new T.Color(0xb6c1c7)
 const localLights=[0,1].map(()=>{const p=new T.PointLight(0xffdfb3,0,17,2);scene.add(p);p.visible=true;return {p,current:null}})
 const numeric=(v,a,b)=>Number.isFinite(v)?clamp(v,a,b):undefined
 function update(patch={}){
  if(seasons.includes(patch.season))st.season=patch.season
  if(weathers.includes(patch.weather))st.weather=patch.weather
  if(patch.light==='日光'||patch.light==='阴天')st.weather=patch.light==='阴天'?'阴天':'晴天'
  if(times[patch.timeOfDay]!=null)st.hour=times[patch.timeOfDay]
  for(const k of ['hour','wind','water','ambience','bgm']){const v=numeric(patch[k],0,k==='hour'?24:1);if(v!==undefined)st[k]=v}
  if(typeof patch.audio==='boolean')st.audio=patch.audio
  st.light=st.weather==='晴天'?'日光':st.weather
  st.timeOfDay=Object.keys(times).find(n=>times[n]===st.hour)||'自定义'
  const detail=Object.freeze({...st});events.dispatchEvent(new CustomEvent('change',{detail}));dispatchEvent(new CustomEvent('campus:environment',{detail}))
 }
 const api={getState:()=>({...st}),update,reset:()=>update(defaults),subscribe(f){const fn=e=>f(e.detail);events.addEventListener('change',fn);return ()=>events.removeEventListener('change',fn)}}
 function draw(dt,level){
  elapsed+=dt;u.eClock.value=elapsed;u.eWater.value=st.water
  const mix=1-Math.exp(-3.2*dt),slow=1-Math.exp(-.35*dt),cfg=profiles[st.weather],season=colors[st.season]
  const delta=((st.hour-hour+36)%24)-12;hour=(hour+mix*delta+24)%24
  // Latitude near Chongming. Seasonal declination is representative for the four exhibition presets.
  seasonElevation+=(.0174533*({'春季':6,'夏季':18,'秋季':-3,'冬季':-18}[st.season])-seasonElevation)*mix
  const ha=(hour-12)*Math.PI/12,lat=.55,sl=Math.sin(lat),cl=Math.cos(lat),sd=Math.sin(seasonElevation),cd=Math.cos(seasonElevation)
  sunDir.set(-cd*Math.sin(ha),sl*sd+cl*cd*Math.cos(ha),sl*cd*Math.cos(ha)-cl*sd).normalize()
  const alt=sunDir.y,day=smooth(alt,-.20,.19),night=1-smooth(alt,-.22,.14),gold=1-smooth(alt,.0,.65)
  cover+=(cfg[0]-cover)*mix;fog+=(cfg[3]*(st.weather==='薄雾'?2.15:1.04)+.00010-fog)*mix;u.eRain.value+=(cfg[1]-u.eRain.value)*mix;u.eFlakes.value+=(cfg[2]-u.eFlakes.value)*mix
  wet+=(cfg[1]-wet)*(1-Math.exp(-(cfg[1]>wet?.55:.13)*dt));u.eWet.value=wet
  u.eSnow.value+=(cfg[2]-u.eSnow.value)*(1-Math.exp(-.18*dt));u.eWind.value+=(Math.min(1,st.wind+cfg[4])-u.eWind.value)*mix
  u.eAutumn.value+=((st.season==='秋季'?1:0)-u.eAutumn.value)*slow;u.eWinter.value+=(season[2]-u.eWinter.value)*slow
  u.eLeaf.value.lerp(scratch.fromArray(season[0]),slow);u.eGrass.value.lerp(scratch.fromArray(season[1]),slow)
  u.eNight.value=night;u.ePixel.value=renderer.getPixelRatio();rain.visible=u.eRain.value>.005;flakes.visible=u.eFlakes.value>.005
  rain.geometry.setDrawRange(0,level==='low'?1100:level==='mid'?2150:3200);flakes.geometry.setDrawRange(0,level==='low'?620:level==='mid'?1100:1650)
  su.cover.value=cover;su.sunPosition.value.copy(sunDir);su.turbidity.value=2.65+cover*4.0;su.rayleigh.value=1.15+gold*.55
  const span=camera.position.y>40?245:86,step=span*2/sun.shadow.mapSize.x
  const cx=Math.round(camera.position.x/step)*step,cz=Math.round(camera.position.z/step)*step
  if(Math.abs(sun.target.position.x-cx)>3||Math.abs(sun.target.position.z-cz)>3||sun.shadow.camera.right!==span){
   sun.target.position.set(cx,0,cz);Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span});sun.shadow.camera.updateProjectionMatrix();renderer.shadowMap.needsUpdate=true
  }
  sun.position.copy(sunDir).multiplyScalar(390).add(sun.target.position);sun.intensity=(.10+2.83*smooth(alt,-.045,.35))*(1-cover*.78)*(1-night)
  sun.color.copy(white).lerp(warm,gold*.98);hemi.intensity=.21+(.84+cover*.32)*day;hemi.color.setRGB(.47+day*.4,.57+day*.34,.79+day*.2)
  scene.environmentIntensity= .085+day*.43;renderer.toneMappingExposure=1.18+night*.13
  groundColor.copy(dayFog).lerp(midFog,cover).lerp(warm,gold*.15*day).lerp(nightFog,night);scene.fog.color.copy(groundColor);scene.background.copy(groundColor);scene.fog.density=fog
  if(lastShadow.distanceToSquared(sunDir)>.000002&&sun.intensity>.055){renderer.shadowMap.needsUpdate=true;lastShadow.copy(sunDir)}
  for(const {m,glass,water,lamp,original} of surfaces.materials){
   if(glass||water)m.envMapIntensity=original*(.095+.905*day)*(1-.22*cover)
   if(lamp&&m.name==='T3 乳白漫射面'){m.emissive.setRGB(1,.89,.73);m.emissiveIntensity=1.65;continue}
   if(lamp){m.emissive.setRGB(1,.74,.47);m.emissiveIntensity=.11+night*(m.name.endsWith('1')?1.02:2.5)}
  }
  const pos=camera.position,x=Math.floor(pos.x+320),z=Math.floor(pos.z+280),h=x>=0&&x<640&&z>=0&&z<640?bytes[z*640+x]/6:0
  inside+=((pos.y<h-.18?1:0)-inside)*mix
  if(elapsed-lastData>.32){
   lastData=elapsed
   let a,b,da=260,db=260
   for(const l of rooms7.data.lights){
    const d=(l.pos[0]-pos.x)**2+(l.pos[1]-pos.y)**2+(l.pos[2]-pos.z)**2
    if(d<da){b=a;db=da;a=l;da=d}else if(d<db){b=l;db=d}
   }
   localLights[0].next=a;localLights[1].next=b
  }
  for(const slot of localLights){
   const change=slot.current!==slot.next,target=change?0:(slot.current?.power||0)*(.15+.31*inside+.65*night)*(1-cover*.09)
   slot.p.intensity+=(target-slot.p.intensity)*Math.min(1,dt*(change?15:5))
   if(change&&slot.p.intensity<1){slot.current=slot.next;if(slot.current)slot.p.position.fromArray(slot.current.pos)}
  }
  if(elapsed-lastSound>.13){
   lastSound=elapsed;camera.getWorldDirection(aim);sound.update(st,pos,inside,day,u.eRain.value,u.eWind.value,clamp(-aim.x*.81,-.9,.9))
  }
 }
 return {api,st,draw,bind:surfaces.bind,uniforms:u,sound,get indoor(){return inside},get hour(){return hour}}
}
