"""Render the reviewed script with local MeloTTS weights. Run with model directory and ffmpeg path."""
import json,sys,tempfile,subprocess,wave,shutil,hashlib,unicodedata
from pathlib import Path
import sherpa_onnx as so
import numpy as np
D=Path(__file__).resolve().parents[1];R=D/'实时';M=Path(sys.argv[1])
def load(p):return json.loads((R/p).read_text())
profile=load('guide-profile.json')
names=load('pronunciation.json')
revision=hashlib.sha256(json.dumps(names,ensure_ascii=False).encode()).hexdigest()[:12]
work=tempfile.TemporaryDirectory()
dictionary=Path(work.name)/'dict';shutil.copytree(M/'dict',dictionary)
lexicon=Path(work.name)/'lexicon.txt';original=(M/'lexicon.txt').read_text()
terms=load('terminology.json')
syllables=dict(row.split('\t') for row in (D/'资料/MeloTTS-拼音音素表.txt').read_text().splitlines() if row.strip())
native={row.split(maxsplit=1)[0]:row.split()[1:] for row in original.splitlines() if row.strip()}
overrides={}
with lexicon.open('w') as file,(dictionary/'user.dict.utf8').open('a') as segment:
    file.write(original+'\n');segment.write('\n')
    for term,reading in {**names,**terms}.items():
        phones=[];tones=[]
        for char,syllable in zip(term,reading.split(),strict=True):
            accent=unicodedata.normalize('NFD',syllable.replace('ü','v'))
            tone=next((i for i,mark in enumerate('̄́̌̀',1) if mark in accent),5)
            base=unicodedata.normalize('NFC',''.join(c for c in accent if c not in '̄́̌̀')).replace('ü','v')
            sound=syllables[base].split()
            phones.extend(sound);tones.extend([str(tone)]*len(sound))
        if term in terms and phones+tones==native.get(term):
            continue
        if term in terms:
            overrides[term]=reading
        file.write(' '.join([term,*phones,*tones])+'\n')
        segment.write(f'{term} 100000 nz\n')

def clip_revision(lines):
    applied={word:reading for word,reading in overrides.items() if any(word in line for line in lines)}
    if not applied:return revision
    return hashlib.sha256((revision+json.dumps(applied,ensure_ascii=False)).encode()).hexdigest()[:12]

v=so.OfflineTtsVitsModelConfig(model=str(M/'model.onnx'),tokens=str(M/'tokens.txt'),lexicon=str(lexicon),dict_dir=str(dictionary))
tts=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=v,num_threads=3),silence_scale=.55))
sr=tts.sample_rate
selected_dir=D/'资产/配音选段'
selected=json.loads((selected_dir/'选段.json').read_text()) if (selected_dir/'选段.json').exists() else {}
def sentence_audio(line,speed):
    take=selected.get(line)
    if take and take['dictionary']==revision and take['speed']==speed:
        with wave.open(str(selected_dir/take['file'])) as wav:
            if wav.getframerate()==sr and wav.getsampwidth()==2 and wav.getnchannels()==1:
                return np.frombuffer(wav.readframes(wav.getnframes()),dtype='<i2').astype(np.float32)/30500
    return np.asarray(tts.generate(line,0,speed).samples)

# One licensed synthesis model, three original performances. Pitch and tempo
# are independent, so pauses and caption boundaries use final PCM lengths.
profiles = {
    'A': dict(speed=1.06, pitch=1.085, pause=.29, eq='equalizer=f=3200:t=q:w=1:g=1.2'),
    'B': dict(speed=.99, pitch=1.19, pause=.37, eq='equalizer=f=320:t=q:w=1:g=1.6'),
    'C': dict(speed=1.02, pitch=1.015, pause=.32, eq='equalizer=f=1700:t=q:w=1:g=1.4'),
}
direction = profile.get('voiceDirection','A')
def performance(line, preset):
    voice = profiles[preset]
    spoken = line.replace('ZHI-01', '知，零一')
    pcm = sentence_audio(spoken, voice['speed'])
    pitch = voice['pitch']
    effects = f"asetrate={round(sr*pitch)},aresample={sr},atempo={1/pitch:.6f},"+voice['eq']
    command = [sys.argv[2], '-v','error','-f','f32le','-ar',str(sr),'-ac','1',
               '-i','pipe:0','-af',effects,'-f','f32le','pipe:1']
    sound = np.frombuffer(subprocess.check_output(command,input=pcm.astype('<f4').tobytes()),dtype='<f4')
    if preset == 'C' and ('编号' in line or '我是小知' in line):
        t = np.arange(int(sr*.23))/sr
        motif = .042*np.sin(np.pi*t/.23)**2*(np.sin(2*np.pi*587.33*t)+.5*np.sin(2*np.pi*880*t))
        sound = np.concatenate([motif,np.zeros(int(sr*.06)),sound])
    return sound
