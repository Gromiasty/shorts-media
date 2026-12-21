#!/usr/bin/env python3
"""One command for all quality gates; one JSON report; one exit code. Reads and checks only, never changes a film.
  python3 eng/qa/qa_all.py [--text NN-tekst.md --vo voNN.txt [--pub NN-publikacja.md]] [--words words.json --lektor lektor.wav]
                           [--scene scene.js --kit <kit-cartoon>] [--film film.mp4 [--thumb t.png] [--draft] [--vision]] [--out report.json] [--sheet sheet.png]
A stage runs when its inputs are given: text (--text --vo), sync (--words --lektor [--vo] [--film]), scene (--scene --kit), file (--film), frames (--film; with --vision the Gemini review, needs GEMINI_API_KEY).
Verdict: PASS = no blockers. FAIL = at least one blocker. A blocker is every FAIL, plus these warnings that are never allowed through on their own:
  scene: a face hidden behind something (the target hidden behind a prop is only a warning: in #26 it was the film's own crate), a head cut by the frame, a person flat from the side (each for 0.5 s or longer), the target out of frame; frames: empty middle of the frame;
  vision: any remark of the model, or no review at all when --vision was asked for (missing review = hold, not a pass).
Other warnings (under captions/buttons, soft or dark frame, small collisions, short grazes, fact rows with two dates) go to "warnings" and do not stop a film.
Each blocker has a "hint" saying what to change, so a repair loop can act on it. Exit 0 = PASS, 1 = FAIL, 2 = could not run."""
import json, os, re, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
HINTS = {
    'kolizja': 'odsuń postać lub rekwizyt od bryły albo przesuń ją w czasie (współrzędne i czas w raporcie sceny)',
    'kamera': 'przesuń kamerę poza bryłę lub zmień cel ujęcia',
    'kadr': 'zmień fov lub odległość kamery albo ustaw cel w strefie bezpiecznej (x 6-84%, y 8-74%); zasłaniający obiekt odsuń',
    'twarz': 'obróć postać twarzą do kamery (najwyżej 3/4 profilu)',
    'plik': 'popraw render lub kodowanie (rozdzielczość, fps, długość, rozmiar)', 'dźwięk': 'popraw miks lub długość lektora; głośności nie zmieniamy poza zakresem #24/#25',
    'obraz': 'popraw ujęcie z czarną lub zamrożoną klatką', 'miniatura': 'wygeneruj miniaturę ponownie z klatki 1-2 s',
    'tekst': 'popraw tekst zgodnie z checklistą z wytycznych (sekcja 1)', 'sync': 'przelicz znaczniki słów (whisper) i zbuduj scenę od nowa',
    'klatki': 'przebuduj ujęcie tak, by w środku kadru było coś czytelnego', 'model': 'obejrzyj arkusz klatek, popraw wskazane ujęcia',
}


def run(cmd, env=None):
    return subprocess.run(cmd, capture_output=True, text=True, env=env)


def blocking_warn(stage, text, kind, dur):
    t = text.lower()
    if stage == 'scene':
        if kind == 'kadr' and (t.startswith('twarz') and 'zasłania' in t or 'ucięta' in t) and dur >= 0.5: return True   # a head grazing the edge for a few frames is not a fault
        if kind == 'twarz' and dur >= 0.5: return True
        if kind == 'kadr' and 'poza kadrem' in t: return True
    if stage == 'frames' and 'pusty środek' in t: return True
    if stage == 'frames' and t.startswith('model:'): return True
    if stage == 'frames' and 'ocena modelu niedostępna' in t: return True
    return False


