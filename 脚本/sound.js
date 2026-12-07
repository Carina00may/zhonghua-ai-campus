// Original Web Audio ambience. The river, birds and rain soften independently, including indoors.
export function makeSound(){
 let theme=null,voiceDuck=1
 let ctx,wind,rain,river,foliage,music,drip,lowpass,waterPan,birdGain,nextBird=0,nextNote=0,step=0
 function gain(target,level=0){const n=ctx.createGain();n.gain.value=level;n.connect(target);return n}
 function noise(target,cutoff,type,pan){
  const buf=ctx.createBuffer(1,ctx.sampleRate*5,ctx.sampleRate),a=buf.getChannelData(0);let last=0
  for(let i=0;i<a.length;i++){last=.82*last+.18*(Math.random()*2-1);a[i]=last}
  const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),stereo=ctx.createStereoPanner();source.buffer=buf;source.loop=true
  filter.type=type;filter.frequency.value=cutoff;stereo.pan.value=pan
  source.connect(filter).connect(stereo);const g=gain(target);stereo.connect(g);source.start();return {g,filter,stereo}
 }
 function unlock(){
  if(!ctx){
   const Context=window.AudioContext||window.webkitAudioContext
   if(!Context)return
   ctx=new Context();const mix=gain(ctx.destination,.84)
   wind=noise(mix,520,'lowpass',-.24).g;foliage=noise(mix,2400,'bandpass',.42).g
   const r=noise(mix,2700,'lowpass',.08);rain=r.g;lowpass=r.filter
   const w=noise(mix,900,'bandpass',-.57);river=w.g;waterPan=w.stereo
   birdGain=gain(mix);music=gain(mix);drip=gain(mix)
  }
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 }
 function tone(g,t,f,end,dur,vol,pan=0,type='sine'){
  const osc=ctx.createOscillator(),a=ctx.createGain(),p=ctx.createStereoPanner();osc.type=type;osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(end,t+dur*.7);p.pan.value=pan
  a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(vol,t+Math.min(.20,dur*.18));a.gain.exponentialRampToValueAtTime(.0001,t+dur)
  osc.connect(a).connect(p).connect(g);osc.start(t);osc.stop(t+dur+.05);osc.onended=()=>{osc.disconnect();a.disconnect();p.disconnect()}
 }
 function update(st,position,inside,day,wet,windSpeed,shorePan){
  if(!ctx||ctx.state!=='running')return
  const t=ctx.currentTime,amount=st.audio?st.ambience*(voiceDuck<1?.65:1):0,open=1-inside*.79
  const set=(g,v)=>g.gain.setTargetAtTime(v,t,.36)
  const shoreZ=-145.4+position.x*.089,proximity=Math.exp(-Math.hypot(Math.max(0,Math.abs(position.z-shoreZ)-19),position.y*.8)/32)
  set(wind,amount*(.055+.24*windSpeed)*open*(1+.15*Math.sin(t*.53)))
  set(foliage,amount*windSpeed*open*(.075+.045*Math.sin(t*.89)));set(rain,amount*wet*.62*open);lowpass.frequency.setTargetAtTime(3100-inside*2210,t,.4)
  set(river,amount*proximity*open*.22);waterPan.pan.setTargetAtTime(shorePan,t,.8);set(drip,amount*wet*(.2+inside*.28))
  set(birdGain,amount*day*open*(1-wet*.85));set(music,st.bgm*voiceDuck*.42*(theme?.level??1))
  if(t>nextBird){if(day>.18&&amount>0){const p=Math.sin(t*5)*.8;for(let n=0;n<2;n++)tone(birdGain,t+n*.17,2100+n*260,3400-n*200,.13,.022,p)}
   if(wet>.18&&amount>0)tone(drip,t+.38,1450,690,.10,.041,-.42)
   nextBird=t+3.2+Math.random()*4.4}
  if(t>nextNote){if(st.bgm>0){const midi=theme?.notes||[50,57,62,64,69,66,57,62],f=440*2**((midi[step++%midi.length]-69)/12);tone(music,t,f,f,3.9,.11,.22*Math.sin(step));tone(music,t+.29,f*1.5,f*1.5,2.8,.03,-.2);if(theme)tone(music,t+.04,f*.5,f*.5,4.2,.033,-.16,'triangle')}nextNote=t+(theme?.interval??2.55)}
 }
 let wasRunning=false
 return {sleep(){if(ctx?.state==='running'){wasRunning=true;ctx.suspend().catch(()=>{})}},wake(){if(wasRunning){wasRunning=false;ctx?.resume().catch(()=>{})}},unlock,update,duck(on){voiceDuck=on?.32:1},setTheme(value){theme=value;step=0;nextNote=Math.min(nextNote,(ctx?.currentTime||0)+.6)},get state(){return ctx?.state||'idle'}}
}
