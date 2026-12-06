import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { GLTFLoader } from './campus-loader.js'

async function start() {
  const viewport = document.querySelector('#viewer')
  const renderer = new THREE.WebGLRenderer({antialias:true,alpha:true})
  viewport.append(renderer.domElement)
  renderer.setPixelRatio(Math.min(2,devicePixelRatio))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  const scene = new THREE.Scene()
  const environment = new RoomEnvironment()
  const generator = new THREE.PMREMGenerator(renderer)
  scene.environment = generator.fromScene(environment,0.04).texture
  environment.dispose()
  generator.dispose()
  const sun = new THREE.DirectionalLight(0xfff1d7,2)
  sun.position.set(4,6,3)
  scene.add(sun, new THREE.HemisphereLight(0xf1fffa,0x888c77,1.1))
  const camera = new THREE.PerspectiveCamera(32,1,0.01,50)
  const controls = new OrbitControls(camera,renderer.domElement)
  controls.enablePan = false
  controls.enableZoom = false
  controls.enableDamping = true
  const model = await new GLTFLoader().loadAsync('./assets/ZHI-01.glb')
  const box = new THREE.Box3().setFromObject(model.scene)
  const center = box.getCenter(new THREE.Vector3())
  const size = box.getSize(new THREE.Vector3())
  model.scene.position.sub(center)
  scene.add(model.scene)
  const mixer = new THREE.AnimationMixer(model.scene)
  if (model.animations.length) mixer.clipAction(model.animations[0]).play()
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const direction = new THREE.Vector3(0.9,0.4,1.7).normalize()
  function resize() {
    const {width,height} = viewport.getBoundingClientRect()
    renderer.setSize(width,height,false)
    camera.aspect = width/height
    camera.position.copy(direction).multiplyScalar(Math.max(size.y,size.length()/camera.aspect*.7)*2.45)
    camera.updateProjectionMatrix()
    controls.update()
  }
  new ResizeObserver(resize).observe(viewport)
  resize()
  document.querySelector('#model-status').textContent = '小知 · 拖动可旋转'
  const clock = new THREE.Clock()
  renderer.setAnimationLoop(() => {
    if (!reduced) mixer.update(Math.min(clock.getDelta(),0.05))
    controls.update()
    renderer.render(scene,camera)
  })
}
start().catch(() => { document.querySelector('#model-status').textContent = '此设备可使用文字导览。' })
