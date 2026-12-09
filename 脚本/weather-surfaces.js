import * as T from 'three'
const noise=`
float cHash(vec2 p){return fract(sin(dot(mod(p,217.),vec2(37.17,79.63)))*4375.13);}
float cNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(cHash(i),cHash(i+vec2(1,0)),f.x),mix(cHash(i+vec2(0,1)),cHash(i+1.),f.x),f.y);}
`
function leafAnchors(g){
 if(g.getAttribute('leafCenter'))return
 const p=g.attributes.position,index=g.index,leader=new Int32Array(p.count),keys=new Map()
 const root=i=>{while(leader[i]!==i){leader[i]=leader[leader[i]];i=leader[i]}return i}
 for(let i=0;i<p.count;i++){
  const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*10000)).join('/');leader[i]=keys.get(k)??i;keys.set(k,i)
 }
 for(let i=0;i<(index?.count||p.count);i+=3){
  const a=root(index?index.getX(i):i)
  leader[root(index?index.getX(i+1):i+1)]=a;leader[root(index?index.getX(i+2):i+2)]=a
 }
 const sums=new Map(),arr=new Float32Array(p.count*3)
 for(let i=0;i<p.count;i++){const r=root(i),v=sums.get(r)||[0,0,0,0];v[0]+=p.getX(i);v[1]+=p.getY(i);v[2]+=p.getZ(i);v[3]++;sums.set(r,v)}
 for(let i=0;i<p.count;i++){const v=sums.get(root(i));for(let j=0;j<3;j++)arr[i*3+j]=v[j]/v[3]}
 g.setAttribute('leafCenter',new T.BufferAttribute(arr,3))
}
export function surfaceWeather(uniforms){
 const seen=new WeakSet(),plantMats=new Map(),materials=[]
 function bind(o,k){
  if(!o.isMesh||!o.material?.isMeshStandardMaterial)return
  const original=o.material,mname=original.name,meshName=o.name+' '+(o.parent?.name||'')
  const localBuilding=k==='juewen'||o.userData.building==='ZHC-004',vertexAccess=!!o.geometry.getAttribute('_accessibility')
  const avenueLeaf=k==='avenue'&&/阔叶/.test(mname)
  const reed=mname==='11 河岸草叶'
  const plant=reed||avenueLeaf||k==='planting'&&/植被叶色|叶色|草叶|草花|芒草/.test(mname)
  const decid=avenueLeaf||plant&&/落叶乔木/.test(meshName),twig=k==='planting'&&/树皮/.test(mname)
  if(plant){
   const key=original.uuid+(decid?'decid':'ground')
   if(!plantMats.has(key)){
    const clone=original.clone()
    clone.addEventListener('dispose',()=>plantMats.delete(key))
    plantMats.set(key,clone)
   }
   o.material=plantMats.get(key);if(decid)leafAnchors(o.geometry)
  }
  const m=o.material;if(seen.has(m))return;seen.add(m)
  const glass=/玻璃/.test(mname),water=/朱雀河/.test(mname),grass=/草坪|秋草与裸土|场边种植土|远景草木地/.test(mname)
  const sward=mname==='P2 草坪',pavers=/板铺步道|广场灰砖|门前细缝灰石板/.test(mname)
  const pavement=/沥青|板铺步道|扇弧小料石|广场灰砖|门前细缝灰石板|扇形石铺/.test(mname)
  const stone=/混凝土|矿物墙面|水平石材|屋面|教学楼砂色|暖砂色露骨料|墙体/.test(mname)
  const pool=mname==='17 池水'
  const polished=/公共空间地坪|抛光|前厅浅石面|餐厅楼板|公共地面细粒石|枫木拼板/.test(mname)
  const aggregate=/抛光水磨石|公共地面细粒石|公共空间地坪|餐厅楼板|暖砂色露骨料|粗磨花岗石|教学楼砂色|校门 · 浅灰清水|15 细骨料/.test(mname)
  const auditorium=/炭灰座椅软包|反声顶浅色面|厅壁哑光灰|舞台与阶梯木面|舞台深色/.test(mname)
  const court=/枫木拼板/.test(mname)
  const panel=/校门 · 浅灰清水/.test(mname),asphalt=/道路沥青/.test(mname)
  const wood=/枫木拼板|白蜡木|阶梯木面|体育木地板/.test(mname),fabric=/软包|织物/.test(mname),metal=/窗框|阳极铝|喷粉金属/.test(mname)
  const lamp=/灯具乳白|乳白漫射|07 线灯/.test(mname)
  if(glass||water||lamp){
   const row={m,glass,water,lamp,original:m.envMapIntensity}
   materials.push(row)
   m.addEventListener('dispose',()=>{const i=materials.indexOf(row);if(i>=0)materials.splice(i,1)})
  }
  // The baked visibility field also reaches soffits, reveals and untextured room surfaces.
  const prior=m.onBeforeCompile.bind(m),key=m.customProgramCacheKey()
  m.onBeforeCompile=(shader,r)=>{
   prior(shader,r);Object.assign(shader.uniforms,uniforms)
   shader.vertexShader=`${vertexAccess?'attribute float _accessibility;varying float fAccess;':''}varying vec3 wPosition; uniform float eClock,eWind,eWinter; ${decid?'attribute vec3 leafCenter;':''}\n`+shader.vertexShader
   shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`
    ${vertexAccess?'fAccess=_accessibility;':''}
    vec4 wStart=vec4(transformed,1.);
    #ifdef USE_INSTANCING
    wStart=instanceMatrix*wStart;
    #endif
    wPosition=(modelMatrix*wStart).xyz;
    ${plant||twig?`float phase=wPosition.x*.37+wPosition.z*.21;
     float nearWind=1.-smoothstep(50.,190.,distance(cameraPosition,wPosition));
     transformed.x+=nearWind*eWind*${twig?'.009':decid?'.022':'.068'}*pow(clamp(position.y+${reed?'1.0':'0.0'},0.,1.),2.)*(sin(phase+eClock*1.43)+.28*sin(phase*2.13+eClock*2.31));
     ${decid?'transformed=leafCenter+(transformed-leafCenter)*mix('+ (avenueLeaf?'1.0':'1.77') +',.09,smoothstep(.0,.96,eWinter));':''}`:''}
    #include <project_vertex>`)
   shader.fragmentShader=`${vertexAccess?'varying float fAccess;':''}${localBuilding?'uniform highp sampler3D localSky;':''}varying vec3 wPosition; uniform float eClock,eWind,eWet,eRain,eSnow,eNight,eWinter,eWater;uniform vec3 eLeaf,eGrass,eWake; ${water?'uniform sampler2D riverImage; uniform float riverMix; uniform mat4 riverProjection;':''}${polished||pool?'uniform sampler2D floorImage;uniform mat4 floorProjection;uniform float floorHeight,floorAmount;':''}${glass?'uniform sampler2D facadeMap;uniform mat4 facadeMatrix;uniform vec4 facadePlane;uniform float facadeMix;':''}uniform sampler2D swardField,mineralTile;uniform sampler2D roofMap,groundContext,swardMap,gateContact; uniform highp sampler3D skyAccess; uniform float eAutumn;\n`+noise+shader.fragmentShader
   shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float outsideRoof=texture2D(roofMap,(wPosition.xz+vec2(320.,280.))/640.).r*42.5;
    float exposed=smoothstep(-.8,.0,wPosition.y-outsideRoof);
    float wetPattern=cNoise(wPosition.xz*.19)*.60+.4*cNoise(wPosition.xz*.61);
    float dampness=eWet*${plant?'1.':glass||stone?'mix(.40,1.,exposed)':'exposed'};
    vec2 contextRG=texture2D(groundContext,(wPosition.xz+vec2(320.,280.))/640.).rg;
    float puddle=smoothstep(.64,.79,wetPattern)*dampness;
    ${plant?`diffuseColor.rgb*=mix(vec3(1.),${decid?'eLeaf':'eGrass'},.32+.67*cNoise(wPosition.xz*.045));`:''}
    ${wood||fabric||metal||stone?`vec2 grainUV=vec2(wPosition.x+wPosition.y*.49,wPosition.z+wPosition.y*.81)*${wood?'vec2(7.,78.)':fabric?'vec2(180.,205.)':metal?'vec2(32.,80.)':'vec2(5.,8.)'};
     float resolved=1.-smoothstep(.12,.7,max(fwidth(grainUV.x),fwidth(grainUV.y)));
     float grain=(cNoise(grainUV)-.5)*resolved;
     diffuseColor.rgb*=1.+grain*${wood?'.19':fabric?'.14':'.067'};`:''}
    ${aggregate?`vec3 faceN=abs(normalize(cross(dFdx(wPosition),dFdy(wPosition))));
     vec2 mineralUV=faceN.y>.72?wPosition.xz:vec2(faceN.x>faceN.z?wPosition.z:wPosition.x,wPosition.y);
     vec3 chip=texture2D(mineralTile,mineralUV/.68).rgb;
     diffuseColor.rgb*=1.+(chip.r-.498)*${polished?1.65:.78};
     ${polished?`vec2 grid=mineralUV/1.0;vec2 footprint=max(fwidth(grid),.00005);
     vec2 edge=abs(fract(grid+.5)-.5);vec2 seam=(1.-smoothstep(vec2(.0008),vec2(.0008)+footprint,edge))/(1.+footprint*90.);
     diffuseColor.rgb*=1.-max(seam.x,seam.y)*.42;`:''}`:''}
    ${panel?`vec2 formUV=vec2(dot(wPosition.xz,vec2(.573576,-.819152)),wPosition.y);
     float mottling=cNoise(formUV*2.2)*.36+cNoise(formUV*10.6)*.39+cNoise(formUV*25.)*.25;
     float sand=cNoise(formUV*230.)*(1.-smoothstep(.2,1.,max(fwidth(formUV.x),fwidth(formUV.y))*230.));
     diffuseColor.rgb*=.79+.37*mottling+.075*sand;`:''}
    ${asphalt?`vec2 gritUV=wPosition.xz*83.;float grit=(cNoise(gritUV)-.5)*(1.-smoothstep(.2,1.3,max(fwidth(gritUV.x),fwidth(gritUV.y))));diffuseColor.rgb*=(.91+.17*cNoise(wPosition.xz*.45)+grit*.28)*.84;`:''}
    ${grass?'diffuseColor.rgb*=eGrass;':''}
    ${sward?`vec2 soilUV=wPosition.xz/1.8;vec3 cutGrass=texture2D(swardMap,soilUV).rgb;
     vec3 rotatedGrass=texture2D(swardMap,mat2(.8,-.6,.6,.8)*soilUV*.79).rgb;
     float soilPatch=cNoise(wPosition.xz*.073)*.63+cNoise(wPosition.xz*.32)*.37;
     diffuseColor.rgb=mix(cutGrass,rotatedGrass,smoothstep(.27,.77,soilPatch))*(.72+.35*soilPatch)*eGrass*mix(vec3(.95,1.,.91),vec3(.86,.73,.57),eAutumn);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.18,.14,.076)*eGrass,.13*smoothstep(.61,.85,soilPatch));`:''}
    ${sward?`float vigor=smoothstep(.24,.75,texture2D(swardField,vec2(wPosition.x,-wPosition.z)/42.).r);
     diffuseColor.rgb*=mix(vec3(.52,.68,.46),vec3(1.49,1.16,.87),vigor);`:''}
    ${pavers?`vec2 pUV=wPosition.xz/vec2(.82,.43);pUV.x+=mod(floor(pUV.y),2.)*.5;
     vec2 edge=abs(fract(pUV+.5)-.5),footprint=max(fwidth(pUV),vec2(.0005));
     float joint=max((1.-smoothstep(.003,.003+footprint.x,edge.x))/(1.+footprint.x*35.),(1.-smoothstep(.005,.005+footprint.y,edge.y))/(1.+footprint.y*30.));
     diffuseColor.rgb*=1.-.31*joint;
     diffuseColor.rgb*=.964+.07*cHash(floor(pUV));`:''}
    ${pavement||stone||grass||plant?'diffuseColor.rgb*=1.-dampness*'+(pavement?'.32':'.15')+';':''}
    ${pavement||grass?`vec2 litterUV=wPosition.xz*5.;vec2 cell=floor(litterUV),leafUV=fract(litterUV)-.5;
     float seed=cHash(cell);float leaf=(1.-smoothstep(.14,.24,length(vec2(leafUV.x+leafUV.y*(seed-.5),leafUV.y*1.9))))*step(.82,seed)*contextRG.r*eAutumn;
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.15,.052),leaf*(1.-smoothstep(5.,24.,length(vViewPosition))));`:''}
    ${!water&&!glass&&!twig?`vec3 surfaceN=normalize(cross(dFdx(wPosition),dFdy(wPosition)));
     float deposit=eSnow*exposed*smoothstep(.48,.92,surfaceN.y)*(.42+.55*wetPattern);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.83),deposit*${plant?'.48':'.87'});`:''}`)
   shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    ${aggregate?'roughnessFactor=clamp(roughnessFactor+(chip.r-.50)*.26,.21,.94);':''}
    ${court?'roughnessFactor=clamp(roughnessFactor+.14,.39,.53);':''}
    ${wood||fabric||metal||stone?'roughnessFactor=clamp(roughnessFactor+grain*.14,.055,.98);':''}
    ${pavement?'roughnessFactor=mix(roughnessFactor,max(.14,roughnessFactor*.49),dampness);roughnessFactor=mix(roughnessFactor,.075,puddle*.79);':stone||plant?'roughnessFactor*=1.-.28*dampness;':''}`)
   shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    ${aggregate?`vec2 slopes=chip.gb-vec2(.502);vec3 axisU=faceN.y>.72||faceN.z>=faceN.x?vec3(1,0,0):vec3(0,0,1);vec3 axisV=faceN.y>.72?vec3(0,0,1):vec3(0,1,0);normal=normalize(normal+mat3(viewMatrix)*(axisU*slopes.x+axisV*slopes.y)*${polished?.15:.42});`:''}
    ${water?`vec2 waterUV=wPosition.xz;float atDistance=1.-smoothstep(22.,160.,length(vViewPosition));
     float gust=cNoise(waterUV*.21+eClock*.035),drift=cNoise(waterUV*.56-eClock*.028);
     vec2 slope=vec2(sin(dot(waterUV,vec2(2.3,1.1))+gust*8.+eClock*.92),cos(dot(waterUV,vec2(-1.2,2.6))+drift*5.-eClock*.74))*(.006+.014*eWind);
     slope+=vec2(cos(dot(waterUV,vec2(5.7,3.1))+drift*6.-eClock*1.34),sin(dot(waterUV,vec2(4.4,-3.6))+gust*5.+eClock*1.08))*.006;
     vec2 wakeDelta=wPosition.xz-eWake.xy;float behind=dot(wakeDelta,vec2(.996,.088)) - 6.;
     float wakeSide=dot(wakeDelta,vec2(-.088,.996));float edge=abs(wakeSide)-.29-max(0.,behind)*.18;
     float trail=eWake.z*smoothstep(0.,2.,behind)*(1.-smoothstep(3.,28.,behind))*exp(-abs(edge)*1.9);
     slope+=vec2(-.16,sign(wakeSide))*sin(edge*11.-eClock*1.5)*trail*.13;
     vec2 cell=floor(waterUV*2.),local=fract(waterUV*2.)-.5;float offset=cHash(cell);
     float radius=fract(eClock*.81+offset)*.73;float wave=length(local)-radius;
     slope+=normalize(local+.0001)*cos(wave*58.)*exp(-abs(wave)*16.)*(1.-radius)*eRain*.059;
     normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y)*atDistance*eWater);`:''}
    ${glass?`vec2 pane=vec2(wPosition.x+wPosition.z,wPosition.y);vec2 drop=fract(pane*vec2(57.,39.)+vec2(.2,eClock*.03))-.5;
     float bead=1.-smoothstep(.03,.17,length(drop*vec2(1.3,.8)));normal.xy+=drop*bead*eWet*.13*(1.-smoothstep(1.,7.,length(vViewPosition)));`:''}`)
   if(glass)shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`if(facadeMix>.5){
     float separation=abs(dot(vec4(wPosition,1.),facadePlane));
     float facing=abs(dot(inverseTransformDirection(normal,viewMatrix),facadePlane.xyz));
     vec4 clip=facadeMatrix*vec4(wPosition,1.);
     vec2 uv=clip.xy/max(.001,clip.w)*.5+.5;
     float border=smoothstep(.0,.035,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
     float mask=(1.-smoothstep(.12,.55,separation))*smoothstep(.94,.998,facing)*border;
     vec3 reflected=textureLod(facadeMap,clamp(uv,.001,.999),1.15).rgb;
     outgoingLight=mix(outgoingLight,reflected*.93,mask*.85);
     diffuseColor.a=mix(diffuseColor.a,.24+.65*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.),mask);
    }
    #include <opaque_fragment>`)
   if(plant)shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_begin>', '#include <lights_fragment_begin>\n reflectedLight.indirectDiffuse+=diffuseColor.rgb*.045;')
   if(!water&&!glass)shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
     vec3 sampleP=wPosition+inverseTransformDirection(normal,viewMatrix)*.42;
     float occlusion=texture(skyAccess,(sampleP.xzy+vec3(246.,144.,0.))/vec3(480.,380.,28.)).r;
     ${localBuilding?`vec3 localUV=(sampleP.xzy-vec3(12.,54.,0.))/vec3(112.,64.,20.);
     vec2 indoor=texture(localSky,clamp(localUV,.001,.999)).rg;
     if(all(greaterThan(localUV,vec3(0.)))&&all(lessThan(localUV,vec3(1.))))occlusion=max(occlusion,indoor.r*.93+indoor.g*.07);
     `:''}
     ${auditorium?`vec2 theaterOffset=wPosition.xz-vec2(-46.45997,143.0404);
      float along=dot(theaterOffset,vec2(.743145,.669131));
      float across=dot(theaterOffset,vec2(.669131,-.743145));
      float enclosed=smoothstep(7.,12.,along)*(1.-smoothstep(61.,64.,along))*smoothstep(2.,3.5,across)*(1.-smoothstep(26.5,29.,across));
      reflectedLight.indirectDiffuse*=mix(1.,.30,enclosed);
      reflectedLight.indirectSpecular*=mix(1.,.19,enclosed);
      reflectedLight.directDiffuse*=mix(1.,.35,enclosed);
      reflectedLight.directSpecular*=mix(1.,.26,enclosed);
      vec3 worldN=inverseTransformDirection(normal,viewMatrix);
      vec3 d0=vec3(-8.71,7.16,164.78)-wPosition,d1=vec3(-.55,7.16,155.72)-wPosition;
      float fill=(max(0.,dot(worldN,normalize(d0)))+0.12)/(1.+dot(d0,d0)*.095)
                +(max(0.,dot(worldN,normalize(d1)))+0.12)/(1.+dot(d1,d1)*.095);
      vec3 ceilingBounce=enclosed*diffuseColor.rgb*vec3(.89,.77,.61)*fill;`:''}
     ${vertexAccess?`reflectedLight.indirectDiffuse*=mix(.49,1.,fAccess);reflectedLight.indirectSpecular*=mix(.43,1.,fAccess);reflectedLight.directDiffuse*=mix(.70,1.,fAccess);`:''}
     reflectedLight.indirectDiffuse*=1.-.60*occlusion;
     reflectedLight.indirectSpecular*=1.-.43*occlusion;
     reflectedLight.directDiffuse*=1.-.13*occlusion;
     ${auditorium?'reflectedLight.indirectDiffuse+=ceilingBounce;':''}
     ${court?`vec2 glazingOffset=wPosition.xz-vec2(66.,84.);
       float windowFill=.20+.15*exp(-dot(glazingOffset,glazingOffset)*.0018);
       reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.98,.82,.62)*windowFill*(1.-eNight);`:''}
     ${pavement||grass?`vec2 gateDelta=wPosition.xz-vec2(73.209655,149.79822);
     vec2 gateUV=(vec2(dot(gateDelta,vec2(.573576,-.819152)),dot(gateDelta,vec2(.819152,.573576)))+vec2(40.,5.))/vec2(60.,24.);
     if(all(greaterThanEqual(gateUV,vec2(0.)))&&all(lessThanEqual(gateUV,vec2(1.)))&&wPosition.y<.30){
      float contact=texture2D(gateContact,gateUV).r;reflectedLight.indirectDiffuse*=1.-.67*contact;reflectedLight.directDiffuse*=1.-.38*contact;
     }`:''}`)
   if(pavement||grass)shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`outgoingLight+=contextRG.g*eNight*diffuseColor.rgb*vec3(1.5,.97,.48);
    #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
    vec3 reflectDir=reflect(normalize(wPosition-cameraPosition),inverseTransformDirection(normal,viewMatrix));
    outgoingLight=mix(outgoingLight,textureCubeUV(envMap,reflectDir,.17).rgb*(.09+.55*(1.-eNight)),puddle*.40*(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.)));
    #endif
    #include <opaque_fragment>`)
   if(pool)shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`float angle=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
    if(floorAmount>.5&&abs(floorHeight-.085)<.01){
     vec4 reflected=floorProjection*vec4(wPosition,1.);
     vec2 uv=reflected.xy/max(.01,reflected.w)*.5+.5;
     uv+=.0016*vec2(sin(wPosition.x*3.+eClock*.73),cos(wPosition.z*2.3-eClock*.56));
     float bounds=smoothstep(.0,.035,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
     outgoingLight=mix(outgoingLight,texture2D(floorImage,clamp(uv,.003,.997)).rgb,bounds*(.22+.72*angle));
    }
    diffuseColor.a=.20+.48*angle;
    #include <opaque_fragment>`)
   if(polished)shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`vec3 floorN=inverseTransformDirection(normal,viewMatrix);
    if(floorAmount>.5&&floorN.y>.76&&abs(wPosition.y-floorHeight)<.16){
     vec4 pClip=floorProjection*vec4(wPosition,1.);vec2 pUV=pClip.xy/max(.01,pClip.w)*.5+.5;
     float bounds=smoothstep(.0,.035,min(min(pUV.x,pUV.y),min(1.-pUV.x,1.-pUV.y)));
     float glancing=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
     vec2 radius=vec2(.0035,.007)*(1.+roughnessFactor*1.6);
     vec3 reflected=texture2D(floorImage,clamp(pUV,.002,.998)).rgb*.36;
     reflected+=.16*(texture2D(floorImage,clamp(pUV+radius,.002,.998)).rgb+texture2D(floorImage,clamp(pUV-radius,.002,.998)).rgb+texture2D(floorImage,clamp(pUV+vec2(-radius.x,radius.y),.002,.998)).rgb+texture2D(floorImage,clamp(pUV+vec2(radius.x,-radius.y),.002,.998)).rgb);
     outgoingLight=mix(outgoingLight,reflected*vec3(.89,.90,.88),bounds*(${court?'.045+.43':'.038+.21'}*glancing));
    }
    #include <opaque_fragment>`)
   if(water)shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`float nearBank=smoothstep(14.,23.,abs(wPosition.z-(-145.4+.089*wPosition.x)));
    if(riverMix>.5){
     vec4 reflClip=riverProjection*vec4(wPosition,1.);vec2 proj=reflClip.xy/max(.01,reflClip.w)*.5+.5;
     vec2 bend=slope*.21*atDistance;vec2 uv=proj+bend;
     float edges=smoothstep(.0,.045,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
     vec2 spread=(.0007+length(slope)*.035)*vec2(.7,1.);
     vec3 reflectedColor=texture2D(riverImage,clamp(uv,.003,.997)).rgb*.50+
      .25*(texture2D(riverImage,clamp(uv-spread,.003,.997)).rgb+texture2D(riverImage,clamp(uv+spread,.003,.997)).rgb);
     outgoingLight=mix(outgoingLight,vec3(.061,.130,.091)*(.12+.88*(1.-eNight)),.46);
     float fresnel=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
     outgoingLight=mix(outgoingLight*vec3(.79,.88,.81),reflectedColor*vec3(.80,.89,.83),edges*(.16+.44*fresnel));
    }
    outgoingLight=mix(outgoingLight,vec3(.09,.15,.105)*(.22+.78*(1.-eNight)),nearBank*.22);
    #include <opaque_fragment>`)
  }
  m.customProgramCacheKey=()=>key+['weather12',reed,auditorium,aggregate,court,vertexAccess,localBuilding,polished,pool,panel,asphalt,avenueLeaf,sward,pavers,plant,decid,twig,glass,water,grass,pavement,stone,wood,fabric,metal].join(':');m.needsUpdate=true
 }
 return {bind,materials,noise}
}
