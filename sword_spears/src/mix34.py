"""#34 stems: lek, com (comedic), act (action), mus, amb. SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice. Library first, proc whooshes on the cuts."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/shorts-media/tools'); import sfx_proc
SR = 48000; A = '/root/w34/audio'; LIB = '/home/user/shorts-media/sfx'
WD = json.load(open('/root/w34/scene/words.json'))['words']; DUR = 47.9; N = int(DUR * SR)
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
T0 = lambda a: w(a) - 0.12
SFX = [  # (time, library name, stem, dB, max length)
 (0.0, 'gallop', 'act', 3, 1.2), (0.05, 'grumble', 'com', 3, 0.9), (0.2, 'gasp', 'com', -2, 0.7), (0.5, 'wood_rattle', 'act', 0, 0.7),
 (1.3, 'boing', 'com', -1, None), (1.6, 'huh', 'com', -2, None), (w('two') - 0.1, 'draw', 'act', 2, None), (w('two'), 'ding', 'com', -1, None), (w('Against'), 'heave', 'act', 0, 0.6), (w('that'), 'clatter', 'act', 2, 0.8), (w('that') + 0.35, 'gasp', 'com', -4, 0.6),
 (w('Meet'), 'march', 'act', 2, 1.9), (w('phalanx'), 'fanfare_tiny', 'com', -2, 0.8), (w('giant') + 0.05, 'pop', 'com', 1, None), (w('giant') + 0.08, 'boing', 'com', -1, None), (w('attitude'), 'grumble', 'com', 3, 0.8), (w('attitude') + 0.05, 'stamp', 'com', 0, None),
 *[(T0('Five') + 0.12 + i * 0.21, 'tok', 'com', -1, None) for i in range(5)], (w('stick'), 'slide_whoosh', 'act', 0, 0.5), (w('front'), 'pop', 'com', -3, None),
 *[(w('faces') - 0.35 + i * 0.075, 'thunk', 'act', -2, 0.15) for i in range(10)], (w('ten'), 'stamp', 'com', 1, None), (w('ten') + 0.25, 'gasp', 'com', -3, 0.6), (w('kitchen') - 0.08, 'pop', 'com', 0, None), (w('kitchen') + 0.05, 'ding', 'com', -2, None), (w('knife'), 'stamp', 'com', 0, None), (w('knife') + 0.25, 'crickets', 'com', -4, 0.5),
 (w('general'), 'fanfare_tiny', 'com', -1, 0.9), (w('called'), 'gasp', 'com', 0, 0.7), (w('scariest') - 0.1, 'boom_slow', 'act', 3, 1.2), (w('thing'), 'grumble', 'com', 3, 1.0), (w('ever'), 'wood_rattle', 'act', 0, 0.6),
 (w('Then'), 'gallop', 'act', 2, 2.2), (w('rode'), 'neigh', 'act', -1, 0.9), (w('smiling'), 'ding', 'com', 0, None), (w('helmet'), 'slide_whoosh', 'act', 1, 0.4), (w('helmet') + 0.3, 'clack', 'com', 1, None), (w('Totally'), 'stamp', 'com', 1, None), (w('fine') + 0.05, 'squeak', 'com', 0, None), (w('fine') + 0.3, 'drip', 'com', 0, 0.4),
 (w('how'), 'huh', 'com', -2, None), (w('lose') - 0.05, 'boing', 'com', 1, None), (w('lose') + 0.27, 'thud', 'act', 3, None), (w('lose') + 0.3, 'crowd_aww', 'com', -2, 0.6),
 (w('trick') - 0.08, 'ding', 'com', 0, None), (w('like'), 'creak_puff', 'com', -1, 0.8), (w('only'), 'wood_rattle', 'act', 1, 0.6), (w('work'), 'ouch_hop', 'com', -3, 0.5), (w('together') + 0.15, 'clatter', 'act', 3, 0.7), (w('together') + 0.12, 'stamp', 'com', 0, None),
 (w('And'), 'march', 'act', 1, 1.8), (w('flat'), 'ding', 'com', 0, None), (w('hill') - 0.05, 'boing', 'com', 2, None), (w('hill'), 'crumble', 'act', 1, 0.6), (w('ditch') - 0.05, 'mud_gloop', 'com', 2, 0.6), (w('ditch') + 0.1, 'ouch_hop', 'com', -2, 0.5), (w('bush') - 0.1, 'pop', 'com', 1, None), (w('bush') - 0.05, 'hay_burst', 'act', 1, 0.7), (w('bush') + 0.3, 'huh', 'com', -2, None),
 (w('bends') - 0.2, 'rope_creak', 'act', 2, 0.8), (w('bends') + 0.1, 'clatter', 'act', 0, 0.6), (w('Gaps'), 'slide_whoosh', 'act', 1, 0.5), (w('open'), 'ding', 'com', 0, None), (w('open') + 0.06, 'stamp', 'com', 0, None), *[(T0('Romans') + i * 0.09, 'tok', 'com', -3, None) for i in range(8)], (w('small'), 'march', 'act', 1, 0.9), (w('walk') - 0.1, 'march', 'act', 3, 1.2), (w('in', 2), 'whistle', 'com', -3, 0.5),
 (w('close'), 'pop', 'com', 0, None), (w('close') + 0.05, 'gasp', 'com', -2, 0.5), (w('spear', 2), 'wood_rattle', 'act', 1, 0.7), (w('just'), 'bonk', 'com', 1, None), (w('long'), 'bonk', 'com', 0, None), (w('problem'), 'stamp', 'com', 0, None), (w('problem') + 0.15, 'ow', 'com', -3, 0.5),
 (w('phalanx', 2), 'fanfare_tiny', 'com', 0, 0.8), (w('Masters'), 'clap', 'com', -3, 0.8), (w('parking'), 'yay_small', 'com', -1, 0.7), (w('lot'), 'stamp', 'com', 0, None), (w('lot') + 0.2, 'ding', 'com', -3, None),
 (w('brings'), 'heave', 'act', 1, 0.7), (w('bigger') - 0.05, 'creak_puff', 'com', 1, 0.7), (w('spear', 3), 'crowd_ooh', 'com', -2, 0.6), (w('remember'), 'grumble', 'com', 3, 0.6), (w('remember') + 0.1, 'wood_rattle', 'act', 1, 0.5)]
SFX = [(t, 'tok' if f == 'tock' else f, *r) for t, f, *r in SFX]
for t, f, st, d, ln in SFX:
    x = lib(f)
    if ln: x = x[:int(ln * SR)].copy(); x = fade(x, 0.02, 0.15)
    put(st, x, t, d)
# whooshes on the cuts that start with a whip
cuts = [1.22, w('Barely'), w('Meet'), w('Five'), w('So'), w('One'), w('Then'), w('So', 2), w("Here's"), w('And'), w('Add'), w('The', 6), w('And', 2), w('Up'), w('The', 7), w('So', 4), w('remember')]
ev = [{'t': c - 0.3, 'type': 'whoosh', 'gain': 0.5, 'd': 0.4} for c in cuts]
ev[0]['t'] = 0.95
x = sfx_proc.render(ev, DUR)[:N]; x = np.pad(x, ((0, N - len(x)), (0, 0))); stem['com'] += x * (RL * db(-14) / rms(x)) * 0.8
def pluckn(f, d=1.1, seed=1):
    n = int(SR / f); r = np.random.default_rng(seed); q = r.uniform(-1, 1, n); out = np.zeros(int(d * SR))
    for i in range(0, len(out), n):
        out[i:i + n] = q[:len(out) - i]; q = 0.994 * 0.5 * (q + np.roll(q, 1))
    return fade(np.stack([out, out], 1), 0.002, 0.3)
def bellhit(f=330, d=2.2):
    t = np.arange(int(d * SR)) / SR; x = sum(g * np.sin(2 * np.pi * f * r * t) * np.exp(-t * k) for r, g, k in ((0.5, .5, 1.2), (1, 1, 1.8), (1.2, .6, 2.4), (1.5, .4, 3), (2, .6, 3.5), (2.7, .3, 5), (4.1, .15, 8)))
    return fade(np.stack([x, x], 1), 0.002, 0.4)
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
ROOM = [(0, 0.01)]; SEA = [(0, 0.01)]
gr, gs = gate(ROOM), gate(SEA)
for nm, g_, lv in (('amb_field', 1 - np.clip(gr + gs, 0, 1), -14), ('amb_room', gr, -13), ('sea_amb', gs, -10)):
    x = loop(lib(nm), N); x *= RL * db(-14 + lv) / rms(x); stem['amb'] += x * g_
ML = loop(lib('mus_roman'), N); ML *= RL * db(-20) / rms(ML)
quiet = gate([(w('fine') + 0.3, w('So', 2) - 0.1), (w('knife') + 0.2, w('One') - 0.1)], 0.1)
stem['mus'] += ML * (1 - 0.7 * quiet)
act = np.zeros(N)
for x_ in WD: act[int(x_['s'] * SR):int((x_['e'] + 0.05) * SR)] = 1
k = int(0.08 * SR); c = np.cumsum(np.concatenate([[0], act])); a = (c[k:] - c[:-k]) / k; act = np.concatenate([a, np.full(N - len(a), a[-1])])
for s_ in ['com', 'act']: stem[s_] *= (1 - act * (1 - db(-6)))[:, None]
stem['mus'] *= (1 - act * (1 - db(-5)))[:, None]
os.makedirs(A + '/stems', exist_ok=True)
for k_, x in {'lek': lek, **stem}.items():
    sf.write(f'{A}/stems/{k_}.wav', x.astype(np.float32), SR); print(k_, 'peak %.2f' % np.abs(x).max())
G = {'lek': 1.5, 'com': 2, 'act': 5, 'mus': 8.5, 'amb': 1.5}   # a little hotter than #33 (-20.6 LUFS)
mix = sum(sf.read(f'{A}/stems/{k_}.wav')[0] * db(g) for k_, g in G.items())
pk = np.abs(mix).max(); mix = mix / max(1, pk / 0.95)
sf.write(A + '/mix.wav', mix.astype(np.float32), SR); print('mix peak %.2f' % pk, 'dur %.2f' % DUR)
