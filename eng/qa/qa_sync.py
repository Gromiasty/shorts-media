#!/usr/bin/env python3
"""Sync gate: do the karaoke word times (words.json) match the voice-over text and the real audio?
  python3 eng/qa/qa_sync.py words.json lektor.wav [--vo voNN.txt] [--film film.mp4] [--out report.json]
Checks never change anything. Exit 0 = PASS, 1 = FAIL, 2 = could not run.
  FAIL: words out of order / overlapping, text differs from the script, a word sits in silence
        (timestamps drifted), the last word ends after the voice-over, a gap > 1.2 s between words.
  WARN: a word with zero length, a word over 1.2 s, speech in a gap that words.json says is empty, voice-over ends > 1.5 s before the film."""
import json, re, subprocess, sys, os
import numpy as np, soundfile as sf


def main(a):
    if len(a) < 2 or a[0].startswith('-'):
        print(__doc__); return 2
    opt = lambda f: a[a.index(f) + 1] if f in a else None
    if not (os.path.exists(a[0]) and os.path.exists(a[1])): print('brak pliku'); return 2
    W = json.load(open(a[0]))['words']; x, sr = sf.read(a[1]); x = x.mean(axis=1) if x.ndim > 1 else x
    dur = len(x) / sr; rows = []
    add = lambda sev, t: rows.append({'sev': sev, 'text': t})
    norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
    f = int(0.01 * sr); n = len(x) // f
    en = np.sqrt(np.mean(x[:n * f].reshape(n, f) ** 2, axis=1)) + 1e-9
    floor = en.max() * 10 ** (-35 / 20)                       # speech = within 35 dB of the loudest 10 ms
    sp = lambda s, e: float(np.mean(en[int(s * 100):max(int(s * 100) + 1, int(e * 100))] > floor))
    prev_e = 0.0
    for i, w in enumerate(W):
        if w['e'] <= w['s']: add('WARN', f"słowo {i} \"{w['w']}\" ma zerową długość ({w['s']})")
        if w['s'] < prev_e - 0.02: add('FAIL', f"słowo {i} \"{w['w']}\" nachodzi na poprzednie ({w['s']:.2f} < {prev_e:.2f})")
        if w['s'] - prev_e > 1.2: add('FAIL', f"przerwa {w['s'] - prev_e:.2f} s przed \"{w['w']}\" ({w['s']:.2f} s)")
        elif w['s'] - prev_e > 0.6 and i and sp(prev_e + 0.1, w['s'] - 0.1) > 0.5: add('WARN', f"mowa w przerwie {prev_e:.2f}-{w['s']:.2f} s, którą words.json uznaje za pustą")
        if w['e'] - w['s'] > 1.2: add('WARN', f"słowo \"{w['w']}\" trwa {w['e'] - w['s']:.2f} s ({w['s']:.2f} s)")
        if w['e'] - w['s'] >= 0.1 and sp(w['s'], w['e']) * (w['e'] - w['s']) * 100 < 5: add('FAIL', f"słowo {i} \"{w['w']}\" ({w['s']:.2f}-{w['e']:.2f} s) leży w ciszy: czasy się rozjechały")
        prev_e = max(prev_e, w['e'])
    if W and W[-1]['e'] > dur + 0.1: add('FAIL', f"ostatnie słowo kończy się {W[-1]['e']:.2f} s, lektor ma {dur:.2f} s")
    vo = opt('--vo')
    if vo:
        sc = [norm(t) for t in open(vo, encoding='utf-8').read().split() if norm(t)]; wj = [norm(w['w']) for w in W if norm(w['w'])]
        if sc != wj:
            k = next((i for i, (p, q) in enumerate(zip(sc, wj)) if p != q), min(len(sc), len(wj)))
            add('FAIL', f"words.json ({len(wj)} słów) różni się od skryptu ({len(sc)}), pierwsza różnica przy słowie {k}: \"{(sc[k:k+1] or ['-'])[0]}\" vs \"{(wj[k:k+1] or ['-'])[0]}\"")
    film = opt('--film')
    if film:
        d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', film], capture_output=True, text=True).stdout.strip() or 0)
        if d - dur > 1.5: add('WARN', f'film {d:.2f} s, lektor {dur:.2f} s: {d - dur:.1f} s ciszy na końcu')
    fail = sum(r['sev'] == 'FAIL' for r in rows)
    for r in rows: print(f"{r['sev']:<4} {r['text']}")
    print(f"SYNC: {'FAIL' if fail else 'PASS'}  {fail} błędów, {len(rows) - fail} ostrzeżeń ({len(W)} słów, lektor {dur:.2f} s)")
    if opt('--out'): json.dump({'fail': fail, 'warn': len(rows) - fail, 'rows': rows}, open(opt('--out'), 'w'), ensure_ascii=False, indent=1)
    return 1 if fail else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
