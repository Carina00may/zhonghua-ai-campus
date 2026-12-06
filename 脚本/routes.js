import * as T from 'three'
export class Network{
 constructor(data){
  this.data=data;this.graph=new Map()
  const key=p=>p.map(v=>v.toFixed(2)).join(',')
  this.key=key
  for(const walk of data.walks){
   for(let i=1;i<walk.points.length;i++){
    const a=walk.points[i-1],b=walk.points[i],d=Math.hypot(...a.map((v,j)=>v-b[j]))
    for(const [p,q] of [[a,b],[b,a]]){const id=key(p);if(!this.graph.has(id))this.graph.set(id,{p,edges:new Map()});this.graph.get(id).edges.set(key(q),d)}
   }
  }
 }
 path(origin,dest){
  const a=this.data.stops[origin],b=this.data.stops[dest];if(!a||!b||origin===dest)return null
  const src=this.key(a),end=this.key(b),open=new Set([src]),dist=new Map([[src,0]]),previous=new Map()
  while(open.size){
   const k=[...open].reduce((a,b)=>dist.get(a)<dist.get(b)?a:b);open.delete(k)
   if(k===end){const pts=[];for(let p=k;p;p=previous.get(p))pts.unshift(this.graph.get(p).p);return this.track(pts)}
   for(const [n,w] of this.graph.get(k).edges){const d=dist.get(k)+w;if(d<(dist.get(n)??Infinity)){dist.set(n,d);previous.set(n,k);open.add(n)}}
  }return null
 }
 track(points){
  const pts=points.map(p=>new T.Vector3(...p)),dist=[0];for(let i=1;i<pts.length;i++)dist.push(dist[i-1]+pts[i].distanceTo(pts[i-1]))
  const size=dist.at(-1)
  function sample(d){
   const t=T.MathUtils.clamp(d,0,size);let i=1;while(i<dist.length-1&&dist[i]<t)i++
   return pts[i-1].clone().lerp(pts[i],(t-dist[i-1])/(dist[i]-dist[i-1]||1))
  }return {pts,size,sample}
 }
}
