"""#30 stems: lek, com (comedic), act (action), mus, amb. SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice. Library first, proc whooshes on the cuts."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/shorts-media/tools'); import sfx_proc
SR = 48000; A = '/root/w30/audio'; LIB = '/home/user/shorts-media/sfx'
WD = json.load(open('/root/w30/scene/words.json'))['words']; DUR = WD[-1]['e'] + 0.2; N = int(DUR * SR)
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
 (0.0, 'blast1', 'act', -4, 0.8), (0.1, 'crumble', 'act', -3, 0.9), (0.3, 'fanfare_tiny', 'com', -6, 0.7),
 (1.0, 'scrape', 'com', -8, 0.5), (1.55, 'scrape', 'com', -9, 0.5), (2.05, 'yawn', 'com', -8, 0.6),
 (w('Real') + 0.1, 'snap', 'com', -6, 0.3), (w('Often'), 'snap', 'com', -5, 0.3), (w("women's") + 0.05, 'snap', 'com', 0, None), (w("women's") + 0.2, 'gasp', 'com', -4, 0.9),
 (w('armies'), 'thunk', 'com', -3, None), (w('badly'), 'crowd_ooh', 'com', -6, 0.9),
 (w('Rhodes'), 'wave', 'act', -6, 1.6), (w('military'), 'ship_horn', 'com', -8, 0.8)] + [(w('Ten') + 0.1 + i * 0.16, 'clack', 'com', -5, 0.3) for i in range(7)] + [(w('wine'), 'yay_small', 'com', -4, 0.9),
 (w('hair', 3) - 0.02, 'thud', 'act', 2, None), (w('hair', 3) + 0.12, 'boing', 'com', -4, None),
 (w('ballista'), 'ding', 'com', -3, None), (w('ballista') + 0.3, 'fanfare_tiny', 'com', -6, 0.8),
 (w('writer'), 'paper', 'com', -5, 0.8), (w('fifty-pound') + 0.2, 'heave', 'com', -3, 0.9),
 (w('four') - 0.1, 'whistle', 'com', -6, 1.3), (w('fields') + 0.33, 'crowd_ooh', 'com', -5, 0.5),
 (w('what'), 'pop', 'com', -5, None), (w('what') + 0.12, 'pop', 'com', -5, None), (w('what') + 0.24, 'pop', 'com', -5, None), (w('what') + 0.36, 'pop', 'com', -5, None),
 (w("It's") + 0.05, 'pop', 'com', -4, None), (w("It's") + 0.2, 'pop', 'com', -4, None), (w('decoration') + 0.12, 'stamp', 'com', -2, None),
 (w('bowstring'), 'twang', 'com', 0, None), (w('either') - 0.05, 'stamp', 'com', -3, None),
 (w('arms'), 'ding', 'com', -4, None), (w('bow') - 0.1, 'bowdraw', 'act', -3, 0.9), (w("don't") - 0.3, 'heave', 'com', -4, 0.9), (w("don't"), 'stamp', 'com', -4, None), (w("don't") + 0.5, 'squeak', 'com', -6, 0.4),
 (w('stiff'), 'knock', 'com', -3, 0.5), (w('leg'), 'ding', 'com', -3, None), (w('where'), 'huh', 'com', -5, None), (w('hide'), 'rope_creak', 'act', -6, 0.6),
 (w('music'), 'ow', 'com', -9, 0.5), (w('trick'), 'ding', 'com', -3, None), (w('stuck'), 'slide_whoosh', 'act', -5, 0.5), (w('through') + 0.05, 'thunk', 'act', -2, None),
 (w('twisted') - 0.1, 'rope_creak', 'act', 0, 1.0), (w('Winch'), 'crank', 'act', 0, 1.0), (w('twist') - 0.3, 'rope_creak', 'act', -1, 1.3), (w('tighter'), 'squeak', 'com', -5, 0.5),
 (w('snap') - 0.04, 'twang', 'act', 2, None), (w('snap'), 'slide_whoosh', 'act', -2, 0.5), (w('Goodbye') + 0.03, 'blast2', 'act', 1, 1.2), (w('Goodbye') + 0.15, 'crumble', 'act', 0, 1.2),
 (w('pulls') - 0.2, 'rope_creak', 'act', -2, 0.8), (w('harder'), 'squeak', 'com', -4, 0.5), (w('shot') - 0.1, 'whistle', 'com', -4, 0.8), (w('crooked') + 0.08, 'wood_break', 'act', 1, 0.9), (w('crooked') + 0.2, 'crash_pots', 'com', -6, 0.7),
 (w('same') - 0.03, 'fanfare_tiny', 'com', -5, 0.9), (w('engineers', 2), 'ding', 'com', -5, None), (w('bad') - 0.03, 'boing', 'com', 0, None), (w('days'), 'cackle', 'com', -7, 0.7),
 (w('before'), 'snap', 'com', -6, 0.3), (w('next'), 'snap', 'com', -6, 0.3), (w('haircut'), 'snap', 'com', -3, None), (w('haircut') + 0.15, 'gasp', 'com', -5, 0.8)]
for t, f, st, d, ln in SFX:
    x = lib(f)
    if ln: x = x[:int(ln * SR)].copy(); x = fade(x, 0.02, 0.15)
    put(st, x, t, d)
# whooshes on the cuts that start with a whip
cuts = [0.95, w('Real'), w('And'), w('Rhodes'), w('Ten'), w('All'), w('One'), w('four'), w('So'), w("It's", 2), w('Look'), w('A'), w('These'), w("They're"), w('So', 2), w('Hint'), w("Here's"), w('fat'), w('Winch'), w('both'), w('Let'), w('But'), w('shot'), w('So', 3), w('tuned'), w('Roman'), w('So', 4)]
ev = [{'t': c - 0.3, 'type': 'whoosh', 'gain': 0.5, 'd': 0.4} for c in cuts]
ev[0]['t'] = 0.6
x = sfx_proc.render(ev, DUR)[:N]; x = np.pad(x, ((0, N - len(x)), (0, 0))); stem['com'] += x * (RL * db(-14) / rms(x)) * 0.8
def pluckn(f, d=1.1, seed=1):
    n = int(SR / f); r = np.random.default_rng(seed); q = r.uniform(-1, 1, n); out = np.zeros(int(d * SR))
    for i in range(0, len(out), n):
        out[i:i + n] = q[:len(out) - i]; q = 0.994 * 0.5 * (q + np.roll(q, 1))
    return fade(np.stack([out, out], 1), 0.002, 0.3)
E3, G3, C4 = 164.8, 207.7, 220.0
for i, f in enumerate([220, 277, 330, 440, 330, 277]): put('com', pluckn(f, 0.8, i), w('engineers') + 0.1 + i * 0.2, -2)
put('com', pluckn(E3), w('plucked'), 5); put('com', pluckn(G3), w('guitar'), 5)
put('com', pluckn(E3, 0.6), w('tuned') + 0.05, 3); put('com', pluckn(C4 * 0.97, 0.6), w('tuned') + 0.3, 3)
put('com', pluckn(220, 1.3, 1), w('same') - 0.05, 6); put('com', pluckn(440, 1.3, 2), w('same') - 0.04, 3)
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
ROOM = [(w('Real') - 0.1, w('And') - 0.1), (w("They're") - 0.1, w('So', 2) - 0.1), (w('Hint') - 0.1, w('Winch') - 0.1), (w('So', 4) - 0.1, DUR)]; SEA = [(w('Rhodes') - 0.1, w('All') - 0.1)]
gr, gs = gate(ROOM), gate(SEA)
for nm, g_, lv in (('amb_field', 1 - np.clip(gr + gs, 0, 1), -14), ('amb_room', gr, -13), ('sea_amb', gs, -10)):
    x = loop(lib(nm), N); x *= RL * db(-14 + lv) / rms(x); stem['amb'] += x * g_
ML = loop(lib('mus_roman'), N); ML *= RL * db(-20) / rms(ML)
quiet = gate([(w('wine') + 0.35, w('hair', 3) + 0.4), (w('snap') - 0.45, w('snap')), (w('plucked') - 0.1, w('Roman') - 0.1)], 0.1)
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
