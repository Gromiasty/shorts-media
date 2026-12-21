#!/usr/bin/env python3
"""File and sound gate for a finished Short (or a draft): checks, never changes anything.
  python3 eng/qa/qa_file.py film.mp4 [--vo lektor.wav] [--thumb thumb.png] [--draft] [--out report.json]
Exit 0 = PASS (warnings may remain), 1 = FAIL, 2 = could not run.
Loudness limits come from #24/#25, which Mark judged right (-18.3 and -19.6 LUFS, true peak -3.7 dB);
the gate only keeps new films in that range, it does not set a new target."""
import json, re, subprocess, sys, os

LUFS = (-21.5, -16.5)     # integrated loudness window around #24/#25
TRUE_PEAK = -1.0          # dBTP, above this platforms' encoders clip
SILENCE = (-45, 0.9)      # dB, s: a hole in the sound this long is a mistake (start of the film: 0.5 s)
BLACK = 0.2               # s of black frames
FREEZE = (1.2, 2.0)       # s of an unmoving picture: warn, fail (every cartoon shot creeps, so stillness = a stuck render)
MAX_MB = 99               # GitHub limit is 100 MB


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def main(a):
    if not a or a[0].startswith('-'):
        print(__doc__); return 2
    film, opt = a[0], lambda f: a[a.index(f) + 1] if f in a else None
    draft = '--draft' in a
    if not os.path.exists(film):
        print('brak pliku', film); return 2
    rows = []
    def add(sev, what, text): rows.append({'sev': sev, 'kind': what, 'text': text})

    # ---- container and streams ----
    p = run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels,duration',
             '-of', 'json', film])
    if p.returncode:
        print('ffprobe:', p.stderr.strip()); return 2
    info = json.loads(p.stdout); fmt = info['format']
    v = next((s for s in info['streams'] if s['codec_type'] == 'video'), None)
    au = next((s for s in info['streams'] if s['codec_type'] == 'audio'), None)
    dur, size_mb = float(fmt['duration']), int(fmt['size']) / 1e6
    W, H, FPS = (540, 960, 15) if draft else (1080, 1920, 30)
    if not v: add('FAIL', 'plik', 'brak obrazu')
    else:
        if (v['width'], v['height']) != (W, H): add('FAIL', 'plik', f"obraz {v['width']}x{v['height']}, oczekiwano {W}x{H} (9:16)")
        n, d = map(int, v['r_frame_rate'].split('/'))
        if abs(n / d - FPS) > 0.01: add('FAIL', 'plik', f'{n / d:.2f} fps, oczekiwano {FPS}')
        if v['codec_name'] != 'h264': add('FAIL', 'plik', 'kodek obrazu ' + v['codec_name'] + ', oczekiwano h264')
    if not au: add('FAIL', 'dźwięk', 'brak ścieżki dźwięku')
    else:
        if au['codec_name'] != 'aac': add('FAIL', 'dźwięk', 'kodek dźwięku ' + au['codec_name'] + ', oczekiwano aac')
        if v and abs(float(v.get('duration', dur)) - float(au.get('duration', dur))) > 0.15:
            add('FAIL', 'dźwięk', f"obraz {float(v['duration']):.2f} s, dźwięk {float(au['duration']):.2f} s")
    if not 10 <= dur <= 60: add('FAIL', 'plik', f'długość {dur:.2f} s (Short: do 60 s)')
    if size_mb > MAX_MB: add('FAIL', 'plik', f'{size_mb:.0f} MB > {MAX_MB} MB (limit GitHuba)')
    vo = opt('--vo')
    if vo:
        q = run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', vo])
        vd = float(q.stdout.strip() or 0)
        if dur < vd - 0.05: add('FAIL', 'dźwięk', f'film {dur:.2f} s krótszy niż lektor {vd:.2f} s (ucięte słowa)')
        elif dur > vd + 1.5: add('WARN', 'plik', f'film {dur:.2f} s dłuższy niż lektor {vd:.2f} s o {dur - vd:.1f} s (cisza na końcu psuje pętlę)')

    # ---- sound: loudness, true peak, holes ----
    m = {}
    if au:
        e = run(['ffmpeg', '-nostats', '-hide_banner', '-i', film, '-vn', '-af', f'ebur128=peak=true,silencedetect=noise={SILENCE[0]}dB:d=0.3', '-f', 'null', '-']).stderr
        summ = e[e.rfind('Summary:'):]
        I = re.search(r'I:\s+(-?[\d.]+) LUFS', summ); TP = re.search(r'True peak:\s+Peak:\s+(-?[\d.inf]+) dBFS', summ)
        m['lufs'] = float(I.group(1)) if I else None; m['true_peak'] = float(TP.group(1)) if TP and TP.group(1) != '-inf' else -99
        if m['lufs'] is None: add('FAIL', 'dźwięk', 'nie da się zmierzyć głośności')
        elif not LUFS[0] <= m['lufs'] <= LUFS[1]:
            add('FAIL', 'dźwięk', f"głośność {m['lufs']:.1f} LUFS poza zakresem {LUFS[0]}..{LUFS[1]} (jak #24/#25)")
        if m['true_peak'] > TRUE_PEAK: add('FAIL', 'dźwięk', f"szczyt {m['true_peak']:.1f} dBTP > {TRUE_PEAK} (przester po kompresji platformy)")
        for s, d_ in re.findall(r'silence_start: (-?[\d.]+)\n.*?silence_duration: ([\d.]+)', e, re.S):
            s, d_ = max(0, float(s)), float(d_)
            if s + d_ >= dur - 0.3: continue                        # the very end may fade out
            if (s < 0.05 and d_ >= 0.5) or d_ >= SILENCE[1]: add('FAIL', 'dźwięk', f'cisza {s:.2f}-{s + d_:.2f} s')

    # ---- picture: black and frozen frames (small copy, one pass) ----
    if v:
        e = run(['ffmpeg', '-nostats', '-hide_banner', '-i', film, '-an', '-vf',
                 f'scale=270:480,blackdetect=d={BLACK}:pix_th=0.08,freezedetect=n=0.002:d={FREEZE[0]}', '-f', 'null', '-']).stderr
        for s, en in re.findall(r'black_start:([\d.]+) black_end:([\d.]+)', e): add('FAIL', 'obraz', f'czarny obraz {float(s):.2f}-{float(en):.2f} s')
        for s, d_ in re.findall(r'freeze_start: ([\d.]+).*?freeze_duration: ([\d.]+)', e, re.S):
            add('FAIL' if float(d_) >= FREEZE[1] else 'WARN', 'obraz', f'zamrożony obraz od {float(s):.2f} s przez {float(d_):.1f} s')

    # ---- thumbnail ----
    th = opt('--thumb')
    if th:
        q = run(['ffprobe', '-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', th]).stdout.strip()
        if q != '1080,1920': add('FAIL', 'miniatura', f'miniatura {q.replace(",", "x")}, oczekiwano 1080x1920')
        y = run(['ffmpeg', '-v', 'error', '-i', th, '-vf', 'scale=54:96,format=gray,signalstats,metadata=print:key=lavfi.signalstats.YAVG', '-f', 'null', '-']).stderr
        ya = re.search(r'YAVG=([\d.]+)', y)
        if ya and float(ya.group(1)) < 25: add('FAIL', 'miniatura', 'miniatura prawie czarna')

    rep = {'file': os.path.basename(film), 'duration': round(dur, 2), 'size_mb': round(size_mb, 1), **m,
           'fail': sum(r['sev'] == 'FAIL' for r in rows), 'warn': sum(r['sev'] == 'WARN' for r in rows), 'rows': rows}
    for r in rows: print(f"{r['sev']:<4} [{r['kind']}] {r['text']}")
    lu = f", {m['lufs']:.1f} LUFS, szczyt {m['true_peak']:.1f} dBTP" if m.get('lufs') is not None else ''
    print(f"PLIK: {'FAIL' if rep['fail'] else 'PASS'}  {rep['fail']} błędów, {rep['warn']} ostrzeżeń ({dur:.2f} s, {size_mb:.0f} MB{lu})")
    if opt('--out'): json.dump(rep, open(opt('--out'), 'w'), ensure_ascii=False, indent=1)
    return 1 if rep['fail'] else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
