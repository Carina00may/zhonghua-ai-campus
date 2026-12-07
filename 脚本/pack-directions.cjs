// Repack only the normal and tangent streams of the four largest startup GLBs.
// Vertex positions, indices, materials and all other encoded streams are copied exactly.
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const {MeshoptEncoder,MeshoptDecoder} = require('meshoptimizer')
const ext = 'EXT_meshopt_compression'
const align = n => (n+3) & ~3

function pack(file) {
 const input=fs.readFileSync(file), end=20+input.readUInt32LE(12)
 const doc=JSON.parse(input.subarray(20,end)), original=input.subarray(end+8)
 const virtual=doc.buffers.findIndex(b=>b.extensions?.[ext]?.fallback)
 assert(virtual>=0)
 const directions=new Map()
 for(const mesh of doc.meshes) for(const p of mesh.primitives) for(const name of ['NORMAL','TANGENT']){
  if(p.attributes[name]===undefined)continue
  const a=doc.accessors[p.attributes[name]]
  if(a.componentType===5126) directions.set(a.bufferView,a)
 }
 if(!directions.size)return
 const parts=[];let offset=0,decoded=0,maxDegrees=0
 for(const [i,view] of doc.bufferViews.entries()){
  let encoded=view.extensions?.[ext]
  const src=encoded||view
  if(src.buffer!==0)continue // External, shared textures.
  let bytes=original.subarray(src.byteOffset||0,(src.byteOffset||0)+src.byteLength)
  const a=directions.get(i)
  if(a){
   const n=a.count, components=a.type==='VEC3'?3:4
   assert(!a.byteOffset && !a.sparse && !a.min && !a.max && view.byteLength===n*components*4)
   assert.equal(doc.accessors.filter(other=>other.bufferView===i).length,1)
   const raw=new Float32Array(n*components)
   if(encoded)MeshoptDecoder.decodeGltfBuffer(new Uint8Array(raw.buffer),n,components*4,bytes,encoded.mode,encoded.filter)
   else new Uint8Array(raw.buffer).set(bytes)
   const unit=new Float32Array(n*4)
   for(let k=0;k<n;k++){
    const p=k*components,j=k*4
    unit[j]=raw[p];unit[j+1]=raw[p+1];unit[j+2]=raw[p+2];unit[j+3]=components===4?raw[p+3]:0
   }
   const stride=8,filtered=MeshoptEncoder.encodeFilterOct(unit,n,stride,12)
   bytes=MeshoptEncoder.encodeGltfBuffer(filtered,n,stride,'ATTRIBUTES')
   const verified=new Int16Array(n*4)
   MeshoptDecoder.decodeGltfBuffer(new Uint8Array(verified.buffer),n,stride,bytes,'ATTRIBUTES','OCTAHEDRAL')
   for(let j=0;j<verified.length;j+=4){
    const x=unit[j],y=unit[j+1],z=unit[j+2],u=verified[j],v=verified[j+1],w=verified[j+2]
    const denom=Math.hypot(x,y,z)*Math.hypot(u,v,w)
    if(!denom)throw Error('Invalid direction in '+file)
    const cosine=Math.min(1,Math.max(-1,(x*u+y*v+z*w)/denom))
    maxDegrees=Math.max(maxDegrees,Math.acos(cosine)*180/Math.PI)
    if(components===4)assert.equal(Math.sign(verified[j+3]),Math.sign(unit[j+3]))
   }
   a.componentType=5122;a.normalized=true
   view.byteLength=n*stride;view.byteStride=stride;view.buffer=virtual
   encoded={buffer:0,byteLength:bytes.length,byteStride:stride,count:n,mode:'ATTRIBUTES',filter:'OCTAHEDRAL'}
   view.extensions={...view.extensions,[ext]:encoded}
  }
  if(encoded){
   encoded.byteOffset=offset
   view.byteOffset=decoded;decoded+=align(view.byteLength)
  }else view.byteOffset=offset
  parts.push(bytes,Buffer.alloc(align(bytes.length)-bytes.length));offset+=align(bytes.length)
 }
 assert(maxDegrees<.1,'Direction error: '+maxDegrees)
 for(const key of ['extensionsUsed','extensionsRequired'])doc[key]=[...new Set([...doc[key],'KHR_mesh_quantization'])]
 doc.buffers[0].byteLength=offset;doc.buffers[virtual].byteLength=decoded
 const header=Buffer.from(JSON.stringify(doc)),length=align(header.length)
 const head=Buffer.from(input.subarray(0,20));head.writeUInt32LE(28+length+offset,8);head.writeUInt32LE(length,12)
 const chunk=Buffer.alloc(8);chunk.writeUInt32LE(offset);chunk.write('BIN\0',4,'ascii')
 const output=Buffer.concat([head,header,Buffer.alloc(length-header.length,32),chunk,...parts])
 fs.writeFileSync(file,output)
 console.log(path.basename(file),input.length,'→',output.length,'max angle',maxDegrees.toFixed(4),'degrees')
}
Promise.all([MeshoptEncoder.ready,MeshoptDecoder.ready]).then(()=>{
 for(const name of ['west','plaza','teaching','avenue'])pack(path.join(__dirname,'../实时',name+'.glb'))
}).catch(e=>{console.error(e);process.exitCode=1})
