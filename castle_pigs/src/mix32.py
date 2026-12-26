"""#32 stems: lek, com (comedic), act (action), mus, amb. SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice. Library first, proc whooshes on the cuts."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/shorts-media/tools'); import sfx_proc
SR = 48000; A = '/root/w32/audio'; LIB = '/home/user/shorts-media/sfx'
WD = json.load(open('/root/w32/scene/words.json'))['words']; DUR = 56.2; N = int(DUR * SR)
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
 (0.0, 'crash_pots', 'act', 1, 0.9), (0.02, 'thud', 'act', 2, None), (0.05, 'pig_squeal', 'com', 0, 0.8), (0.12, 'crumble', 'act', -2, 0.8), (0.48, 'thud', 'act', 2, None),
 (1.25, 'bonk', 'com', 1, None), (1.3, 'oink', 'com', 2, None), (1.9, 'bonk', 'com', -3, None),
 (w('twelve'), 'scrape', 'act', -4, 0.6), (w('thick'), 'thunk', 'act', 0, None), (w('Rebels') + 0.1, 'yay_small', 'com', -4, 0.7), (w('not'), 'stamp', 'com', -2, None), (w('out'), 'cackle', 'com', -6, 0.7),
 (w('King'), 'fanfare_tiny', 'com', -2, 0.8), (w('brings') + 0.1, 'oink', 'com', -5, None), (w('five'), 'rope_creak', 'act', 0, 0.7), (w('throwers') + 0.02, 'twang', 'act', 0, None), (w('throwers') + 0.2, 'twang', 'act', -2, None), (w('throwers') + 0.38, 'twang', 'act', -3, None),
 (w('pound') - 0.1, 'thud', 'act', 2, None), (w('castle', 2), 'thud', 'act', 0, None), (w('castle', 2) + 0.1, 'crumble', 'act', -4, 0.5), (w('day'), 'ding', 'com', -6, None), (w('night'), 'thud', 'act', 0, None), (w('weeks'), 'yawn', 'com', -4, 0.8),
 (w('chronicler'), 'paper', 'com', -4, 0.8), (w('basically'), 'scrape', 'com', -8, 0.5), (w('useless'), 'stamp', 'com', 1, None), (w('useless') + 0.15, 'crowd_aww', 'com', -5, 0.6),
 (w('writes'), 'draw', 'com', -3, 0.8), (w('real'), 'stamp', 'com', 0, None), (w('one', 2), 'gasp', 'com', -5, 0.6),
 (w('Send'), 'gallop', 'act', -3, 1.6), (w('pigs', 2), 'oink_double', 'com', 1, None), (w('fattest') + 0.12, 'boom_slow', 'act', 2, 0.9), (w('fattest') + 0.2, 'boing', 'com', -2, None), (w('fattest') + 0.4, 'oink', 'com', 0, None),
 (w('nobody'), 'yuck', 'com', -3, 0.6), (w('eat') + 0.1, 'huh', 'com', -4, None), (w('what'), 'pop', 'com', -4, None), (w('what') + 0.14, 'pop', 'com', -4, None), (w('what') + 0.28, 'pop', 'com', -4, None), (w('terrible'), 'oink_double', 'com', 0, None), (w('pigs', 3), 'crickets', 'com', -6, 0.7),
 (w('ram') - 0.2, 'gallop', 'act', -2, 0.5), (w('gate') - 0.12, 'bonk', 'com', 2, None), (w('gate') - 0.1, 'thud', 'act', 1, None), (w('gate') + 0.05, 'pig_squeal', 'com', -4, 0.5), (w('climb') - 0.1, 'wood_rattle', 'act', -3, 0.5), (w('climb') + 0.24, 'slide_whoosh', 'act', -2, 0.4), (w('wall') + 0.2, 'thud', 'act', 0, None),
 (w('no'), 'rope_creak', 'act', -1, 0.9), (w('no') + 0.1, 'oink', 'com', -2, None), (w('threw') + 0.1, 'grumble', 'com', -4, 0.7), (w('checked'), 'stamp', 'com', -1, None), (w('checked') + 0.3, 'crowd_aww', 'com', -4, 0.6),
 (w('trick'), 'ding', 'com', -1, None), (w('trick') + 0.2, 'gasp', 'com', -6, 0.5), (w('wall', 2), 'thud', 'act', 2, None), (w('wall', 2) + 0.05, 'bonk', 'com', -3, None), (w('attack', 2), 'slide_whoosh', 'act', -1, 0.6), (w('ground'), 'ding', 'com', -4, None), (w('under') + 0.1, 'gasp', 'com', -4, 0.6),
 (w('Miners') + 0.1, 'chisel', 'act', 0, 0.9), (w('tunnel'), 'chisel', 'act', 0, 0.9), (w('below'), 'crumble', 'act', -5, 0.7), (w('Wooden') + 0.0, 'thunk', 'act', 0, None), (w('Wooden') + 0.22, 'thunk', 'act', 0, None), (w('Wooden') + 0.44, 'thunk', 'act', 0, None), (w('Wooden') + 0.66, 'thunk', 'act', 0, None),
 (w('Now'), 'wood_rattle', 'act', -2, 1.2), (w('sticks'), 'gasp', 'com', -4, 0.6), (w('sticks') + 0.1, 'squeak', 'com', -3, None), (w('pigs', 4) - 0.1, 'gallop', 'act', -3, 0.9), (w('arrive'), 'oink_double', 'com', 1, None),
 (w('fat') - 0.02, 'thunk', 'act', 2, None), (w('fat') + 0.05, 'clatter', 'act', -4, 0.4), (w('Fat', 2) - 0.1, 'ignite', 'act', 1, 0.7), (w('burns'), 'fire_loop', 'act', 0, 1.4), (w('hot'), 'stamp', 'com', -3, None),
 (w('corner', 2) - 0.1, 'rope_creak', 'act', -1, 0.6), (w('sits') + 0.0, 'whistle', 'com', -3, 0.35), (w('down') - 0.05, 'boom_slow', 'act', 5, 1.4), (w('down') - 0.02, 'crumble', 'act', 3, None), (w('down') + 0.1, 'boing', 'com', -4, None),
 (w('rebels', 2), 'huh', 'com', -2, None), (w('move') - 0.05, 'march', 'act', -1, 0.8), (w('half'), 'wood_break', 'act', -3, 0.4), (w('half') + 0.02, 'thud', 'act', 2, None),
 (w('Hunger') + 0.2, 'grumble', 'com', 3, 1.2), (w('them', 2), 'grumble', 'com', 1, 0.7), (w('door'), 'steam_hiss', 'act', -6, 1.0), (w('bacon'), 'crowd_ooh', 'com', -1, 0.8),
 (w('John', 2), 'fanfare_tiny', 'com', -2, 0.8), (w('overkill'), 'twang', 'act', 0, None), (w('overkill') + 0.14, 'twang', 'act', -2, None), (w('overkill') + 0.1, 'oink_double', 'com', 0, None), (w('overkill') + 0.3, 'whistle', 'com', -6, 0.4),
 (w('rebuilt'), 'trowel', 'act', 0, 0.8), (w('that', 2), 'chisel', 'act', -2, 0.6), (w('Round') + 0.02, 'pop', 'com', 1, None), (w('Round') + 0.1, 'boing', 'com', 0, None), (w('see'), 'tweet', 'com', -4, 0.7),
 (w('corner', 4), 'snap', 'com', 1, None), (w('corner', 4) + 0.15, 'gallop', 'act', -6, 0.4), (w('remember') + 0.1, 'oink', 'com', 2, None), (w('remember') + 0.4, 'gasp', 'com', -7, 0.5)]
SFX = [(t, 'tok' if f == 'tock' else f, *r) for t, f, *r in SFX]
for t, f, st, d, ln in SFX:
    x = lib(f)
    if ln: x = x[:int(ln * SR)].copy(); x = fade(x, 0.02, 0.15)
    put(st, x, t, d)
# whooshes on the cuts that start with a whip
cuts = [0.95, w('Walls'), w('Rebels'), w('King'), w('They'), w('One'), w('So'), w('Send'), w('kind') - 0.1, w('So', 2), w('They', 2), w('no') - 0.1, w("Here's"), w('You', 3), w('Wooden'), w('The', 9), w('Fat', 2), w('But'), w('They', 4), w('Hunger'), w('King', 3), w('They', 5), w('So', 3)]
ev = [{'t': c - 0.3, 'type': 'whoosh', 'gain': 0.5, 'd': 0.4} for c in cuts]
ev[0]['t'] = 0.6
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
ROOM = [(w('One') - 0.1, w('Send') - 0.1), (w('kind') - 0.2, w('So', 2) - 0.1), (w('ground') - 0.1, w('pigs', 4) - 0.2), (w('As') - 0.1, w('corner', 2) - 0.2), (w('They', 4) - 0.1, w('King', 3) - 0.1)]; SEA = [(0, 0.01)]
gr, gs = gate(ROOM), gate(SEA)
for nm, g_, lv in (('amb_field', 1 - np.clip(gr + gs, 0, 1), -14), ('amb_room', gr, -13), ('sea_amb', gs, -10)):
    x = loop(lib(nm), N); x *= RL * db(-14 + lv) / rms(x); stem['amb'] += x * g_
ML = loop(lib('mus_medieval'), N); ML *= RL * db(-20) / rms(ML)
quiet = gate([(w('pigs', 3) + 0.3, w('They', 2) - 0.05), (w('just'), w('down')), (w('As') - 0.1, w('Fat', 2) - 0.1)], 0.1)
stem['mus'] += ML * (1 - 0.7 * quiet)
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
