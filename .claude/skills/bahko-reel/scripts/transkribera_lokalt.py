"""Lokal transkribering utan PyAV.

Smart App Control blockerar PyAV:s DLL på den här datorn. faster_whisper importerar
av på modulnivå men använder det BARA i decode_audio, som vi inte rör: ffmpeg finns
redan och läser ljudet. Därför läggs en attrapp i sys.modules före importen, och
ljudet skickas in som en numpy-array i stället för en filsökväg.

Ut: samma JSON-form som famous-reel-editor/scripts/transcribe.py, så gen.py och
captions.py läser den utan ändring.
"""
import json, subprocess, sys, types
from pathlib import Path

sys.modules.setdefault("av", types.ModuleType("av"))
import numpy as np
from faster_whisper import WhisperModel

VIDEO, UT, MODELL, SPRAK = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]

rå = subprocess.run(
    ["ffmpeg", "-v", "error", "-i", VIDEO, "-vn", "-ac", "1", "-ar", "16000",
     "-f", "f32le", "-"], check=True, stdout=subprocess.PIPE).stdout
ljud = np.frombuffer(rå, dtype=np.float32)
print(f"ljud: {len(ljud)/16000:.1f}s @16kHz", flush=True)

modell = WhisperModel(MODELL, device="cpu", compute_type="int8")
print(f"modell {MODELL} laddad, transkriberar...", flush=True)

segment, info = modell.transcribe(ljud, language=SPRAK, word_timestamps=True,
                                  vad_filter=True, beam_size=5)

ord_, rader = [], []
for s in segment:
    rader.append({"start": round(s.start, 2), "slut": round(s.end, 2), "text": s.text.strip()})
    for w in (s.words or []):
        ord_.append({"text": w.word.strip(), "start": round(w.start, 2),
                     "end": round(w.end, 2), "type": "word"})
    print(f"  [{s.start:6.2f}] {s.text.strip()}", flush=True)

Path(UT).write_text(json.dumps(
    {"language": info.language, "words": ord_}, ensure_ascii=False, indent=1), encoding="utf-8")
Path(UT).with_suffix(".rader.json").write_text(json.dumps(
    rader, ensure_ascii=False, indent=1), encoding="utf-8")
print(f"\nKLAR: {len(ord_)} ord, {len(rader)} segment -> {UT}")
