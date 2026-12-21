#!/usr/bin/env python3
"""Text and publication gate (guideline section 1, checklist): checks, never changes anything.
  python3 eng/qa/qa_text.py <NN-tekst.md> <voNN.txt> [<NN-publikacja.md>] [--out report.json]
Exit 0 = PASS (warnings may remain), 1 = FAIL, 2 = could not run."""
import json, re, sys, os

BAD = re.compile(r'\b(kill\w*|murder\w*|dead\w*|krew|krwi|krwaw\w*|blood\w*|minecraft|kids?)\b', re.I)
WORDS = (125, 170)
HOOK_MAX = 6
ONES = {w: i for i, w in enumerate('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split())}
TENS = {w: 10 * i for i, w in enumerate('_ _ twenty thirty forty fifty sixty seventy eighty ninety'.split()) if w != '_'}


def years(vo):
    """spoken years in the voice-over: 'nineteen forty-two' -> 1942, 'eighteen oh five' -> 1805"""
    t = re.sub(r'[^a-z\- ]', ' ', vo.lower()); out = []
    for a, b, c in re.findall(r'\b(seventeen|eighteen|nineteen|sixteen|fifteen)[ -](oh|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen)(?:[ -](one|two|three|four|five|six|seven|eight|nine))?', t):
        hi = ONES[a]; lo = ONES.get(c, 0) if b == 'oh' else (TENS[b] + ONES.get(c, 0) if b in TENS else ONES[b])
        out.append(hi * 100 + lo)
    return out


def main(a):
    if len(a) < 2 or a[0].startswith('-'):
        print(__doc__); return 2
    opt = lambda f: a[a.index(f) + 1] if f in a else None
    pos = [x for i, x in enumerate(a) if not x.startswith('--') and (i == 0 or a[i - 1] != '--out')]
    for p in pos:
        if not os.path.exists(p): print('brak pliku', p); return 2
    tx = open(pos[0], encoding='utf-8').read(); vo = open(pos[1], encoding='utf-8').read().strip()
    pub = open(pos[2], encoding='utf-8').read() if len(pos) > 2 else ''
    rows = []
    add = lambda sev, text: rows.append({'sev': sev, 'text': text})
    field = lambda k: (re.search(r'^' + k + r'[^\n:]*:\s*(.+)$', tx, re.M) or [None, ''])[1].strip()

    first = tx.lstrip().splitlines()[0] if tx.strip() else ''
    if not first.startswith('EMOCJA'): add('FAIL', 'plik tekstu nie zaczyna się od EMOCJA')
    if not field('ZAGADKA'): add('FAIL', 'brak linii ZAGADKA')
    m = re.search(r'^ODPOWIEDŹ OD:[^\n]*?(?:słowo|ok\.)\s*~?(\d+)\.?\s*(?:słowa\s+)?z (\d+)', tx, re.M)
    toks = vo.split(); n = len(toks)
    if not m: add('FAIL', 'brak linii "ODPOWIEDŹ OD: słowo N z M"')
    else:
        N, M = int(m.group(1)), int(m.group(2))
        if M != n: add('WARN' if abs(M - n) <= 3 else 'FAIL', f'tekst deklaruje {M} słów, lektor ma {n}')
        if N <= n / 2: add('FAIL', f'odpowiedź od słowa {N} z {n}: ma być w drugiej połowie')
    if not WORDS[0] <= n <= WORDS[1]: add('FAIL', f'{n} słów, ma być {WORDS[0]}-{WORDS[1]}')

    sents = [s for s in re.split(r'(?<=[.!?])\s+', vo.replace('\n', ' ')) if s]
    hook = len(sents[0].split()) if sents else 0
    if hook > HOOK_MAX: add('FAIL', f'hook lektora {hook} słów (max {HOOK_MAX}): "{sents[0]}"')
    ht = field('HOOK TEKSTOWY').strip('"* ')
    if not ht: add('FAIL', 'brak linii HOOK TEKSTOWY')
    elif len(ht.split()) > HOOK_MAX: add('FAIL', f'hook tekstowy {len(ht.split())} słów (max {HOOK_MAX})')
    elif ht.lower().rstrip('.?! ') in sents[0].lower(): add('WARN', 'hook tekstowy powtarza hook lektora, ma dokładać stawkę')

    # jokes: 2-3 numbered lines in the Żarty section, first before 10 s
    sec = re.search(r'## Żarty.*?\n(.*?)(?=\n## |\Z)', tx, re.S)
    j = re.findall(r'^\d+\.', sec.group(1), re.M) if sec else []
    if not sec: add('WARN', 'brak sekcji Żarty (starszy format tekstu?)')
    elif not 2 <= len(j) <= 3: add('FAIL', f'{len(j)} żartów, ma być 2-3')

    # persona formulas must be spoken in the script
    fp = field('FORMUŁY PERSONY'); forms = re.findall(r'"([^"]+)"', fp)
    norm = lambda s: re.sub(r'[^a-z0-9 ]', '', s.lower().replace('“', '"').replace('”', '"'))
    if not forms: add('FAIL', 'brak formuł persony w cudzysłowie (FORMUŁY PERSONY)')
    for f in forms:
        if norm(f) not in norm(vo): add('FAIL', f'formuły persony "{f}" nie ma w tekście lektora')
    if not 1 <= len(forms) <= 2: add('WARN', f'{len(forms)} formuł persony, ma być 1-2')

    if 'pętl' not in field('KONIEC').lower(): add('WARN', 'KONIEC nie opisuje pętli do zdania 1 (jeśli to test, wpisz wyjątek)')
    if sents and sents[0].lower().rstrip('.!?') not in norm(field('KONIEC')).replace('"', '') and sents[0].lower().rstrip('.!?') not in field('KONIEC').lower():
        add('WARN', 'KONIEC nie cytuje zdania 1 (pętla niesprawdzalna)')

    # forbidden words: title, description, thumbnail text, first 3 s of VO (first 9 words), whole publication file
    first3 = ' '.join(toks[:9]); title = field('TYTUŁ') or (re.search(r'\*\*Tytuł:\*\*\s*(.+)', pub) or [None, ''])[1]
    for where, s in [('tytuł', title), ('pierwsze 3 s lektora', first3), ('hook tekstowy', ht), ('publikacja', pub)]:
        for b in BAD.findall(s): add('FAIL', f'zakazane słowo "{b}" ({where})')
    if not re.search(r'\|\s*How It Works #\d+\s*$', title.strip()): add('FAIL', f'tytuł bez "| How It Works #NN": "{title}"')
    if pub:
        if not re.search(r'przypięt', pub, re.I): add('FAIL', 'brak tekstu przypiętego komentarza w publikacji')
        for k in ['TikTok', 'Instagram', 'Facebook', 'Tagi']:
            if k not in pub: add('FAIL', f'publikacja bez sekcji {k}')

    # facts: every spoken year must be in the fact-check table; rows with several dates get a second look
    ft = (re.search(r'## Fact-check.*', tx, re.S) or [''])[0]
    if not ft: add('FAIL', 'brak sekcji Fact-check i źródła')
    for y in sorted(set(years(vo))):
        row = [r for r in ft.splitlines() if str(y) in r]
        if not row: add('FAIL', f'rok {y} z lektora nie ma wiersza w fact-checku')
        elif len(set(re.findall(r'\b1[5-9]\d\d\b', ' '.join(row)))) > 1:
            add('WARN', f'rok {y}: wiersz fact-checku ma kilka dat, sprawdź czy czasownik w lektorze pasuje: ' + row[0].strip()[:140])
    for k in re.findall(r'\b\d[\d ,.]*\d\b|\b\d\b', vo):
        if k.strip() and k.strip() not in ft: add('WARN', f'liczba "{k.strip()}" z lektora nie występuje w fact-checku')
    if ft and not re.search(r'https?://', tx[tx.find('## Fact-check'):]): add('FAIL', 'fact-check bez żadnego źródła (URL)')

    fail = sum(r['sev'] == 'FAIL' for r in rows); warn = len(rows) - fail
    for r in rows: print(f"{r['sev']:<4} {r['text']}")
    print(f"TEKST: {'FAIL' if fail else 'PASS'}  {fail} błędów, {warn} ostrzeżeń ({n} słów, hook {hook}, odpowiedź od {m.group(1) if m else '?'})")
    if opt('--out'): json.dump({'fail': fail, 'warn': warn, 'rows': rows}, open(opt('--out'), 'w'), ensure_ascii=False, indent=1)
    return 1 if fail else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
