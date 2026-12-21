#!/usr/bin/env python3
"""Picture gate on sampled frames: simple measurements, no model. Never changes anything.
  python3 eng/qa/qa_frames.py film.mp4 [--every 0.5] [--sheet sheet.png] [--out report.json]
Per frame: brightness, sharpness (variance of the Laplacian), "busy" share (16x16 blocks with texture or edges) in the whole frame and
in the middle band where the hero must be (x 10-90 %, y 12-70 %), and the share of one flat colour.
  FAIL: a frame that is almost one colour (flat > 92 %) or black/white-out, 3 or more sampled frames in a row.
  WARN: empty middle band (busy < 12 %), soft picture (sharpness under 40 % of the film's median), a very dark or bright frame.
--sheet writes a contact sheet (every sample, number + time) so a person or a vision model can look at the same frames the gate saw.
--vision asks Gemini (key in env GEMINI_API_KEY, never printed) to look at the contact sheet and returns WARNINGS only, never FAIL:
empty or unreadable shots, hero hidden or cut, text unreadable, anything that looks broken. A judgement, not a measurement; read it on the sheet.
Exit 0 = PASS, 1 = FAIL, 2 = could not run."""
import json, subprocess, sys, os, base64, urllib.request
import numpy as np
from PIL import Image, ImageDraw

W, H = 270, 480


def frames(film, every):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-i', film, '-an', '-vf', f'fps=1/{every},scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True)
    if p.returncode or not p.stdout: raise SystemExit(2)
    return np.frombuffer(p.stdout, np.uint8).reshape(-1, H, W, 3)


