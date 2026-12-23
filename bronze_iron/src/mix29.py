"""#29 stems: lek, com (comedic), act (action), mus, amb. SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice. Library first, proc whooshes on the cuts."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/shorts-media/tools'); import sfx_proc
SR = 48000; A = '/root/w29/audio'; LIB = '/home/user/shorts-media/sfx'
WD = json.load(open('/root/w29/scene/words.json'))['words']; DUR = WD[-1]['e'] + 0.2; N = int(DUR * SR)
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
 (0.0, 'slide_whoosh', 'act', -4, 0.4), (0.12, 'strike', 'act', -2, 0.8), (0.3, 'crumble', 'act', -6, 0.7),
 (1.0, 'boing', 'com', 0, None), (1.4, 'huh', 'com', -4, None),
 (w('Hard'), 'clack', 'com', -4, None), (w('Shiny'), 'ding', 'com', -3, None), (w('Never') - 0.05, 'drip', 'com', -4, None), (w('rusts'), 'water_rush', 'act', -10, 0.8),
 (w('bends'), 'boing', 'com', 0, None),
 (w('Greek'), 'paper', 'com', -4, 0.9), (w('Gauls'), 'chatter', 'act', -10, 1.6), (w('straighten'), 'squeak', 'com', -4, None), (w('swords') - 0.1, 'squeak', 'com', -5, None),
 (w('foot') + 0.02, 'bonk', 'com', 0, None), (w('foot') + 0.3, 'yawn', 'com', -8, 0.8),
 (w('armies'), 'clatter', 'act', -3, 1.0), (w('bronze', 2), 'clatter', 'act', -5, 0.8), (w('this', 3), 'huh', 'com', -4, None),
 (w('because') + 0.15, 'strike', 'act', -4, 0.5), (w('harder'), 'stamp', 'com', -3, None),
 (w('hammered') - 0.1, 'chisel', 'act', -5, 0.9), (w('match'), 'ding', 'com', -5, None),
 (w('was', 2), 'grumble', 'com', -6, 0.8), (w('easy'), 'stamp', 'com', -3, None),
 (w('furnaces'), 'fire_burst', 'act', -6, 1.2), (w('melt'), 'pfft', 'com', -3, None),
 (w('came') + 0.35, 'squelch', 'com', -2, None), (w('dirty'), 'steam_hiss', 'act', -6, 0.8), (w('sponge'), 'yuck', 'com', -5, 0.7),
 (w('beat'), 'hit', 'act', -4, 0.5), (w('dirt'), 'hit', 'act', -4, 0.5), (w('out', 2), 'hit', 'act', -4, 0.5),
 (w('Hint') + 0.05, 'paper', 'com', -4, 0.7), (w('shopping'), 'ding', 'com', -5, None),
 (w('copper') + 0.1, 'thunk', 'act', -3, None), (w('copper') + 0.3, 'thunk', 'act', -5, None), (w('tin') + 0.1, 'tok', 'com', -2, None),
 (w('tin', 2), 'fanfare_tiny', 'com', -7, 0.9), (w('rare'), 'stamp', 'com', -3, None),
 (w('shipwreck'), 'wood_break', 'act', -4, 1.0), (w('carried') + 0.2, 'bubble', 'com', -4, 0.9),
 (w('two'), 'scan', 'com', -8, 0.9), (w('miles'), 'whistle', 'com', -7, 0.8),
 (w('trick'), 'ding', 'com', -2, None)] + [(w('iron', 3) + i * 0.13, 'pop', 'com', -5, None) for i in range(6)] + [(w('everywhere'), 'stamp', 'com', -3, None),
 (w('Hills'), 'thud', 'com', -5, None), (w('Swamps'), 'mud_gloop', 'com', -4, 0.6), (w('garden') - 0.05, 'plop', 'com', 0, None), (w('garden') + 0.15, 'slide_whoosh', 'com', -6, 0.5),
 (w('nobles'), 'fanfare_tiny', 'com', -5, 1.0), (w('armed', 2), 'yay_small', 'com', -3, None), (w('everybody'), 'clatter', 'act', -6, 0.7),
 (w('learned'), 'tick', 'com', -4, None), (w('add'), 'tick', 'com', -4, None), (w('carbon'), 'fizzle', 'com', -5, 0.6), (w('quench'), 'steam_hiss', 'act', 0, 1.0),
 (w('Steel'), 'ding', 'com', -3, None), (w('Cheap') - 0.05, 'snap', 'com', -2, None), (w('Cheap') + 0.05, 'squelch', 'com', -3, None),
 (w('Masters'), 'chisel', 'act', -7, 0.7), (w('good', 2), 'stamp', 'com', -2, None), (w('enough') + 0.1, 'boing', 'com', -3, None),
 (w('best'), 'yay_small', 'com', -6, None), (w('lost'), 'crowd_aww', 'com', -5, 1.2)]
for t, f, st, d, ln in SFX:
    x = lib(f)
    if ln: x = x[:int(ln * SR)].copy(); x = fade(x, 0.02, 0.15)
    put(st, x, t, d)
# whooshes on the cuts that start with a whip
cuts = [0.95, w('This'), w('This', 2), w('One'), w('Gauls'), w('With'), w('So'), w('Not'), w('Good'), w('Not', 2), w('It', 5), w('So', 2), w('Hint'), w('Bronze', 4), w('And'), w('One', 2), w('mine'), w("Here's"), w('Hills'), w('Swamps'), w('Maybe'), w('So', 3), w('Then'), w('and', 2), w('Steel'), w('iron', 5), w('So', 4)]
ev = [{'t': c - 0.3, 'type': 'whoosh', 'gain': 0.5, 'd': 0.4} for c in cuts]
ev[0]['t'] = 0.6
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
FORGE = [(w('Good') - 0.1, w('Hint') - 0.1), (w('Then') - 0.1, w('Steel') - 0.1), (w('iron', 5) - 0.1, w('So', 4) - 0.1)]
x = loop(lib('amb_field'), N); x *= RL * db(-14 - 14) / rms(x); stem['amb'] += x * (1 - gate(FORGE))
x = loop(lib('forge_amb'), N); x *= RL * db(-14 - 13) / rms(x); stem['amb'] += x * gate(FORGE)
ML = loop(lib('mus_medieval'), N); ML *= RL * db(-20) / rms(ML)
quiet = gate([(w('mid-battle') + 0.6, w('foot'))], 0.1)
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
