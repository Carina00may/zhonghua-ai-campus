let losses=0,timeout
const lite=()=>location.replace('lite.html?reason=gpu')
document.addEventListener('webglcontextlost',event=>{
 event.preventDefault()
 if(++losses>1){lite();return}
 document.body.dataset.gpu='lost'
 document.getElementById('gpuRecovery').hidden=false
 timeout=setTimeout(lite,8000)
},true)
document.addEventListener('webglcontextrestored',()=>{
 if(!window.campusTest){lite();return}
 clearTimeout(timeout)
},true)
const timer=setTimeout(()=>{
 const link=document.getElementById('retry3d')
 if(link&&!window.campusTest){link.href=location.href;link.hidden=false}
},18000)
import('./preview.js?v=6b1b8f04c488').catch(()=>location.replace('lite.html?reason=load'))
