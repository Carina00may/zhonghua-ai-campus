// Extract the exterior faces visible at campus scale from the shipped district models.
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer'
import { readFile, writeFile } from 'node:fs/promises'
import packer from './pack_models.cjs'

const web = new URL('../实时/', import.meta.url)
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready])
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
loader.register(parser => {
  parser.loadTexture = async () => new T.Texture()
  return { name: 'overview-material-colours' }
})
let positions, colours, indices, vertices
const overview = new T.Group()
const palette = new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
const groups = new Map()
let faceCount = 0
const a = new T.Vector3(), b = a.clone(), c = a.clone(), edge = a.clone(), normal = a.clone()
const sun = new T.Vector3(-.65,.85,.5).normalize()
function face(p, q, r, colour, minArea) {
  normal.crossVectors(edge.subVectors(q,p), normal.subVectors(r,p))
  if (normal.lengthSq() < 4 * minArea * minArea) return
  const light = .67 + .36 * Math.max(0,normal.normalize().dot(sun))
  const rgb = colour.toArray().map(v => Math.round(255 * Math.min(1,v*light)))
  for (const point of [p,q,r]) {
    // Keep centimetre-scale paving and painted markings on distinct planes.
    const xyz = [Math.round(point.x*50),Math.round(point.y*1000),Math.round(point.z*50)]
    const key = xyz.join(',')+';'+rgb.join(',')
    if (!vertices.has(key)) {
      vertices.set(key, vertices.size)
      positions.push(xyz[0]/50, xyz[1]/1000, xyz[2]/50)
      colours.push(...rgb,255)
    }
    indices.push(vertices.get(key))
  }
}
const crown = new T.IcosahedronGeometry(1,0).getAttribute('position')
const treeColour = new T.Color('#719460'), matrix = new T.Matrix4()
function tree(mesh) {
  const g = mesh.geometry
  g.computeBoundingBox()
  const center = g.boundingBox.getCenter(new T.Vector3())
  const radius = g.boundingBox.getSize(new T.Vector3()).multiplyScalar(.48)
  for (let i=0; i<(mesh.isInstancedMesh ? mesh.count : 1); i++) {
    if (mesh.isInstancedMesh) { mesh.getMatrixAt(i,matrix); matrix.premultiply(mesh.matrixWorld) }
    else matrix.copy(mesh.matrixWorld)
    for(let j=0;j<crown.count;j+=3) {
      for(const [k,v] of [a,b,c].entries()) v.fromBufferAttribute(crown,j+k).multiply(radius).add(center).applyMatrix4(matrix)
      face(a,b,c,treeColour,.01)
    }
  }
}
for (const district of ['site','teaching','yanpei-shell','west','plaza','field','juewen-shell','entrance','planting','perimeter']) {
  const buffer = await readFile(new URL(district+'.glb',web))
  const {scene} = await loader.parseAsync(buffer.buffer.slice(buffer.byteOffset,buffer.byteOffset+buffer.byteLength),'')
  scene.updateMatrixWorld(true)
  scene.traverse(mesh => {
    if (!mesh.isMesh) return
    let id = mesh.userData.buildingId
    for(let n=mesh; n && !id; n=n.parent) id=n.userData.buildingId || n.name.match(/^ZHC-[0-9A-Z]+/)?.[0]
    if (!id && district==='plaza' && !/草缘|广场扇形|低位灯/.test(mesh.name)) id='ZHC-008'
    const key = [district,id||''].join('/')
    if(!groups.has(key)) groups.set(key,{positions:[], colours:[], indices:[], vertices:new Map()})
    ;({positions,colours,indices,vertices}=groups.get(key))
    const mat = mesh.material
    if (district === 'planting') {
      if (/植被叶色/.test(mat.name) && /落叶乔木/.test(mesh.name+' '+mesh.parent.name)) tree(mesh)
      return
    }
    if(district==='perimeter'&&!/细骨料清水基座/.test(mat.name))return
    const pos = mesh.geometry.getAttribute('position'), idx = mesh.geometry.index
    const colour = mat.color.clone()
    if (/玻璃/.test(mat.name)) colour.set('#91afb2')
    else if (/朱雀河|池水/.test(mat.name)) colour.set('#68a3aa')
    else if (mat.name === '17 场心草皮近景') colour.set('#4a6f36')
    else if (mat.name === '17 跑道基面近景') colour.set('#597778')
    const threshold = district === 'field' || /地面|步道|铺装|小径/.test(mesh.name) ? .002 : .45
    const copies=district==='perimeter'&&mesh.isInstancedMesh?mesh.count:1
    for(let i=0;i<copies;i++){
      if(district==='perimeter'&&mesh.isInstancedMesh){mesh.getMatrixAt(i,matrix);matrix.premultiply(mesh.matrixWorld)}
      else matrix.copy(mesh.matrixWorld)
      for(let j=0;j<(idx?.count??pos.count);j+=3){
        for(const [k,v] of [a,b,c].entries())v.fromBufferAttribute(pos,idx?idx.getX(j+k):j+k).applyMatrix4(matrix)
        face(a,b,c,colour,threshold)
      }
    }
  })
}
for(const [key,{positions,colours,indices}] of groups){
  if(!indices.length)continue
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geo.setAttribute('color',new T.Uint8BufferAttribute(colours,4,true))
  geo.setIndex(indices)
  const mesh=new T.Mesh(geo,palette)
  const [district,id]=key.split('/')
  mesh.userData={district,building:id}
  overview.add(mesh)
  faceCount+=indices.length/3
}
// The exporter uses FileReader for Blob conversion in browsers.
globalThis.FileReader = class {
  readAsArrayBuffer(blob) { blob.arrayBuffer().then(data=>{this.result=data;this.onloadend()}) }
}
const raw = await new GLTFExporter().parseAsync(overview,{binary:true})
const packed = packer.encode(Buffer.from(raw),'overview.glb').file
await writeFile(new URL('overview.glb',web),packed)
console.log(faceCount,'triangles,',packed.length,'bytes')
