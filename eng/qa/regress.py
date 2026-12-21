#!/usr/bin/env python3
"""Regression gate for the shared kit (person.js, look.js, props.js): run the scene gate on finished films and compare with a stored baseline.
  python3 eng/qa/regress.py --kit ~/kit/cartoon [--update] [--films egypt_cats,colosseum] [--fonts <dir with archivo.woff2, silk.woff2>]
Exit 1 if any film got MORE FAIL than in eng/qa/baseline.json (a kit change broke an old film), 0 otherwise. --update rewrites the baseline.
Film sources are staged in /tmp (scene.js + props.js + words.json + whatever .js sits beside them); nothing in the repo is changed."""
import json, os, re, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
FILMS = ['habakkuk', 'colosseum', 'egypt_cats', 'cat_righting', 'inflatable_tanks', 'hedy_lamarr']
BASE = os.path.join(HERE, 'baseline.json')


def stage(film, fonts, tmp):
    src = os.path.join(ROOT, film, 'src'); d = os.path.join(tmp, film); os.makedirs(d)
    if not os.path.isdir(src): return None
    for f in os.listdir(src):
        if f.endswith(('.js', '.json')) and os.path.isfile(os.path.join(src, f)): shutil.copy(os.path.join(src, f), d)
    if not os.path.exists(os.path.join(d, 'scene.js')):
        parts = [os.path.join(src, p + '.js') for p in ('head', 'sets', 'shots', 'tail')]
        if not all(map(os.path.exists, parts)): return None
        open(os.path.join(d, 'scene.js'), 'w').write('\n'.join(open(p).read() for p in parts))
    if not os.path.exists(os.path.join(d, 'props.js')):   # later films keep props.js only in the film that last changed it
        shutil.copy(os.path.join(ROOT, 'cat_righting', 'src', 'props.js'), d)
    if not os.path.exists(os.path.join(d, 'words.json')):
        w = os.path.join(ROOT, film, 'audio', 'words.json')
        if os.path.exists(w): shutil.copy(w, d)
    shutil.copytree(fonts, os.path.join(d, 'fonts')); return d


def main(a):
    opt = lambda f, d=None: a[a.index(f) + 1] if f in a else d
    kit = opt('--kit', os.environ.get('KIT')); fonts = opt('--fonts', os.path.expanduser('~/kit/fonts'))
    if not kit or not os.path.isdir(fonts): print(__doc__); return 2
    films = opt('--films', ','.join(FILMS)).split(','); base = json.load(open(BASE)) if os.path.exists(BASE) else {}
    new, bad = {}, 0; tmp = tempfile.mkdtemp(prefix='qa_regress_')
    for f in films:
        d = stage(f, fonts, tmp)
        if not d: print(f'{f:<18} pominięty (brak źródeł scene.js w repo)'); continue
        out = os.path.join(tmp, f + '.json')
        r = subprocess.run(['node', os.path.join(HERE, 'qa_scene.mjs'), os.path.join(d, 'scene.js'), '--kit', kit, '--out', out], capture_output=True, text=True)
        if not os.path.exists(out): print(f'{f:<18} NIE URUCHOMIONO: ' + (r.stderr.strip().splitlines() or ['?'])[-1][:120]); bad += 1; continue
        j = json.load(open(out)); n = {'fail': j.get('fail', sum(x.get('sev') == 'FAIL' for x in j.get('rows', []))), 'warn': j.get('warn', 0)}
        new[f] = n; b = base.get(f)
        verdict = 'nowy' if b is None else ('REGRESJA' if n['fail'] > b['fail'] else 'ok')
        bad += verdict == 'REGRESJA'
        print(f"{f:<18} FAIL {n['fail']:>3} (baza {b['fail'] if b else '-'})  WARN {n['warn']:>3}  {verdict}")
    shutil.rmtree(tmp, ignore_errors=True)
    if '--update' in a: json.dump({**base, **new}, open(BASE, 'w'), indent=1); print('baza zapisana:', BASE)
    print(f"REGRESJA: {'FAIL' if bad else 'PASS'}")
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
