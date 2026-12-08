// Stamp the entry chain so Pages can serve old open tabs and fresh documents
// without preloading a different version from the one the module requests.
import {readFile,writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
const web=new URL('../实时/',import.meta.url)
const file=name=>new URL(name,web)
const hash=async name=>createHash('sha256').update(await readFile(file(name))).digest('hex').slice(0,12)
const stamp=async(content,name)=>content.replaceAll(new RegExp(name.replaceAll('.','\\.')+'\\?v=[a-zA-Z0-9]+','g'),name+'?v='+await hash(name))
let boot=await readFile(file('boot3d.js'),'utf8')
await writeFile(file('boot3d.js'),await stamp(boot,'preview.js'))
let html=await readFile(file('campus.html'),'utf8')
for(const name of ['preview.js','overview.glb','boot3d.js','journey.css'])html=await stamp(html,name)
await writeFile(file('campus.html'),html)
