const $=id=>document.getElementById(id)

export function invitation(copy,config){
 const fields={letterEn:'eyebrow',letterTitle:'title',letterSchool:'school',letterSig:'signature',reviewNote:'review'}
 for(const [id,key] of Object.entries(fields))$(id).textContent=copy[key]
 $('visitStatus').textContent=config.status
 $('letterFree').addEventListener('click',()=>{for(const area of ['sessionStorage','localStorage'])try{window[area].setItem('campusVisitLater','1')}catch{}})
 for(const line of [copy.lead.join('\n'),copy.body,copy.closing]){
  const p=document.createElement('p');p.style.whiteSpace='pre-line';p.textContent=line;$('letterText').append(p)
 }
 async function save(){
  $('saveLetter').disabled=true
  try{
   await document.fonts.ready
   const img=$('letter').querySelector('img:not(.guide-seal)'),seal=$('letter').querySelector('.guide-seal');await Promise.all([img.decode(),seal.decode()])
   const canvas=document.createElement('canvas'),w=1080,h=1450
   canvas.width=w*2;canvas.height=h*2
   const g=canvas.getContext('2d');g.scale(2,2)
   g.fillStyle='#f6f0df';g.fillRect(0,0,w,h);g.strokeStyle='#b7a47f';g.lineWidth=1.4;g.strokeRect(30,30,w-60,h-60)
   const serif='"Songti SC","STSong",SimSun,serif'
   function label(s,x,y,size,face=serif,color='#263f35'){g.fillStyle=color;g.font=size+'px '+face;g.fillText(s,x,y)}
   function rule(y){g.beginPath();g.moveTo(86,y);g.lineTo(w-86,y);g.stroke()}
   g.drawImage(seal,907,65,65,65*seal.naturalHeight/seal.naturalWidth)
   label(copy.eyebrow.split('').join(' '),86,129,23,'Georgia')
   label(copy.title,80,255,80)
   const ratio=Math.min(910/img.naturalWidth,314/img.naturalHeight),iw=img.naturalWidth*ratio,ih=img.naturalHeight*ratio
   g.drawImage(img,(w-iw)/2,330+(314-ih)/2,iw,ih);rule(695)
   let y=786
   const wrapped=(s,size,step)=>{let line='';g.font=size+'px '+serif
    const words=typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter('zh',{granularity:'word'}).segment(s),part=>part.segment):Array.from(s)
    const groups=[]
    for(const word of words){
     if(groups.length&&/^[，。、；！？）》」]/u.test(word))groups[groups.length-1]+=word
     else groups.push(word)
    }
    for(const word of groups){if(line&&g.measureText(line+word).width>905){label(line,86,y,size);y+=step;line=''}line+=word}
    if(line){label(line,86,y,size);y+=step}
   }
   copy.lead.forEach(s=>wrapped(s,37,54));y+=36;wrapped(copy.body,32,54);y+=30;wrapped(copy.closing,36,54)
   label(copy.school,86,1260,37);label(copy.signature,86,1304,22);rule(1336)
   label(config.status,86,1382,21);g.textAlign='right';label(copy.review,w-86,1382,21)
   const blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('PNG 编码失败')),'image/png'))
   const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=copy.title+'.png';document.body.append(link);link.click();link.remove()
   setTimeout(()=>URL.revokeObjectURL(url),60000);$('saved').textContent='邀请函图片已生成 · 2160 × 2900'
  }catch(e){$('saved').textContent='图片生成失败，请再次保存。';console.error(e)}
  finally{$('saveLetter').disabled=false}
 }
 $('saveLetter').onclick=save
}
