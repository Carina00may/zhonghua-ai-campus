const fs=require('node:fs'),path=require('node:path')
const validator=require(process.env.GLTF_VALIDATOR||'gltf-validator')
const root=path.resolve(__dirname,'..'),dir=path.join(root,'实时')
;(async()=>{
 const results=[]
 for(const file of fs.readdirSync(dir).filter(v=>v.endsWith('.glb')).sort()){
  const doc=await validator.validateBytes(new Uint8Array(fs.readFileSync(path.join(dir,file))),{uri:file,externalResourceFunction:async uri=>new Uint8Array(await fs.promises.readFile(path.join(dir,decodeURIComponent(uri)))),maxIssues:200,ignoredIssues:['UNUSED_OBJECT']})
  const issue=doc.issues
  results.push({file,version:doc.validatorVersion,errors:issue.numErrors,warnings:issue.numWarnings,truncated:issue.truncated,issues:issue.messages.filter(m=>m.severity<2).slice(0,10)})
 }
 fs.writeFileSync(path.join(root,'核验/glTF规范校验.json'),JSON.stringify(results,null,2))
 console.log(results.filter(v=>v.errors||v.warnings).map(v=>[v.file,v.errors,v.warnings,v.issues[0]?.code]))
})().catch(e=>{console.error(e);process.exit(1)})
