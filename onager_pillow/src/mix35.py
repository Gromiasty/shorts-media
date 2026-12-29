"""#35 stems: lek, com (comedic), act (action), mus, amb. SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice. Library first, proc whooshes on the cuts."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/shorts-media/tools'); import sfx_proc
SR = 48000; A = '/root/w35/audio'; LIB = '/home/user/shorts-media/sfx'
WD = json.load(open('/root/w35/scene/words.json'))['words']; DUR = 57.0; N = int(DUR * SR)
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
n = lambda a, x: wt(a, 1, x)
SFX = [  # (time, library name, stem, dB, max length)
 (0.0, 'yawn', 'com', -4, 0.3), (0.02, 'twang', 'act', 3, None), (0.17, 'wood_break', 'act', 3, 0.9), (0.2, 'hay_burst', 'act', 2, 0.9), (0.45, 'boing', 'com', 0, None), (0.75, 'gasp', 'com', -3, 0.5),
 (1.5, 'thunk', 'com', -5, 0.2), (1.98, 'thunk', 'com', -5, 0.2), (2.4, 'squeak', 'com', -4, 0.3), (n('giant', 2.9) - 0.05, 'pop', 'com', 1, None), (n('giant', 2.9), 'boing', 'com', -2, None), (n('giant', 2.9) + 0.25, 'stamp', 'com', 0, None),
 (n('stuffed', 4), 'sand', 'act', 2, 0.9), (n('chaff', 4.6), 'hay_burst', 'act', 3, 0.7), (n('chaff', 4.6) + 0.1, 'gasp', 'com', -3, 0.5),
 (n('Romans', 5.3), 'rope_creak', 'act', 1, 0.8), (n('onager', 6.2), 'fanfare_tiny', 'com', 0, 0.8), (n('wild', 7.2) - 0.1, 'pop', 'com', 0, None), (n('donkey', 7.7), 'neigh', 'act', 0, 0.8),
 (n('They', 8.8), 'chatter', 'com', -6, 0.6), (n('kicked', 9.8) + 0.05, 'bonk', 'act', 3, None), (n('kicked', 9.8) + 0.08, 'slide_whoosh', 'act', 1, 0.3), (n('kicked', 9.8) + 0.31, 'clack', 'com', 2, None), (n('kicked', 9.8) + 0.35, 'stamp', 'com', 0, None), (n('hunters', 10.9), 'ouch_hop', 'com', -1, 0.6),
 (n('Rude', 11.8), 'huh', 'com', -2, None), (n('effective', 12.6), 'ding', 'com', 0, None), (n('effective', 12.6) + 0.03, 'stamp', 'com', -1, None),
 (n('one', 13.3) - 0.1, 'wind_tumble', 'act', 0, 0.8), (n('jammed', 14.2), 'thunk', 'act', 2, None), (n('bundle', 14.9), 'rope_creak', 'act', 3, 1.2), (n('men', 16.7), 'heave', 'act', 1, 0.7), (n('cranked', 17), 'crank', 'act', 3, 1.2), (n('Eight', 16.6) + 0.1, 'stamp', 'com', -1, None), (n('flat', 17.9), 'click', 'act', 2, None),
 (n('guy', 18.9), 'tok', 'com', -2, None), (n('guy', 18.9) + 0.35, 'tok', 'com', -2, None), (n('hammer', 20.2) + 0.08, 'strike', 'act', 3, None), (n('hammer', 20.2) + 0.12, 'twang', 'act', 2, 0.5), (n('hammer', 20.2) + 0.24, 'thud', 'act', 3, 0.5), (n('hammer', 20.2) + 0.3, 'ow', 'com', -3, 0.4), (n('Very', 20.95), 'stamp', 'com', 0, None), (n('tech', 21.6), 'ding', 'com', 0, None), (n('tech', 21.6) + 0.35, 'crickets', 'com', -5, 0.3),
 (n('But', 22.3), 'creak_puff', 'com', -2, 0.8), (n('stone', 23.7) - 0.05, 'thud', 'act', 4, None), (n('falls', 25.2) - 0.1, 'thunk', 'act', 4, None), (n('falls', 25.2) - 0.03, 'crumble', 'act', 4, 1.2), (n('falls', 25.2) + 0.1, 'boom_slow', 'act', 2, 1.0), (n('apart', 25.6), 'stamp', 'com', 0, None), (n('apart', 25.6) + 0.2, 'crowd_aww', 'com', -1, 0.8),
 (n("enemy's", 27.1) - 0.15, 'crowd_cheer', 'com', -3, 0.9), (n("enemy's", 27.1) + 0.2, 'stamp', 'com', -1, None), (n('Yours', 28.05), 'huh', 'com', -1, None), (n('Yours', 28.05) + 0.1, 'stamp', 'com', 0, None), (n('Yours', 28.05) + 0.2, 'crumble', 'act', -2, 0.4),
 (n('Roman', 29), 'paper', 'com', 0, 0.6), (n('swore', 29.6) + 0.1, 'whistle', 'com', -3, 0.5), (n("wasn't", 30.3) - 0.05, 'boom_slow', 'act', 3, 0.7), (n("wasn't", 30.3) + 0.3, 'pop', 'com', -1, None), (n('what', 31.3), 'huh', 'com', -2, None),
 *[(n('So', 31.2) + i * 0.13, 'pop', 'com', -3, None) for i in range(3)], (n('trick', 32.6) - 0.08, 'ding', 'com', 1, None), (n('stone', 33.3), 'draw', 'act', 1, 0.4), (n('leaves', 33.6) + 0.08, 'slide_whoosh', 'act', 2, 0.5), (n("doesn't", 34.8) - 0.05, 'boing', 'com', 1, None), (n('arm', 34.4) - 0.1, 'wood_rattle', 'act', 1, 0.7),
 (n('still', 35.8), 'wind_tumble', 'act', 2, 1.2), (n('full', 36.6), 'whistle', 'com', -3, 0.6), (n('something', 37.7), 'brrr', 'com', 0, 0.9), (n('stop', 38.6), 'gasp', 'com', -1, 0.5),
 (n('pillow', 39.7) - 0.15, 'slide_whoosh', 'com', 0, 0.4), (n('pillow', 39.7) + 0.2, 'plop', 'com', 1, None), (n('hit', 41.3), 'bonk', 'act', 5, None), (n('hit', 41.3), 'thud', 'act', 4, 0.6), (n('hit', 41.3) + 0.02, 'stamp', 'com', -1, None), (n('everything', 41.7), 'wood_rattle', 'act', 3, 0.9), (n('shatters', 42.6), 'crumble', 'act', 5, 1.1), (n('shatters', 42.6) + 0.1, 'crash_pots', 'act', 0, 0.8),
 (n("That's", 43.7), 'grumble', 'com', 0, 0.6), (n('kick', 44.6) - 0.02, 'bonk', 'act', 4, None), (n('kick', 44.6), 'crumble', 'act', 2, 0.6), (n('kick', 44.6) + 0.05, 'neigh', 'com', 1, 0.6), (n('catches', 46) - 0.25, 'slide_whoosh', 'act', 1, 0.3), (n('catches', 46) + 0.05, 'plop', 'com', 2, None), (n('catches', 46) + 0.07, 'hay_burst', 'act', 2, 0.6), (n('arm', 46.5), 'pfft', 'com', -1, 0.5),
 (n('bricks', 47.9) + 0.1, 'twang', 'act', 1, 0.4), (n('soak', 48.2), 'thud', 'act', 3, None), (n('soak', 48.2) + 0.05, 'mud_gloop', 'com', 1, 0.8), (n('rest', 49), 'yay_small', 'com', -3, 0.5), (n('enemy', 49.7), 'whistle', 'com', 0, 0.7), (n('rock', 50.5) - 0.05, 'thud', 'act', 5, None), (n('rock', 50.5), 'stamp', 'com', -1, None), (n('rock', 50.5) + 0.1, 'gasp', 'com', -1, 0.4), (n('wall', 51.4), 'ding', 'com', 0, None), (n('keep', 51.1), 'purr', 'com', -3, 0.6),
 (n('Roman', 52), 'fanfare_tiny', 'com', 0, 0.8), (n('Masters', 53.2), 'clap', 'com', -3, 0.8), (n('bedding', 53.9), 'squeak', 'com', 0, 0.4), (n('bedding', 53.9) + 0.05, 'stamp', 'com', 0, None), (n('weapon', 54.9), 'grumble', 'com', 0, 0.5), (n('back', 55.6) - 0.1, 'bonk', 'act', 4, None), (n('back', 55.6) - 0.05, 'boing', 'com', 2, None), (n('back', 55.6), 'hay_burst', 'act', 1, 0.4), (n('remember', 56.2) + 0.1, 'yawn', 'com', 0, 0.8)]
SFX = [(t, 'tok' if f == 'tock' else f, *r) for t, f, *r in SFX]
for t, f, st, d, ln in SFX:
    x = lib(f)
    if ln: x = x[:int(ln * SR)].copy(); x = fade(x, 0.02, 0.15)
    put(st, x, t, d)
# whooshes on the cuts that start with a whip
cuts = [1.3, n('A', 2.8), n('Romans', 5.3), n('They', 8.5), n('Rude', 11.8), n('It', 13.1), n('Eight', 16.6), n('Very', 20.95), n('But', 22.3), n('Not', 26.7), n('Yours', 28.05), n('A', 28.5), n('So', 31.2), n('the', 33.1), n("It's", 35.6), n('No', 39.3), n('and', 41.6), n("That's", 43.7), n('So', 45.1), n('The', 49.6), n('Roman', 52), n('So', 54.5), n('remember', 56.2)]
ev = [{'t': c - 0.3, 'type': 'whoosh', 'gain': 0.5, 'd': 0.4} for c in cuts]
ev[0]['t'] = 1.05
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
ROOM = [(0, 1.3), (n('Roman', 52) - 0.12, n('So', 54.5) - 0.12), (56.1, DUR)]; SEA = [(0, 0.01)]
gr, gs = gate(ROOM), gate(SEA)
for nm, g_, lv in (('amb_field', 1 - np.clip(gr + gs, 0, 1), -14), ('amb_room', gr, -13), ('sea_amb', gs, -10)):
    x = loop(lib(nm), N); x *= RL * db(-14 + lv) / rms(x); stem['amb'] += x * g_
ML = loop(lib('mus_roman'), N); ML *= RL * db(-20) / rms(ML)
quiet = gate([(n('tech', 21.6) + 0.35, n('But', 22.3) - 0.1), (n('Yours', 28.05) + 0.2, n('A', 28.5))], 0.1)
stem['mus'] += ML * (1 - 0.7 * quiet)
act = np.zeros(N)
for x_ in WD: act[int(x_['s'] * SR):int((x_['e'] + 0.05) * SR)] = 1
k = int(0.08 * SR); c = np.cumsum(np.concatenate([[0], act])); a = (c[k:] - c[:-k]) / k; act = np.concatenate([a, np.full(N - len(a), a[-1])])
for s_ in ['com', 'act']: stem[s_] *= (1 - act * (1 - db(-6)))[:, None]
stem['mus'] *= (1 - act * (1 - db(-5)))[:, None]
os.makedirs(A + '/stems', exist_ok=True)
for k_, x in {'lek': lek, **stem}.items():
    sf.write(f'{A}/stems/{k_}.wav', x.astype(np.float32), SR); print(k_, 'peak %.2f' % np.abs(x).max())
G = {'lek': 0, 'com': 0.5, 'act': 3.5, 'mus': 7, 'amb': 0}   # -17 LUFS
mix = sum(sf.read(f'{A}/stems/{k_}.wav')[0] * db(g) for k_, g in G.items())
pk = np.abs(mix).max(); mix = mix / max(1, pk / 0.95)
sf.write(A + '/mix.wav', mix.astype(np.float32), SR); print('mix peak %.2f' % pk, 'dur %.2f' % DUR)
