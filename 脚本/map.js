const ns='http://www.w3.org/2000/svg'
const make=(tag,attrs,parent)=>{const el=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);parent.append(el);return el}
export function makeMap(svg,data,buildings,select){
 const poly=(tag,points,attributes)=>make(tag,{points:points.map(p=>p.join(',')).join(' '),...attributes},svg)
 poly('polygon',data.water,{fill:'#b2c6bd'})
 poly('polygon',data.boundary,{fill:'#d9e2cb',stroke:'#aeb9a6','stroke-width':1})
 for(const r of data.roads)poly('polyline',r,{fill:'none',stroke:'#faf7ed','stroke-width':4})
 for(const b of data.buildings){
  const item=buildings.find(v=>v.id===b.id);const group=make('g',{'data-id':b.id,tabindex:0,role:'button','aria-label':item.name},svg)
  for(const r of b.outlines){make('polygon',{points:r.join(' '),fill:'#98a393',stroke:'#72826d','stroke-width':1},group)}
  const label=make('text',{x:item.x,y:-item.y+4,'text-anchor':'middle'},group);label.textContent=item.id==='ZHC-P15'?'公寓':item.name
  group.onclick=()=>select(b.id);group.onkeydown=e=>{if(e.key==='Enter')select(b.id)}
 }
 const waterfront=buildings.find(b=>b.id==='RIVER')
 const river=make('g',{tabindex:0,role:'button','aria-label':waterfront.name+'赛艇码头',cursor:'pointer'},svg)
 make('circle',{cx:waterfront.x,cy:-waterfront.y,r:6,fill:'#316d72',stroke:'#fff'},river)
 make('text',{x:waterfront.x-8,y:-waterfront.y,'text-anchor':'end'},river).textContent=waterfront.name
 river.onclick=()=>select('RIVER');river.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();river.onclick()}}
 const line=poly('polyline',[],{fill:'none',stroke:'#ad5734','stroke-width':4,'stroke-linecap':'round','stroke-linejoin':'round','pointer-events':'none'})
 const marker=make('g',{'pointer-events':'none'},svg)
 make('path',{d:'M0 -14 L8 7 L0 4 L-8 7 Z',fill:'#193c2f',stroke:'#fffaf1','stroke-width':2},marker)
 const compass=make('text',{x:205,y:-111,'text-anchor':'middle'},svg);compass.textContent='↑ N'
 return {mark:id=>{for(const group of svg.querySelectorAll('[data-id]'))for(const p of group.querySelectorAll('polygon')){p.setAttribute('fill',group.dataset.id===id?'#52765d':'#98a393');p.setAttribute('stroke-width',group.dataset.id===id?'3':'1')}},route:r=>line.setAttribute('points',r?r.pts.map(p=>p.x+','+p.z).join(' '):''),update:(p,d)=>{
  // Keep the real aerial camera inside the map extent, including distant locations.
  const x=Math.min(-250,p.x-14),z=Math.min(-146,p.z-14),w=Math.max(230,p.x+14)-x,h=Math.max(219,p.z+14)-z
  svg.setAttribute('viewBox',[x,z,w,h].join(' '));marker.setAttribute('transform','translate('+p.x+' '+p.z+') rotate('+Math.atan2(d.x,-d.z)*180/Math.PI+')')
 }}
}
