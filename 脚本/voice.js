const $=id=>document.getElementById(id)
export function makeVoice(tracks,subtitles,duck){
 const player=new Audio();player.preload='auto'
 let currentId=null,held=false,lines=[],track=null,sentence=0,generation=0,voiceOn=true,muted=false,paused=true,complete=true,fallback=false,utterance=null
 const enabled=()=>voiceOn&&!muted
 const preload=new Audio();preload.preload='auto'
 let unlocked=false
 function unlock(){
  if(unlocked||!complete)return
  // iOS grants audible playback to the element receiving the initial gesture.
  player.src='data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA=='
  player.play().then(()=>{unlocked=true}).catch(()=>{})
 }
 function caption(t){
  if(!lines.length)return
  if(!fallback&&track&&enabled()){
   const cue=track.cues.find(c=>t>=c.start&&t<c.end)
   subtitles(cue?.text||'')
  }
 }
 function hush(){duck(false);player.pause();if(utterance){utterance=null;window.speechSynthesis?.cancel()}}
 function stop(){currentId=null;generation++;paused=true;complete=true;hush();lines=[];track=null;subtitles('')}
 function speakLine(){
  if(!enabled()||paused||held||complete||utterance)return
  const engine=window.speechSynthesis
  if(!engine){subtitles(lines.join(' '));complete=true;return}
  const revision=generation,msg=new SpeechSynthesisUtterance(lines[sentence])
  msg.lang='zh-CN';msg.voice=engine.getVoices().find(v=>v.lang.replace('_','-')==='zh-CN')||null;msg.volume=player.volume;msg.rate=.97
  utterance=msg;msg.onstart=()=>{if(revision===generation){duck(true);subtitles(lines[sentence])}}
  msg.onend=()=>{if(revision!==generation||msg!==utterance)return;utterance=null;duck(false);if(++sentence<lines.length)speakLine();else complete=true}
  msg.onerror=()=>{if(revision===generation&&utterance===msg){duck(false);complete=true;subtitles(lines.join(' '))}}
  engine.speak(msg)
 }
 function resume(){
  paused=false;if(!enabled()||complete||held)return
  if(fallback){speakLine();return}
  const rev=generation
  player.play().catch(e=>{if(rev!==generation||paused||e.name==='AbortError')return;useFallback()})
 }
 function useFallback(){if(fallback||complete)return;fallback=true;player.pause();duck(false);$('voiceSource').textContent='设备中文语音备选';speakLine()}
 function pause(){paused=true;hush()}
 function start(ch){
  stop();currentId=ch.id;held=false;$('sensorPause').textContent=$('holdVoice').textContent='暂停讲解';lines=ch.lines;sentence=0;track=tracks[ch.id];complete=false
  fallback=!track||track.cues.map(c=>c.text).join('\n')!==lines.join('\n')
  $('voiceSource').textContent=fallback?'设备中文语音备选':'本地中文配音 · MeloTTS'
  if(!fallback){player.src=track.file;player.load()}
  if(!enabled())subtitles(lines.join(' '))
  resume()
 }
 player.ontimeupdate=()=>{if(!fallback&&!complete&&enabled())caption(player.currentTime)}
 player.onplaying=()=>{if(!paused&&enabled()&&!fallback){duck(true);caption(player.currentTime)}}
 player.onended=()=>{if(!fallback){complete=true;duck(false);subtitles('')}}
 player.onerror=()=>{if(!paused&&lines.length)useFallback()}
 function skip(){complete=true;hush();subtitles('')}
 function update(){
  $('voiceEnable').checked=voiceOn
  if(!enabled()){hush();subtitles(lines.join(' '))}
  else if(!paused)resume()
 }
 $('voiceGain').oninput=e=>{player.volume=Number(e.target.value);$('sensorVolume').value=player.volume;if(utterance)utterance.volume=player.volume}
 $('voiceEnable').onchange=e=>{voiceOn=e.target.checked;$('sensorVoiceOn').checked=voiceOn;update()}
 $('sensorVoiceOn').onchange=e=>{$('voiceEnable').checked=e.target.checked;$('voiceEnable').dispatchEvent(new Event('change'))}
 $('sensorVolume').oninput=e=>{$('voiceGain').value=e.target.value;$('voiceGain').dispatchEvent(new Event('input'))}
 $('sensorPause').onclick=()=>$('holdVoice').click()
 $('skipVoice').onclick=skip
 $('holdVoice').onclick=()=>{
  if(complete)return
  held=!held;$('sensorPause').textContent=$('holdVoice').textContent=held?'继续讲解':'暂停讲解'
  if(held)hush();else resume()
 }
 return {start,stop,pause,resume,skip,unlock,prime(ch){if(tracks[ch?.id])preload.src=tracks[ch.id].file},mute(v){if(v!==muted){muted=v;update()}},get currentId(){return complete?null:currentId},get speaking(){return !paused&&!complete&&enabled()&&(!player.paused||Boolean(utterance))},get player(){return player}}
}
