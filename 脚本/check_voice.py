"""Decode each shipped AAC and independently transcribe with a local SenseVoice model.

Usage: python check_voice.py PATH_TO_SENSEVOICE_MODEL FFMPEG
Model directory contains model.int8.onnx and tokens.txt.
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
import sherpa_onnx

root = Path(__file__).resolve().parents[1]
model = Path(sys.argv[1])
recognizer = sherpa_onnx.OfflineRecognizer.from_sense_voice(
    model=str(model/'model.int8.onnx'), tokens=str(model/'tokens.txt'),
    num_threads=3, language='zh', use_itn=True)
rows = []
for file in sorted((root/'实时/voice').glob('*.m4a')):
    args = [sys.argv[2], '-v','error','-i',str(file),'-ar','16000','-ac','1','-f','f32le','pipe:1']
    samples = np.frombuffer(subprocess.check_output(args), dtype='<f4')
    stream = recognizer.create_stream()
    stream.accept_waveform(16000, samples)
    recognizer.decode_stream(stream)
    rows.append(dict(clip=file.name, seconds=round(len(samples)/16000,3),
                     rms=round(float(np.sqrt(np.mean(samples**2))),4),
                     peak=round(float(np.abs(samples).max()),4), asr=stream.result.text))
(root/'核验/配音解码与听写.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n')