def main(a):
    opt = lambda f: a[a.index(f) + 1] if f in a else None
    if not a or a[0] in ('-h', '--help'): print(__doc__); return 2
    tmp = tempfile.mkdtemp(prefix='qa_all_'); py = [sys.executable, '-I']; res = {}; rows = []   # rows: (stage, sev, kind, text, dur)
    text, vo, pub, words, lek, scene, kit, film = (opt(k) for k in ['--text', '--vo', '--pub', '--words', '--lektor', '--scene', '--kit', '--film'])
    thumb, draft = opt('--thumb'), '--draft' in a

    def stage(name, cmd, out):
        r = run(cmd)
        if not os.path.exists(out):
            res[name] = {'status': 'NIE URUCHOMIONO', 'detail': (r.stderr or r.stdout).strip().splitlines()[-1:] or ['?']}
            rows.append((name, 'FAIL', 'uruchomienie', f'bramka {name} nie zadziałała: ' + (res[name]['detail'][0])[:150], 0)); return None
        j = json.load(open(out)); res[name] = {'status': 'FAIL' if j.get('fail') else 'PASS', 'fail': j.get('fail', 0), 'warn': j.get('warn', 0)}
        for x in j.get('rows', []):
            dur = (x.get('to', 0) - x.get('from', 0)) if 'from' in x else 0
            where = f"ujęcie {x['shot']}, {x['from']:.1f}-{x['to']:.1f} s: " if 'shot' in x else ''
            rows.append((name, x['sev'], x.get('kind', name if name != 'frames' else 'klatki'), where + x['text'], dur))
        return j

    if text and vo:
        stage('text', py + [f'{HERE}/qa_text.py', text, vo] + ([pub] if pub else []) + ['--out', f'{tmp}/text.json'], f'{tmp}/text.json')
    if words and lek:
        stage('sync', py + [f'{HERE}/qa_sync.py', words, lek] + (['--vo', vo] if vo else []) + (['--film', film] if film else []) + ['--out', f'{tmp}/sync.json'], f'{tmp}/sync.json')
    if scene and kit:
        stage('scene', ['node', f'{HERE}/qa_scene.mjs', scene, '--kit', kit, '--out', f'{tmp}/scene.json'], f'{tmp}/scene.json')
    if film:
        stage('file', py + [f'{HERE}/qa_file.py', film] + (['--vo', lek] if lek else []) + (['--thumb', thumb] if thumb else []) + (['--draft'] if draft else []) + ['--out', f'{tmp}/file.json'], f'{tmp}/file.json')
        sheet = opt('--sheet') or f'{tmp}/sheet.png'
        stage('frames', py + [f'{HERE}/qa_frames.py', film, '--sheet', sheet, '--out', f'{tmp}/frames.json'] + (['--vision'] if '--vision' in a else []), f'{tmp}/frames.json')
        if os.path.exists(sheet): res['sheet'] = sheet
    if not res: print('nic do sprawdzenia: podaj wejścia bramek (--help)'); return 2

    blockers, warnings = [], []
    for st, sev, kind, txt, dur in rows:
        item = {'stage': st, 'kind': kind, 'text': txt}
        if sev == 'FAIL' or blocking_warn(st, txt, kind, dur): blockers.append({**item, 'sev': sev, 'hint': HINTS.get(kind, HINTS.get(st, ''))})
        else: warnings.append(item)
    for st, v in res.items():
        if isinstance(v, dict) and v.get('status') == 'NIE URUCHOMIONO': pass
    verdict = 'FAIL' if blockers else 'PASS'
    rep = {'verdict': verdict, 'stages': res, 'blockers': blockers, 'warnings': warnings}
    for b in blockers: print(f"BLOK [{b['stage']}/{b['kind']}] {b['text']}  -> {b['hint']}")
    print(f"QA: {verdict}  etapy: " + ', '.join(f"{k} {v['status'] if isinstance(v, dict) else ''}".strip() for k, v in res.items() if isinstance(v, dict)) + f"  blokad {len(blockers)}, ostrzeżeń {len(warnings)}")
    if opt('--out'): json.dump(rep, open(opt('--out'), 'w'), ensure_ascii=False, indent=1)
    return 1 if blockers else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
