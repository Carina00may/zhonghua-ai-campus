import * as T from 'three'

// The source stores each rooted clump once. Only tiles close to eye level enter the draw list.
export async function createTurf(scene,loader,uniforms){
 const [asset,raw]=await Promise.all([loader.loadAsync('turf.glb'),fetch('草坪点位.bin').then(r=>{if(!r.ok)throw Error('草坪点位');return r.arrayBuffer()})])
 const points=new Float32Array(raw),tiles=new Map(),tileSize=12,range={value:21},obj=new T.Object3D()
 const protos=[];asset.scene.traverse(o=>{if(o.isMesh)protos[Number(o.name.match(/(\d+)$/)[1])]=o})
 for(const o of protos){
  const m=o.material;m.side=T.DoubleSide;m.roughness=.89
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{swardRange:range,swardField:uniforms.swardField,eGrass:uniforms.eGrass,eClock:uniforms.eClock,eWind:uniforms.eWind})
   s.vertexShader='uniform float swardRange,eClock,eWind;varying float bladeHeight;varying vec2 rootUV;\n'+s.vertexShader
   s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    vec3 root=instanceMatrix[3].xyz;
    rootUV=vec2(root.x,-root.z)/42.;
    float fade=1.-smoothstep(swardRange*.65,swardRange,distance(cameraPosition,root));
    bladeHeight=smoothstep(.0,.07,position.y);
    transformed.y*=fade;
    transformed.x+=.005*eWind*sin(eClock*1.28+root.x*.6+root.z*.4)*bladeHeight*fade;
    transformed.xz*=.45+.55*fade;`)
   s.fragmentShader='uniform sampler2D swardField;uniform vec3 eGrass;varying float bladeHeight;varying vec2 rootUV;\n'+s.fragmentShader
   s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float vigor=smoothstep(.24,.75,texture2D(swardField,rootUV).r);
    diffuseColor.rgb*=eGrass*mix(.57,1.12,bladeHeight)*mix(vec3(.52,.68,.46),vec3(1.49,1.16,.87),vigor);`).replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
    reflectedLight.indirectDiffuse+=.055*bladeHeight*diffuseColor.rgb;`)
  }
 }
 for(let i=0;i<points.length;i+=6){
  const x=points[i],z=points[i+2],kind=points[i+5],a=Math.floor(x/tileSize),b=Math.floor(z/tileSize),key=a+','+b+','+kind
  if(!tiles.has(key))tiles.set(key,{x:(a+.5)*tileSize,z:(b+.5)*tileSize,kind,indices:[]})
  tiles.get(key).indices.push(i)
 }
 const group=new T.Group();group.name='近景修剪草叶';scene.add(group)
 for(const t of tiles.values()){
  const p=protos[t.kind],m=new T.InstancedMesh(p.geometry,p.material,t.indices.length)
  t.indices.forEach((i,j)=>{obj.position.set(points[i],points[i+1]-.001,points[i+2]);obj.rotation.y=-points[i+3];obj.scale.setScalar(points[i+4]);obj.updateMatrix();m.setMatrixAt(j,obj.matrix)})
  m.computeBoundingSphere();m.receiveShadow=true;m.visible=false;group.add(m);t.mesh=m;delete t.indices
 }
 let last=-1,acc=0
 return (dt,cam,level,sealed)=>{
  acc+=dt;const radius={low:13,mid:21,high:31}[level]
  if(acc<.13&&last===radius)return
  acc=0;last=range.value=radius;const R=(radius+tileSize*.73)**2
  for(const t of tiles.values())t.mesh.visible=!sealed&&(t.x-cam.position.x)**2+(t.z-cam.position.z)**2+cam.position.y**2<R
 }
}
