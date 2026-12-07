// node pack_models.cjs uncompressed-directory output-directory verification.json
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const { MeshoptEncoder, MeshoptDecoder } = require('meshoptimizer')
const ext = 'EXT_meshopt_compression'
const align = n => Math.ceil(n / 4) * 4

function encode(file, name) {
  const endJSON = 20 + file.readUInt32LE(12)
  const doc = JSON.parse(file.subarray(20, endJSON))
  assert.equal(doc.buffers.length, 1, 'Expected one unpacked GLB binary chunk')
  const districts = {'reading.glb':'ZHC-004','juewen.glb':'ZHC-004','juewen-shell.glb':'ZHC-004','field.glb':'ZHC-009',
    'theatre.glb':'ZHC-008','剧场灯面.glb':'ZHC-008','dock.glb':'RIVER','eight.glb':'RIVER','river-ends.glb':'RIVER'}
  for (const n of doc.nodes || []) {
    const building = n.name?.match(/^(ZHC-(?:[0-9]{3}|P[0-9]+))(?=\s|$)/)?.[1] || districts[name]
    if (building) n.extras = {...n.extras, buildingId:building}
  }
  const source = file.subarray(endJSON + 8)
  const accessors = new Map()
  for (const a of doc.accessors) {
    if (accessors.has(a.bufferView)) accessors.set(a.bufferView, null)
    else accessors.set(a.bufferView, a)
  }
  const parts = []
  let written = 0
  let decodedLength = 0
  let streams = 0
  for (const [i, v] of doc.bufferViews.entries()) {
    const a = accessors.get(i)
    const start = v.byteOffset || 0
    const original = source.subarray(start, start + v.byteLength)
    const stride = a && (v.byteStride || v.byteLength / a.count)
    const mode = v.target === 34963 ? 'INDICES' : 'ATTRIBUTES'
    let bytes = original
    if (a && !a.byteOffset && v.byteLength > 128 && stride * a.count === v.byteLength &&
        Number.isInteger(stride) && (mode === 'INDICES' ? [2,4].includes(stride) : stride % 4 === 0 && stride <= 256)) {
      const packed = MeshoptEncoder.encodeGltfBuffer(original, a.count, stride, mode)
      if (packed.length + 144 < original.length) {
        const decoded = Buffer.alloc(v.byteLength)
        MeshoptDecoder.decodeGltfBuffer(decoded, a.count, stride, packed, mode)
        assert(original.equals(decoded), 'Roundtrip mismatch for view ' + i)
        bytes = packed
        v.extensions = { ...v.extensions, [ext]: {
          buffer: 0, byteOffset: written, byteLength: packed.length, byteStride: stride, count: a.count, mode,
        } }
        v.buffer = 1
        v.byteOffset = decodedLength
        decodedLength += align(original.length)
        streams++
      }
    }
    if (bytes === original) v.byteOffset = written
    parts.push(bytes, Buffer.alloc(align(bytes.length) - bytes.length))
    written += align(bytes.length)
  }
  doc.buffers = [{ byteLength: written }]
  if (streams) {
    doc.buffers.push({ byteLength: decodedLength, extensions: { [ext]: { fallback: true } } })
    for (const key of ['extensionsUsed', 'extensionsRequired']) doc[key] = [...new Set([...(doc[key] || []), ext])]
  }
  const json = Buffer.from(JSON.stringify(doc))
  const jsonLength = align(json.length)
  const header = Buffer.alloc(20)
  file.copy(header, 0, 0, 20)
  header.writeUInt32LE(28 + jsonLength + written, 8)
  header.writeUInt32LE(jsonLength, 12)
  const binHeader = Buffer.alloc(8)
  binHeader.writeUInt32LE(written, 0)
  binHeader.writeUInt32LE(0x004e4942, 4)
  return { file: Buffer.concat([header, json, Buffer.alloc(jsonLength - json.length, 32), binHeader, ...parts]), streams }
}

async function main() {
  const [sourceDir, outDir, report] = process.argv.slice(2)
  await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready])
  fs.mkdirSync(outDir, {recursive:true})
  const rows = []
  for (const name of fs.readdirSync(sourceDir).filter(name=>name.endsWith('.glb'))) {
    const src = fs.readFileSync(path.join(sourceDir, name))
    const packed = encode(src, name)
    fs.writeFileSync(path.join(outDir,name), packed.file)
    rows.push({name, sourceBytes:src.length, packedBytes:packed.file.length, byteVerifiedViews:packed.streams})
  }
  fs.writeFileSync(report, JSON.stringify(rows, null, 2))
  console.log('Verified', rows.reduce((n,r)=>n+r.byteVerifiedViews,0),'compressed streams')
}
module.exports = { encode }
if (require.main === module) main().catch(e=>{console.error(e);process.exitCode=1})
