import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { GLTFLoader } from './campus-loader.js'

export const campusHome = [[205,184,254],[-14,4,14]]

// This renderer only redraws when the camera changes. The main scene can build
// its lighting probes without replacing the visible frame or stealing input.
export function startOpeningOverview() {
 const container = document.getElementById('openingView')
 let stopped = false, touched = false, renderer, orbit, model, camera
 function render() { renderer.render(scene,camera) }
 function resize() {
  camera.aspect = container.clientWidth / Math.max(1,container.clientHeight)
  camera.updateProjectionMatrix()
  renderer.setSize(container.clientWidth, container.clientHeight, false)
  render()
 }
 const scene = new T.Scene()
 scene.background = new T.Color('#d5e2e4')
 scene.fog = new T.FogExp2('#d5e2e4',.00085)
 const releaseModel = root => root.traverse(o=>{
  if (o.isMesh) {o.geometry.dispose();o.material.dispose()}
 })
 const stop = () => {
  if(stopped)return null
  stopped = true
  const pose = touched && orbit ? [camera.position.toArray(),orbit.target.toArray()] : null
  removeEventListener('resize',resize)
  orbit?.dispose()
  if (model) releaseModel(model)
  if (renderer) {
   renderer.domElement.remove()
   renderer.dispose()
   renderer.forceContextLoss()
  }
  return pose
 }
 new GLTFLoader().loadAsync('overview.glb').then(g=>{
  if (stopped) {releaseModel(g.scene);return}
  model = g.scene
  renderer = new T.WebGLRenderer({antialias:true,alpha:false})
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
  container.append(renderer.domElement)
  camera = new T.PerspectiveCamera(43,1,1,1600)
  camera.position.fromArray(campusHome[0])
  orbit = new OrbitControls(camera,renderer.domElement)
  orbit.target.fromArray(campusHome[1])
  orbit.minDistance = 70
  orbit.maxDistance = 720
  orbit.maxPolarAngle = Math.PI * .47
  orbit.enablePan = false
  scene.add(model);orbit.update();resize()
  orbit.addEventListener('start',()=>{touched=true})
  orbit.addEventListener('change',render)
  addEventListener('resize',resize)
  renderer.domElement.addEventListener('webglcontextlost',()=>{
   stop();document.getElementById('overviewHint').hidden=true
  },{once:true})
  document.getElementById('overviewHint').hidden = false
  if(!document.getElementById('loadBar').value) document.getElementById('loadLabel').textContent='正在加载完整漫游'
  performance.mark('campus-overview-ready')
 }).catch(()=>{if(!stopped)stop()})
 return stop
}