def measure(f):
    g = f.mean(axis=2)
    lap = np.abs(4 * g[1:-1, 1:-1] - g[:-2, 1:-1] - g[2:, 1:-1] - g[1:-1, :-2] - g[1:-1, 2:])
    sharp = float(lap.var())
    bl = g[:H // 16 * 16, :W // 16 * 16].reshape(H // 16, 16, W // 16, 16).std(axis=(1, 3))
    busy = bl > 6; mid = busy[int(H / 16 * .12):int(H / 16 * .70), int(W / 16 * .10):int(W / 16 * .90)]
    q = (f // 16).reshape(-1, 3).astype(np.int32); k = q[:, 0] * 256 + q[:, 1] * 16 + q[:, 2]
    flat = float(np.bincount(k).max() / len(k))
    return {'bright': float(g.mean()), 'sharp': sharp, 'busy': float(busy.mean()), 'busy_mid': float(mid.mean()), 'flat': flat}


PROMPT = ('This is a contact sheet of frames (time stamp on each) from a 9:16 animated YouTube Short in a flat cartoon 3D style, one frame every 0.5 s. '
          'Captions sit at about 60% height. List ONLY clear problems a viewer would notice, each as "time: problem": empty or boring frame, hero or key action not visible, '
          'hero cut by the frame edge or hidden behind an object, a person or prop clipping through a wall/object, unreadable or cut-off text, broken or glitchy geometry, '
          'big unexplained jump between neighbouring frames. Max 8 lines, no praise. If nothing is wrong reply exactly: OK')


def vision(sheet):
    key = os.environ.get('GEMINI_API_KEY')
    if not key: return None, 'brak GEMINI_API_KEY'
    body = json.dumps({'contents': [{'parts': [{'text': PROMPT}, {'inline_data': {'mime_type': 'image/png', 'data': base64.b64encode(open(sheet, 'rb').read()).decode()}}]}]}).encode()
    err = ''
    for model in (os.environ.get('QA_VISION_MODEL'), 'gemini-3.5-flash-lite', 'gemini-3.5-flash', 'gemini-flash-latest'):
        if not model: continue
        rq = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent', body, {'content-type': 'application/json', 'x-goog-api-key': key})
        try:
            r = json.load(urllib.request.urlopen(rq, timeout=90))
            return r['candidates'][0]['content']['parts'][0]['text'].strip(), None
        except Exception as e:
            err = f"{model}: {type(e).__name__} {getattr(e, 'code', '')}"   # never include the request, it carries the key
    return None, err


def main(a):
    if not a or a[0].startswith('-') or not os.path.exists(a[0]): print(__doc__); return 2
    opt = lambda f, d=None: a[a.index(f) + 1] if f in a else d
    every = float(opt('--every', 0.5)); fr = frames(a[0], every); M = [measure(f) for f in fr]
    med = float(np.median([m['sharp'] for m in M])); rows = []; run = 0; fail = 0
    for i, m in enumerate(M):
        t = i * every; bad = m['flat'] > 0.92 or m['bright'] < 8 or m['bright'] > 247
        run = run + 1 if bad else 0
        if run == 3: rows.append({'sev': 'FAIL', 'text': f'{t - 2 * every:.1f}-{t:.1f} s: obraz prawie jednolity lub czarny/biały'}); fail += 1
        if not bad:
            if m['busy_mid'] < 0.12: rows.append({'sev': 'WARN', 'text': f'{t:.1f} s: pusty środek kadru (zajęte {m["busy_mid"] * 100:.0f}% bloków)'})
            if med and m['sharp'] < 0.4 * med: rows.append({'sev': 'WARN', 'text': f'{t:.1f} s: obraz miękki ({m["sharp"] / med * 100:.0f}% ostrości mediany)'})
            if m['bright'] < 25 or m['bright'] > 235: rows.append({'sev': 'WARN', 'text': f'{t:.1f} s: bardzo {"ciemny" if m["bright"] < 25 else "jasny"} kadr ({m["bright"]:.0f}/255)'})
    if opt('--sheet'):
        cols = 10; w, h = 135, 240; rws = (len(fr) + cols - 1) // cols; S = Image.new('RGB', (cols * w, rws * h), 'white')
        for i, f in enumerate(fr):
            im = Image.fromarray(f).resize((w, h)); d = ImageDraw.Draw(im); d.rectangle([0, 0, 42, 11], fill='white'); d.text((2, 0), f'{i * every:.1f}s', fill='black'); S.paste(im, ((i % cols) * w, (i // cols) * h))
        S.save(opt('--sheet'))
    merged = []                                                     # 21.0 s, 21.5 s, 22.0 s ... of one kind -> one line "21.0-24.0 s"
    for r in rows:
        k = r['text'].split(': ', 1)
        if merged and r['sev'] == 'WARN' and merged[-1]['kind'] == k[-1].split(' (')[0] and merged[-1]['sev'] == 'WARN' and abs(float(k[0].split()[0]) - merged[-1]['to'] - every) < 1e-6:
            merged[-1]['to'] = float(k[0].split()[0]); continue
        merged.append({**r, 'kind': k[-1].split(' (')[0], 'from': float(k[0].split()[0]) if r['sev'] == 'WARN' else 0, 'to': float(k[0].split()[0]) if r['sev'] == 'WARN' else 0, 'detail': k[-1]})
    rows = [{'sev': m['sev'], 'text': m['text'] if m['sev'] == 'FAIL' or m['from'] == m['to'] else f"{m['from']:.1f}-{m['to']:.1f} s: {m['detail']}"} for m in merged]
    if '--vision' in a:
        sheet = opt('--sheet')
        if not sheet: print('--vision wymaga --sheet'); return 2
        txt, err = vision(sheet)
        if err: rows.append({'sev': 'WARN', 'text': 'ocena modelu niedostępna: ' + err})
        elif txt != 'OK': rows += [{'sev': 'WARN', 'text': 'model: ' + l.strip('-* ')} for l in txt.splitlines() if l.strip()]
    for r in rows: print(f"{r['sev']:<4} {r['text']}")
    warn = len(rows) - fail
    print(f"KLATKI: {'FAIL' if fail else 'PASS'}  {fail} błędów, {warn} ostrzeżeń ({len(fr)} klatek co {every} s)")
    if opt('--out'): json.dump({'fail': fail, 'warn': warn, 'rows': rows, 'frames': M}, open(opt('--out'), 'w'), indent=1)
    return 1 if fail else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
