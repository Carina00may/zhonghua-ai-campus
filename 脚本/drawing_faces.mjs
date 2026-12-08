// Emit world-space exterior triangles from the same GLB as the opening overview.
import {readFile} from 'node:fs/promises'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'meshoptimizer'
import {Vector3} from 'three'

await MeshoptDecoder.ready
const asset = await readFile(new URL('../实时/overview.glb',import.meta.url))
const {scene} = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(
  asset.buffer.slice(asset.byteOffset,asset.byteOffset+asset.byteLength),'')
scene.updateMatrixWorld(true)
const triangles = []
const point = new Vector3()
scene.traverse(mesh=>{
  if(!mesh.isMesh || !mesh.userData.building)return
  const positions=mesh.geometry.getAttribute('position'),index=mesh.geometry.index
  for(let i=0;i<index.count;i+=3){
    const face=[mesh.userData.building]
    for(let j=i;j<i+3;j++){
      point.fromBufferAttribute(positions,index.getX(j)).applyMatrix4(mesh.matrixWorld)
      face.push(point.toArray())
    }
    triangles.push(face)
  }
})
process.stdout.write(JSON.stringify(triangles))
