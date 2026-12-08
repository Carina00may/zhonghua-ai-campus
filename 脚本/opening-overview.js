import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

export const campusHome = [[205,184,254],[-14,4,14]]

export function startOpeningOverview(renderer,loading) {
 const container=document.getElementById('openingView'),canvas=renderer.domElement
 container.append(canvas)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(43,1,1,1600)
 scene.background=new T.Color('#d5e2e4')
 scene.fog=new T.FogExp2('#d5e2e4',.00085)
 camera.position.fromArray(campusHome[0])
 const orbit=new OrbitControls(camera,canvas)
 orbit.target.fromArray(campusHome[1]);orbit.update()
 orbit.minDistance=70;orbit.maxDistance=720;orbit.maxPolarAngle=Math.PI*.47;orbit.enablePan=false
 let touched=false,finished=false
 function render(){if(!finished&&!document.hidden)renderer.render(scene,camera)}
 function resize(){
  camera.aspect=container.clientWidth/Math.max(1,container.clientHeight)
  camera.updateProjectionMatrix()
  renderer.setSize(container.clientWidth,container.clientHeight,false)
  render()
 }
 loading.then(({scene:model})=>{
  if(finished)return
  scene.add(model)
  resize()
  document.getElementById('loading').classList.add('overviewReady')
  document.getElementById('overviewHint').hidden=false
  performance.mark('campus-overview-ready')
 },()=>{})
 orbit.addEventListener('start',()=>{touched=true})
 orbit.addEventListener('change',render)
 addEventListener('resize',resize)
 return ()=>{
  finished=true
  const pose=touched?[camera.position.toArray(),orbit.target.toArray()]:null
  removeEventListener('resize',resize);orbit.dispose()
  document.querySelector('main').prepend(canvas)
  return pose
 }
}
