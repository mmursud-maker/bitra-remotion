#!/usr/bin/env python3
"""Səs + söz vaxtları: python3 scripts/voice.py ldnio-y2
spec.json-dakı hər 'say' cümləsini ElevenLabs (IVMb, eleven_v4, az) ilə səsləndirir,
səssiz başı/sonu kəsir, timeline.json yazır (cümlə başlanğıcları + söz vaxtları)."""
import json, sys, os, base64, subprocess, urllib.request
VOICE = os.environ.get("BITRA_VOICE", "IVMbfLv3KqUc4qDj6Yif")
TEMPO, GAP, LEAD, TAIL = 1.06, 0.22, 0.45, 1.6
slug = sys.argv[1]; d = f"public/products/{slug}"; spec = json.load(open(f"{d}/spec.json"))
os.makedirs(f"{d}/vo", exist_ok=True)
key = os.environ.get("ELEVENLABS_API_KEY", "proxy")  # bulud mühitində proksi açarı özü qoyur
T, out = LEAD, []
for i, ln in enumerate(spec["lines"], 1):
    raw = f"{d}/vo/raw{i:02d}.json"
    if not os.path.exists(raw) or json.load(open(raw)).get("say") != ln["say"] or json.load(open(raw)).get("model", "eleven_v4") != ln.get("model", "eleven_v4"):
        body = json.dumps({"text": ln["say"], "model_id": ln.get("model", "eleven_v4"), "language_code": "az",
                           "voice_settings": {"stability": 0.5, "similarity_boost": 0.8}}).encode()
        req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128",
                                     data=body, headers={"Content-Type": "application/json", "xi-api-key": key})
        j = json.loads(urllib.request.urlopen(req, timeout=120).read()); j["say"] = ln["say"]; j["model"] = ln.get("model", "eleven_v4")
        json.dump(j, open(raw, "w"), ensure_ascii=False)
    j = json.load(open(raw)); al = j.get("normalized_alignment") or j["alignment"]
    ch, st, en = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
    open(f"{d}/vo/l{i:02d}.mp3", "wb").write(base64.b64decode(j["audio_base64"]))
    idx = [k for k, c in enumerate(ch) if c.strip()]; s0 = max(0, st[idx[0]] - 0.04); e0 = en[idx[-1]] + 0.06
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"{d}/vo/l{i:02d}.mp3", "-ss", str(s0), "-to", str(e0),
                    "-af", f"atempo={TEMPO}", "-ar", "48000", "-ac", "2", f"{d}/vo/{i:02d}.wav"], check=True)
    words, cur, ws = [], "", 0
    for k, c in enumerate(ch + [" "]):
        if c == " ":
            if cur: words.append((cur, ws, en[k - 1])); cur = ""
        else:
            if not cur: ws = st[k]
            cur += c
    show = ln.get("show", {})
    dur = (e0 - s0) / TEMPO
    out.append({"start": round(T, 3), "dur": round(dur, 3), "audio": f"products/{slug}/vo/{i:02d}.wav",
                "words": [{"w": show.get(w, show.get(w.rstrip('.,!?'), w.rstrip('.,!?')) + w[len(w.rstrip('.,!?')):]) if show.get(w.rstrip('.,!?')) else w,
                           "t": round(T + (s - s0) / TEMPO, 3), "e": round(T + (e - s0) / TEMPO, 3)} for w, s, e in words]})
    T += dur + GAP
json.dump({"lines": out, "total": round(T + TAIL, 2)}, open(f"{d}/timeline.json", "w"), ensure_ascii=False, indent=1)
print(f"OK: {len(out)} cümlə, {T + TAIL:.1f} san")
