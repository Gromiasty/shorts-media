"""#28 stems: lek, com (comedic), act (action), mus, amb. SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice. Library first, proc whooshes on the cuts."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/shorts-media/tools'); import sfx_proc
SR = 48000; A = '/root/w28/audio'; LIB = '/home/user/shorts-media/sfx'
WD = json.load(open('/root/w28/scene/words.json'))['words']; DUR = WD[-1]['e'] + 0.2; N = int(DUR * SR)
strip = lambda w: w.strip('.,?!:"').lower()
def wt(w, n=1, near=None):
    c = [x for x in WD if strip(x['w']) == w.lower()]
    if near is not None: return min(c, key=lambda x: abs(x['s'] - near))['s']
    return c[n - 1]['s']
def load(p):
    tmp = A + '/_t.wav'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p, '-ar', str(SR), '-ac', '2', tmp], check=True)
    x, _ = sf.read(tmp); return x.astype(np.float64)
def rms(x):
    a = np.abs(x).mean(axis=1); v = x[a > a.max() * 0.05]; return np.sqrt(np.mean(v ** 2)) + 1e-12
db = lambda v: 10 ** (v / 20)
_c = {}
def lib(n):
    if n in _c: return _c[n].copy()
    for d in ['effects', 'ambience', 'music']:
        p = f'{LIB}/{d}/{n}.mp3'
        if os.path.exists(p): _c[n] = load(p); return _c[n].copy()
    raise SystemExit('missing ' + n)
def fade(x, fi=0.01, fo=0.05):
    a, b = min(int(fi * SR), len(x) // 4), min(int(fo * SR), len(x) // 2)
    if a: x[:a] *= np.linspace(0, 1, a)[:, None]
    if b: x[-b:] *= np.linspace(1, 0, b)[:, None]
    return x
def place(buf, x, t):
    s = int(round(t * SR)); e = min(len(buf), s + len(x))
    if e > s >= 0: buf[s:e] += x[:e - s]
lek = load(A + '/lektor.wav')[:N]; lek = np.pad(lek, ((0, N - len(lek)), (0, 0))); RL = rms(lek)
stem = {k: np.zeros((N, 2)) for k in ['com', 'act', 'mus', 'amb']}
def put(st, x, t, d=0): x = fade(x.copy()); place(stem[st], x * (RL * db(-14) / rms(x)) * db(d), t)
w = lambda a, n=1, near=None: wt(a, n, near)
SFX = [  # (time, library name, stem, dB, max length)
 (0.35, 'hiss_cartoon', 'act', -6, 1.2), (1.1, 'steam_hiss', 'com', -4, 0.7), (1.45, 'pfft', 'com', -2, None),
 (1.7, 'boing', 'com', -2, None), (2.2, 'ding', 'com', -4, None), (2.25, 'pop', 'com', -6, None),
 (w('Persia') + 0.1, 'pop', 'com', -4, None),
 (w('hits'), 'tick', 'com', -6, None), (w('hits') + 0.25, 'tick', 'com', -6, None), (w('forty') + 0.2, 'tick', 'com', -6, None), (w('degrees') + 0.1, 'ding', 'com', -4, None),
 (w('fridge') + 0.35, 'stamp', 'com', -4, None), (w('electricity') + 0.35, 'stamp', 'com', -4, None),
 (w('wants') + 0.1, 'huh', 'com', -4, None), (w('dessert') + 0.15, 'ding', 'com', -4, None),
 (w('build') - 0.1, 'sand', 'act', -6, 1.6), (w('tall') + 0.05, 'stamp', 'com', -2, None),
 (w('two') + 0.05, 'snap', 'com', -6, None), (w('thick') + 0.1, 'stamp', 'com', -4, None),
 (w('Outside') + 0.1, 'hiss_cartoon', 'act', -6, 1.4), (w('best') + 0.25, 'pfft', 'com', -4, None),
 (w('melts') + 0.15, 'ding', 'com', -4, None), (w('months'), 'stamp', 'com', -2, None),
 (w('Servants') + 0.05, 'whistle', 'com', -8, 1.0), (w('nothing') + 0.1, 'pop', 'com', -6, None),
 (w('where') + 0.1, 'huh', 'com', -4, None),
 (w('magic') + 0.4, 'twang', 'com', -6, None), (w('spell') + 0.15, 'pfft', 'com', -2, None),
 (w('fridge', 2) + 0.35, 'stamp', 'com', -4, None),
 (w('Hint'), 'ding', 'com', -4, None),
 (w('trick') + 0.1, 'ding', 'com', -2, None), (w('winter'), 'stamp', 'com', -4, None),
 (w('shades') + 0.05, 'pop', 'com', -6, None), (w('steals') + 0.1, 'wind_tumble', 'act', -8, 1.4),
 (w('freezes') + 0.05, 'crunch', 'act', -4, 0.9), (w('freezes') + 0.1, 'stamp', 'com', -4, None),
 (w('cut') + 0.05, 'scrape', 'act', -4, 0.9), (w('pack') + 0.1, 'hay_burst', 'act', -6, 0.9), (w('carry') + 0.05, 'march', 'act', -10, 1.0),
 (w('mud') + 0.1, 'mud_gloop', 'act', -4, 0.9), (w('lime') + 0.1, 'pour', 'act', -6, 0.9), (w('whites') - 0.05, 'plop', 'com', -4, None), (w('hair') + 0.05, 'flap', 'act', -6, 0.5), (w('ash') + 0.05, 'pfft', 'com', -4, None),
 (w('Yes') + 0.1, 'cackle', 'com', -8, 1.0), (w('whites', 2), 'stamp', 'com', -4, None),
 (w('Hot') + 0.05, 'wind_tumble', 'act', -8, 1.4), (w('Cold', near=45.7) + 0.1, 'drip', 'com', -6, None), (w('stays') + 0.2, 'drip', 'com', -8, None),
 (w('ice', 4), 'ding', 'com', -4, None), (w('dessert', 2) - 0.1, 'yay_small', 'com', -6, None), (w('dessert', 2) + 0.1, 'sip', 'com', -4, None),
 (w('patience'), 'stamp', 'com', -2, None),
 (w('Well') + 0.05, 'boing', 'com', -4, None), (w('Well') + 0.1, 'ding', 'com', -6, None)]
for t, f, st, d, ln in SFX:
    x = lib(f)
    if ln: x = x[:int(ln * SR)].copy(); x = fade(x, 0.02, 0.15)
    put(st, x, t, d)
# whooshes on the cuts that start with a whip
cuts = [w('Persia'), w('No'), w('The', near=8.1), w('Walls'), w('Outside'), w('Not'), w('So', 2), w('Not', 2), w('Not', 3), w('Hint'), w("Here's"), w('At'), w('The', near=34.7), w('Workers'), w('and'), w('The', near=39.2), w('egg'), w('Yes'), w('Hot'), w('Cold', near=45.7), w('Winter', 2), w('Summer'), w('Persian'), w('And', near=51.1)]
ev = [{'t': c - 0.3, 'type': 'whoosh', 'gain': 0.5, 'd': 0.4} for c in cuts]
ev += [{'t': w('hits'), 'type': 'rumble', 'gain': 0.3, 'd': 1.2}]
x = sfx_proc.render(ev, DUR)[:N]; x = np.pad(x, ((0, N - len(x)), (0, 0))); stem['com'] += x * (RL * db(-14) / rms(x)) * 0.8
def loop(x, n, xf=1.0):
    k = int(xf * SR); out = np.zeros((n, 2)); pos = 0; step = len(x) - k
    while pos < n:
        seg = x.copy(); seg[:k] *= np.linspace(0, 1, k)[:, None]; seg[-k:] *= np.linspace(1, 0, k)[:, None]
        e = min(n, pos + len(seg)); out[pos:e] += seg[:e - pos]; pos += step
    return out
def gate(spans, sec=0.1):
    g = np.zeros(N)
    for a, b in spans: g[int(a * SR):int(b * SR)] = 1
    k = int(sec * SR); c = np.cumsum(np.concatenate([[0], g])); o = (c[k:] - c[:-k]) / k
    return np.concatenate([o, np.full(N - len(o), o[-1])])[:, None]
NIGHT = [(w('At') - 0.1, w('The', near=34.7) - 0.1)]
x = loop(lib('amb_desert'), N); x *= RL * db(-14 - 14) / rms(x); stem['amb'] += x * (1 - gate(NIGHT))
x = loop(lib('crickets'), N); x *= RL * db(-14 - 12) / rms(x); stem['amb'] += x * gate(NIGHT)
ML = loop(lib('mus_egypt'), N); ML *= RL * db(-20) / rms(ML)
quiet = gate([(w('Hint'), w("Here's") - 0.05)], 0.1)
stem['mus'] += ML * (1 - 0.6 * quiet)
act = np.zeros(N)
for x_ in WD: act[int(x_['s'] * SR):int((x_['e'] + 0.05) * SR)] = 1
k = int(0.08 * SR); c = np.cumsum(np.concatenate([[0], act])); a = (c[k:] - c[:-k]) / k; act = np.concatenate([a, np.full(N - len(a), a[-1])])
for s_ in ['com', 'act']: stem[s_] *= (1 - act * (1 - db(-6)))[:, None]
stem['mus'] *= (1 - act * (1 - db(-5)))[:, None]
os.makedirs(A + '/stems', exist_ok=True)
for k_, x in {'lek': lek, **stem}.items():
    sf.write(f'{A}/stems/{k_}.wav', x.astype(np.float32), SR); print(k_, 'peak %.2f' % np.abs(x).max())
G = {'lek': 0, 'com': 0, 'act': 3, 'mus': 7, 'amb': 0}
mix = sum(sf.read(f'{A}/stems/{k_}.wav')[0] * db(g) for k_, g in G.items())
pk = np.abs(mix).max(); mix = mix / max(1, pk / 0.95)
sf.write(A + '/mix.wav', mix.astype(np.float32), SR); print('mix peak %.2f' % pk, 'dur %.2f' % DUR)