def encode(lines,speed,dst,preset=None):
    cues=[];chunks=[];length=0
    for line in lines:
        pcm=performance(line,preset) if preset else sentence_audio(line,speed)
        if len(pcm)<sr*.2 or np.abs(pcm).max()<.01:raise ValueError(line)
        cues.append(dict(text=line,start=round(length/sr,3),end=round((length+len(pcm))/sr,3)))
        chunks.extend([pcm,np.zeros(int(sr*(profiles[preset]["pause"] if preset else .46)))]);length+=len(pcm)+len(chunks[-1])
    with tempfile.TemporaryDirectory() as work:
        wav=Path(work)/'voice.wav'
        mix=np.concatenate(chunks)
        rms=np.sqrt(np.mean(mix**2))
        mix*=min(.082/max(rms,1e-6),.9/max(np.abs(mix).max(),1e-6))
        with wave.open(str(wav),'wb') as w:
            w.setparams((1,2,sr,0,'NONE',''));w.writeframes((np.clip(mix,-1,1)*30500).astype('<i2').tobytes())
        subprocess.run([sys.argv[2],'-v','error','-y','-i',str(wav),'-c:a','aac','-b:a','112k','-movflags','+faststart',str(dst)],check=True)
    return cues
if 'directions' in sys.argv:
    dst = D/'资产/小知试听'
    dst.mkdir(exist_ok=True)
    lines = ['你好，我是小知，编号ZHI-01。','今天，我将带你换一个角度认识上海中华职业技术学院。',
             '从建筑的光影，到朱雀河上的微风，从知识的积累，到想象的诞生。',
             '准备好了吗？','我们的校园旅程，即将开始。']
    for preset in profiles:
        encode(lines,None,dst/(preset+'.m4a'),preset)
elif 'samples' in sys.argv:
    dst=D/'核验/语音校读';dst.mkdir(exist_ok=True)
    names=list(load('pronunciation.json'))
    for speed in [.90,1.03]:encode(['，'.join(names[:5])+'。','，'.join(names[5:])+'。'],speed,dst/f'Melo-{speed}.m4a')
else:
    dst=R/'voice';dst.mkdir(exist_ok=True);manifest=load('voice.json') if (R/'voice.json').exists() else {}
    chapters=load('story.json')['chapters']
    place_voice={b['id']:b['narration'] for b in load('buildings.json') if 'narration' in b}
    place_voice['arrival']=load('building-voice.json')['arrival']
    (R/'building-voice.json').write_text(json.dumps(place_voice,ensure_ascii=False,indent=2)+'\n')
    per_shot=[dict(id=shot['voiceId'],lines=[ch['lines'][shot['cue']]]) for ch in chapters for shot in ch['shots'] if 'voiceId' in shot]
    scripts=chapters+list(place_voice.values())+per_shot+[dict(id='boot',lines=profile['openingVoice'])]
    for ch in scripts:
        lines=[s.format(**profile) for s in ch['lines']];name=ch['id'];file=dst/(name+'.m4a')
        version=clip_revision(lines)+'-16mix'+direction
        if file.exists() and manifest.get(name,{}).get('dictionary')==version and [c['text'] for c in manifest.get(name,{}).get('cues',[])]==lines:continue
        manifest[name]=dict(file='voice/'+file.name,dictionary=version,cues=encode(lines,None,file,direction));print(name,flush=True)
    (R/'voice.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
