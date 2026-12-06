document.addEventListener('webglcontextlost',e=>{e.preventDefault();location.replace('lite.html?reason=gpu')},true)
const timer=setTimeout(()=>{const el=document.getElementById('retry3d');if(el)el.hidden=false},18000)
import('./preview.js').catch(()=>location.replace('lite.html?reason=load'))
