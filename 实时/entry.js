document.getElementById('enter').addEventListener('click',e=>{
 const c=document.createElement('canvas')
 let supported=false
 try{const gl=c.getContext('webgl2',{failIfMajorPerformanceCaveat:true});if(gl){supported=gl.getParameter(gl.MAX_TEXTURE_SIZE)>=4096;gl.getExtension('WEBGL_lose_context')?.loseContext()}}catch{}
 if(!supported||navigator.connection?.saveData||navigator.deviceMemory<=2){e.preventDefault();location.href='lite.html?reason=performance'}
})
