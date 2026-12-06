'use strict'
const $=id=>document.getElementById(id),f=$('visitForm'),fields=f.elements
const originPage=new URLSearchParams(location.search).get('from')
const explore=originPage==='campus'?'campus.html#free':'lite.html'
$('explore').href=explore
let cfg=null,busy=false
const key=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
const requestKey=key()
function show(id){
 for(const n of ['application','invitation','success'])$(n).hidden=n!==id
 window.scrollTo(0,0)
}
async function api(url,data){
 const ctl=new AbortController(),timeout=setTimeout(()=>ctl.abort(),14000)
 try{
  const r=await fetch(url,{cache:'no-store',signal:ctl.signal,...(data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{})})
  const res=await r.json()
  if(!r.ok)throw Error(res.error||'服务未能处理本次申请')
  return res
 }catch(e){if(e instanceof TypeError||e.name==='AbortError'||e instanceof SyntaxError)throw Error('连接暂时中断，请保留当前页面后重试。');throw e}
 finally{clearTimeout(timeout)}
}
function para(parent,text){const p=document.createElement('p');p.textContent=text;parent.append(p)}
fetch('invitation.json').then(r=>r.json()).then(c=>[...c.lead,c.body,...c.closing.split('\n')].forEach(t=>para($('letterCopy'),t))).catch(()=>para($('letterCopy'),'诚邀你走进上海中华职业技术学院。期待与你，在中华相见。'))
$('later').onclick=()=>{for(const area of ['sessionStorage','localStorage'])try{window[area].setItem('campusVisitLater','1')}catch{}location.assign(explore)}
async function load() {
  $('retry').hidden = true
  try {
    const registration = await api('visit-registration.json')
    // A static distribution never probes a repository host for a private API.
    if (registration.staticDemo) {
      $('availability').textContent = '校园展示版。实地参访申请尚未开放。'
      if (registration.visitUrl) {
        const url = new URL(registration.visitUrl)
        if (url.protocol === 'https:') {
          const link = document.createElement('a')
          link.href = url.href
          link.textContent = '进入参访申请'
          $('availability').replaceChildren(link)
        }
      }
      return
    }
    cfg = await api('api/config')
    f.hidden = !cfg.enabled
    $('availability').textContent = !cfg.enabled ? '校园参访预约尚未开放。你仍可继续探索校园。' :
      cfg.mode === 'test' ? '本机演练 · 请仅使用虚构资料。测试回执不会安排实地参访。' : ''
    if (!cfg.enabled) return
    const p = cfg.policy
    fields.visit_date.min = cfg.today
    $('policy').replaceChildren()
    for (const line of [p.purpose,'信息处理主体　'+p.processor,'授权接收人员　'+p.recipients,
      '保存期限　自提交日起 '+p.retention_days+' 天','查阅、更正或删除　'+p.contact,'版本　'+p.version]) para($('policy'),line)
    $('guardian').textContent = '未满14周岁的学生请由监护人联系办理，并依校方流程完成监护人同意。办理渠道：'+p.contact
    $('consentCopy').textContent = p.consent
  } catch (err) {
    cfg = null
    f.hidden = true
    $('retry').hidden = false
    $('availability').textContent = '预约服务暂时无法连接，请重试。'
  }
}
$('retry').onclick = load
$('apply').onclick = () => { show('application'); load() }
if (location.hash === '#apply') $('apply').click()

fields.count.onchange = () => {
  const more = fields.count.value === '6'
  $('extra').hidden = !more
  fields.actual.disabled = !more
  fields.actual.required = more
}

f.onsubmit = async event => {
  event.preventDefault()
  if (busy || !cfg?.enabled) return
  const payload = {
    name: fields.name.value.trim(), phone: fields.phone.value.trim(),
    party: Number(fields.count.value === '6' ? fields.actual.value : fields.count.value),
    visit_date: fields.visit_date.value, slot: fields.slot.value, consent: fields.consent.checked,
    age_confirmed: fields.consent.checked, privacy_version: cfg.policy.version,
    request_key: requestKey, website: fields.website.value
  }
  busy = true
  $('inputs').disabled = true
  $('error').textContent = '正在提交…'
  try {
    const {token} = await api('api/challenge')
    const saved = await api('api/visits',{...payload,token})
    if (!/^[a-f0-9]{32}$/.test(saved.id)) throw Error('尚未收到保存确认，请再次提交。')
    f.reset()
    $('promise').textContent = saved.message
    $('receipt').textContent = (cfg.mode === 'test' ? '虚构资料演练 · ' : '') + '预约编号　' + saved.id
    show('success')
  } catch (err) {
    $('error').textContent = err.message
  } finally {
    busy = false
    $('inputs').disabled = false
  }
}
window.addEventListener('pageshow',event => { if (event.persisted) location.reload() })
