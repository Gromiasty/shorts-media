// Scene gate for cartoon Shorts (guideline 2c): collisions, camera, framing on every draft frame, no rendering.
//   node eng/qa/qa_scene.mjs <scene.js> [--kit <kit-cartoon dir>] [--out report.json] [--step 0.0667] [--from s] [--to s] [--selftest <t0>]
// Exit 0 = no FAIL (warnings may remain), 1 = at least one FAIL, 2/3 = could not run.
// The kit is used as it is: look.js is served with one extra line that hands play()'s clip to the checker.
import {spawn} from 'node:child_process';
import {createServer} from 'node:http';
import {readFile, writeFile, rm, mkdtemp} from 'node:fs/promises';
import {existsSync, readFileSync} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const qaDir = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2), sceneArg = args[0];
const opt = (f, d) => args.includes(f) ? args[args.indexOf(f) + 1] : d;
if (!sceneArg) { console.error('usage: node qa_scene.mjs <scene.js> [--kit dir] [--out report.json] [--step s] [--from s] [--to s]'); process.exit(2); }
const sceneFile = path.resolve(sceneArg);
const kit = path.resolve(opt('--kit', process.env.KIT || '/home/user/kit/cartoon'));
const three = path.resolve(kit, '../web/node_modules/three');
const outFile = opt('--out', null), step = +opt('--step', 1 / 15), from = +opt('--from', 0), to = +opt('--to', 1e9);
for (const [p, what] of [[sceneFile, 'scene'], [path.join(kit, 'look.js'), 'kit (--kit)'], [path.join(three, 'package.json'), 'three.js next to the kit']])
  if (!existsSync(p)) { console.error(`=== missing ${what}: ${p} ===`); process.exit(3); }

const chrome = [process.env.CHROME, '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => p && existsSync(p));
if (!chrome) { console.error('=== no Chrome found (set CHROME) ==='); process.exit(3); }

const HOOK = 'window.CARTOON.clip = {seconds, fps, fade, shots, captions, world, run, people, at}; ';
const types = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2'};
const roots = {'/cartoon/': kit, '/three/': three, '/scene/': path.dirname(sceneFile), '/qa/': qaDir};
const server = createServer(async (req, res) => {
  try {
    const asked = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const prefix = Object.keys(roots).find(p => asked.startsWith(p));
    const file = path.join(roots[prefix], asked.slice(prefix.length));
    if (!file.startsWith(roots[prefix])) throw 0;
    let body = await readFile(file);
    if (asked === '/cartoon/look.js') {
      const s = body.toString(); if (!s.includes('window.FPS = fps;')) throw new Error('kit look.js changed: hook point not found');
      body = s.replace('window.FPS = fps;', HOOK + 'window.FPS = fps;');
    }
    res.writeHead(200, {'content-type': types[path.extname(file)] || 'application/octet-stream'}); res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));

const profile = await mkdtemp(path.join(os.tmpdir(), 'qa-browser-'));
const flags = ['--headless=new', `--user-data-dir=${profile}`, '--remote-debugging-port=0', '--hide-scrollbars', '--mute-audio', '--no-first-run',
  '--no-default-browser-check', '--window-size=540,960', 'about:blank'];
if (process.platform === 'darwin') flags.splice(1, 0, '--use-angle=metal'); else flags.push('--use-angle=swiftshader', '--use-gl=angle', '--enable-unsafe-swiftshader', '--no-sandbox');
const browser = spawn(chrome, flags, {stdio: 'ignore'});
const stop = async code => { browser.kill(); server.close(); await new Promise(r => setTimeout(r, 300)); await rm(profile, {recursive: true, force: true}).catch(() => {}); process.exit(code); };
let target;
for (let i = 0; i < 100 && !target; i++) {
  await new Promise(r => setTimeout(r, 200));
  try { const port = readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim();
    target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === 'page'); } catch {}
}
if (!target) { console.error('=== the hidden browser did not start ==='); await stop(3); }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let id = 1, pageError = null; const waiting = new Map();
ws.addEventListener('message', e => { const m = JSON.parse(e.data);
  if (m.id && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); }
  else if (m.method === 'Runtime.exceptionThrown') { pageError = m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text; console.error('SCENE ERROR', pageError); } });
const send = (method, params = {}) => new Promise(r => { const i = id++; waiting.set(i, r); ws.send(JSON.stringify({id: i, method, params})); });
const evaluate = async expr => { const r = await send('Runtime.evaluate', {expression: expr, awaitPromise: true, returnByValue: true});
  if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text); return r.result.result.value; };
await send('Runtime.enable'); await send('Page.enable');
// DRAFT_SIZE stays as the scene sets it; the checker never renders, so the picture size does not matter
const sceneUrl = '/scene/' + encodeURIComponent(path.basename(sceneFile));
const t0 = opt('--selftest', '2'), entry = args.includes('--selftest') ? `/qa/selftest.js?t0=${+t0 || 2}&s=` + encodeURIComponent(sceneUrl) : sceneUrl;   // --selftest: plant known mistakes, all must FAIL
await send('Page.navigate', {url: `http://127.0.0.1:${server.address().port}/cartoon/page.html?scene=${encodeURIComponent(entry)}`});
const began = Date.now();
while (!(await evaluate('window.READY === true').catch(() => false))) {
  await new Promise(r => setTimeout(r, 250));
  if (pageError || Date.now() - began > 90000) { console.error(pageError ? '=== the scene has an error ===' : '=== the scene did not get ready in 90 s ==='); await stop(3); }
}
let rep;
try { rep = await evaluate(`import('/qa/qa.js').then(m => m.run(${JSON.stringify({step, from, to})}))`); }
catch (e) { console.error('=== checker error: ' + e.message); await stop(3); }
if (outFile) await writeFile(outFile, JSON.stringify(rep, null, 1));
const r2 = x => x.toFixed(2);
for (const r of rep.rows) console.log(`${r.sev.padEnd(4)} ${r2(r.from)}-${r2(r.to)} s  ujęcie ${r.shot}  [${r.kind}] ${r.text}${r.why ? '  (wyjątek: ' + r.why + ')' : ''}`);
console.log(`SCENA: ${rep.fail ? 'FAIL' : 'PASS'}  ${rep.fail} błędów, ${rep.warn} ostrzeżeń, ${rep.frames} klatek co ${r2(rep.step)} s`);
if (args.includes('--selftest')) {   // every planted mistake must be a FAIL row at its time, of the kind that fits it
  const planted = await evaluate('window.QA_PLANTED || []'), want = {box: 'kolizja', wall: 'kolizja', slide: 'kolizja', cage: 'kamera', pair: 'kolizja'}; let ok = 0;
  for (const n of Object.keys(want)) {
    const pl = planted.find(x => x.name === n), hit = pl && rep.rows.some(r => r.sev === 'FAIL' && r.kind === want[n] && r.to >= pl.from - 0.1 && r.from <= pl.to + 0.15);
    ok += !!hit; console.log(`SELFTEST ${n.padEnd(5)} ${!pl ? 'NIE PODŁOŻONO (brak osób w kadrze od ' + t0 + ' s: wybierz inne t0)' : hit ? 'wykryty ' + r2(pl.from) + ' s' : 'PRZEPUSZCZONY ' + r2(pl.from) + ' s'}`);
  }
  console.log(`SELFTEST: ${ok === 5 ? 'PASS' : 'FAIL'}  ${ok}/5`); await stop(ok === 5 ? 0 : 1);
}
await stop(rep.fail ? 1 : 0);
