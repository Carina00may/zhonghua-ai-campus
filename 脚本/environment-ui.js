import {seasons,weathers,defaults} from './environment.js'
const $=id=>document.getElementById(id)
export function bindEnvironment(campus,visit){
 const {api,sound}=campus.climate
 function choices(id,items){for(const item of items)$(id).add(new Option(item,item))}
 choices('season',seasons);choices('light',weathers.filter(n=>!['晴天','阴天'].includes(n)))
 const time=n=>{const t=Math.round(n*60)%1440;return String(Math.floor(t/60)).padStart(2,'0')+' : '+String(t%60).padStart(2,'0')}
 const presets={'校名墙侧光':['夏季',15.7,'晴天',.16,'校名墙'],'元培楼前草坪':['秋季',13.4,'阴天',.17,'元培草坪'],'清晨校园':['春季',6.30,'晴天',.18,'校门'],'雨中的中华校园':['夏季',14.20,'中雨',.29,'餐厅雨窗'],'日落漫游':['秋季',17.45,'晴天',.23,'河岸'],'蓝调时刻':['秋季',18.40,'晴天',.14,'桁架'],'冬日校园':['冬季',9.45,'飘雪',.27,'教学街']}
 choices('experience',Object.keys(presets))
 function sync(st){
  $('season').value=st.season;$('hour').value=st.hour;$('timeRead').textContent=time(st.hour);$('wind').value=st.wind;$('light').value=st.weather==='晴天'?'日光':st.weather
  $('ambientOn').checked=st.audio;$('ambience').value=st.ambience;$('bgm').value=st.bgm
 }
 api.subscribe(sync);sync(api.getState())
 $('season').onchange=e=>api.update({season:e.target.value})
 $('light').onchange=e=>api.update({weather:e.target.value==='日光'?'晴天':e.target.value})
 for(const k of ['hour','wind','ambience','bgm'])$(k).oninput=e=>{if(k==='ambience'||k==='bgm')sound.unlock();api.update({[k]:+e.target.value,...(k==='ambience'?{audio:true}:{})})}
 $('ambientOn').onchange=e=>{sound.unlock();api.update({audio:e.target.checked})}
 for(const button of document.querySelectorAll('[data-hour]'))button.onclick=()=>api.update({hour:+button.dataset.hour})
 $('resetClimate').onclick=()=>{api.reset();campus.quality('mid');$('quality').value='auto';$('quality').dispatchEvent(new Event('change'));$('experience').selectedIndex=0}
 $('experience').onchange=()=>{const preset=presets[$('experience').value];if(!preset)return;const [season,hour,weather,wind,view]=preset
  sound.unlock();api.update({season,hour,weather,wind});visit(view);$('experience').selectedIndex=0
 }
 $('filmEnvironment').onclick=()=>{$('prefs').hidden=!$('prefs').hidden}
}
