// Slow transitions use an unobtrusive card. The current camera remains interactive.
let serial = 0, delay
const card = () => document.getElementById('sceneTransition')
export function clearTransition(){
  ++serial
  clearTimeout(delay)
  card().hidden = true
  card().querySelector('nav').hidden = true
}
export function beginTransition(kind,title,caption){
  clearTransition()
  const ticket = serial, node = card()
  node.dataset.kind = kind
  node.querySelector('strong').textContent = title
  node.querySelector('span').textContent = caption
  delay = setTimeout(()=>{if(ticket===serial)node.hidden=false},180)
  const finish=()=>{if(ticket===serial)clearTransition()}
  finish.progress=(done,total)=>{if(ticket===serial)node.querySelector('span').textContent=caption+'　'+done+' / '+total}
  return finish
}

export function showTransitionError(title,retry){
  clearTransition()
  const node=card(),actions=node.querySelector('nav')
  node.dataset.kind='chapter'
  node.querySelector('strong').textContent=title
  node.querySelector('span').textContent='资源载入中断，可重新连接。'
  const [again,back]=actions.querySelectorAll('button')
  again.onclick=retry;back.onclick=clearTransition
  actions.hidden=false;node.hidden=false
}
