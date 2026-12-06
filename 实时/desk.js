'use strict'
const by=id=>document.getElementById(id)
const message=t=>by('msg').textContent=t
const formData=f=>Object.fromEntries(new FormData(f))
async function api(path,data){
 const opts=data===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}
 const r=await fetch('/api/'+path,opts)
 if(r.status===401 && !by('login')){location.reload();throw Error('请重新登录')}
 if(!r.ok)throw Error((await r.json()).error)
 return path.endsWith('export')?r.blob():r.json()
}
const run=fn=>async e=>{e?.preventDefault();try{message('');await fn(e)}catch(err){message(err.message)}}
const on=(id,ev,fn)=>by(id)?.addEventListener(ev,run(fn))
on('login','submit',async()=>{await api('login',formData(by('login')));location.reload()})
on('logout','click',async()=>{await api('logout',{});location.reload()})
let offset=0,current=null
const cell=(row,txt)=>{const c=row.insertCell();c.textContent=txt;return c}
function hide(){current=null;by('detail').hidden=true;by('edit').reset()}
async function list(){
 const d=await api('manage/list',{...formData(by('filters')),offset})
 const s=d.stats
 by('summary').textContent='共 '+s.total+' 份 · '+s.people+' 位意向访客 · 今日新增 '+s.new_today+' · 待联系 '+s.waiting+' · 已确认 '+s.confirmed+' · 已完成 '+s.completed+' · 待同步或通知 '+s.pending
 by('rows').replaceChildren()
 for(const r of d.rows){
  const tr=by('rows').insertRow()
  for(const k of ['name','phone','party','visit_date','slot','status','teacher','sheet_state','notify_state'])cell(tr,r[k])
  const b=document.createElement('button');b.textContent='查看';cell(tr,'').append(b);b.onclick=run(async()=>{
   current=await api('manage/item',{id:r.id});by('detail').hidden=false;by('recordId').textContent='预约编号 '+r.id
   for(const field of by('edit').elements)if(field.name)field.value=current[field.name]||''
   by('detail').scrollIntoView({block:'start'})
  })
 }
 by('prev').disabled=offset===0;by('next').disabled=offset+50>=s.total
}
on('filters','submit',()=>{offset=0;hide();return list()})
on('prev','click',()=>{offset-=50;return list()});on('next','click',()=>{offset+=50;return list()})
on('edit','submit',async()=>{await api('manage/update',{id:current.id,revision:current.revision,updated_at:current.updated_at,...formData(by('edit'))});hide();await list();message('已保存')})
on('hideItem','click',hide)
on('deleteItem','click',async()=>{if(confirm('确认删除这份申请，并从私密登记表移除？')){await api('manage/delete',{id:current.id});hide();await list()}})
on('export','click',async()=>{const a=document.createElement('a');const u=URL.createObjectURL(await api('manage/export',formData(by('filters'))));a.href=u;a.download='参访申请.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),10000)})
const titles={reservation_enabled:'开放预约',questionnaire_enabled:'开放匿名问卷',notifications_enabled:'启用飞书通知',processor:'信息处理主体',contact:'查阅、更正和删除联系渠道',recipients:'授权接收人员范围',retention_days:'保存天数',privacy_version:'隐私说明版本',sla_hours:'承诺联系时限（小时）',reminder_hours:'临近时限提醒（提前小时）',notification_chat_id:'新增预约接收群 ID',reminder_chat_id:'跟进提醒接收群 ID'}
async function settings(){
 const {settings,accounts,survey,operations}=await api('manage/settings')
 by('ops').textContent='过去24小时登录异常 '+operations.failed_logins_day+' · 自动重试任务 '+operations.retry_jobs+' · 需人工核对消息 '+operations.needs_review
 const f=by('rules');f.replaceChildren()
 for(const [k,title] of Object.entries(titles)){
  const val=settings[k],l=document.createElement('label');l.textContent=title;const el=document.createElement(Array.isArray(val)?'textarea':'input');el.name=k
  if(typeof val==='boolean'){el.type='checkbox';el.checked=val}
  else {if(typeof val==='number'){el.type='number';el.min=0}el.value=Array.isArray(val)?val.join('\n'):val}
  l.append(el);f.append(l)
 }
 const save=document.createElement('button');save.textContent='保存设置';f.append(save)
 f.onsubmit=run(async()=>{const changes={};for(const k of Object.keys(titles)){const el=f.elements[k];changes[k]=el.type==='checkbox'?el.checked:el.type==='number'?Number(el.value):el.tagName==='TEXTAREA'?el.value.split(/\s+/).filter(Boolean):el.value.trim()}await api('manage/settings',changes);message('设置已保存')})
 by('users').replaceChildren()
 for(const u of accounts){const row=document.createElement('div');row.textContent=u.username+' · '+(u.role==='admin'?'管理员':'招生办')+' · '+(u.active?'有效':'已撤销')
 if(u.active){const b=document.createElement('button');b.textContent='撤销授权';b.onclick=run(async()=>{if(confirm('撤销此账号及现有登录会话？')){await api('manage/revoke',{username:u.username});await settingsReload()}});row.append(b)}by('users').append(row)}
 by('surveyTotals').textContent=survey.map(s=>s.topic+' '+s.count).join('　')||'暂无反馈'
}
const settingsReload=settings
if(by('filters'))run(list)()
if(by('config'))by('config').ontoggle=()=>{if(by('config').open)run(settings)()}
