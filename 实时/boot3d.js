document.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!e.target.closest('#openingView'))location.replace('lite.html?reason=gpu')},true)
const timer=setTimeout(()=>{const el=document.getElementById('retry3d');if(el){el.href=location.href;el.hidden=false}},18000)
import('./preview.js?v=overview1').catch(()=>location.replace('lite.html?reason=load'))
