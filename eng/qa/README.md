# eng/qa: automatic quality gates for cartoon Shorts

Seven checks, all read-only, both exit 1 on FAIL (so a script or an autopilot can stop on them). Guideline section 2c.

| Gate | When | Command | Time |
|---|---|---|---|
| Scene | before every draft goes to Mark | `node eng/qa/qa_scene.mjs scene/scene.js --kit ~/kit/cartoon --out out/qa_scene.json` | ~5 s |
| File | before publishing (and on the draft with `--draft`) | `python3 eng/qa/qa_file.py final.mp4 --vo audio/lektor.wav --thumb thumb.png` | ~30 s |

**Scene gate** (`qa.js`, runs in the kit page, no rendering): every draft frame (15 fps), both shots of a cross-fade.
- FAIL: person inside a solid or through a wall (outline read from the person's drawing, head and arms included), two people in one spot, a moving prop inside a still solid (both directions), camera inside a solid, the shot's `focusOn` out of frame for 0.5 s or more.
- WARN: head or `focusOn` under the captions or YouTube's buttons/title, head cut by the frame, subject or face hidden behind something, flat person seen from the side, camera within 15 cm of a surface, a collision under 4% of the frame height.
- Ignored: anything out of frame, transparent materials, glows (`MeshBasicMaterial` with `toneMapped: false`), floors, parts of one model whose common group is under 6 m, things resting on the surface below them, hills unless the prop's centre is buried.
- Scene options: `window.QA_ALLOW = [{match: 'regex', why: 'reason'}]`, `window.QA_IGNORE = [obj]`, `window.QA_ZONES`, `window.NAMES` (Map person → name).
- The kit is not modified: `qa_scene.mjs` serves `look.js` with one line that exposes `play()`'s clip as `window.CARTOON.clip`.
- `--selftest <t0>` plants five known mistakes one after another from second t0 (box, wall, sliding box, camera in a box, two people in one spot), only on people the camera sees and scaled to their size and distance, then checks each one against the FAIL rows and prints `SELFTEST PASS 5/5` (exit 0) or names the missed one (exit 1; `NIE PODŁOŻONO` = no person in frame from t0, pick another t0). Run it after any change to `qa.js` and, in the automat, once per film as proof that the gate can see. Fixed 21.12 after #27, where the old test planted mistakes out of frame or too small and reported 3-4 of 5. Verified 5/5 on #22, #25, #26, #27 from two start times each.

**File gate** (`qa_file.py`): size/fps/codecs, 10–60 s, not shorter than the voice-over, audio = video length, < 99 MB, loudness −21.5…−16.5 LUFS and true peak ≤ −1 dBTP (the range of #24/#25, which Mark judged right; nothing is changed), no silence ≥ 0.9 s (0.5 s at the start), no black ≥ 0.2 s, no freeze ≥ 2 s (warn from 1.2 s), thumbnail 1080×1920 and not black.

Results on 21.12.2026: #25 scene PASS (4 WARN, all real: head under the buttons in shots 7 and 16, Marey cut by the frame edge, cat under the captions); #24 scene FAIL (7, overlapping tanks in shots 1 and 7, missed by the old test) and 15 WARN (officer's face under the captions in shots 7 and 12). Both final files PASS.

## More gates (21.12.2026)

| Gate | Command | What it catches |
|---|---|---|
| Text | `python3 eng/qa/qa_text.py NN-tekst.md voNN.txt NN-publikacja.md` | checklist of guideline section 1 (word count, hooks, answer in the 2nd half, forbidden words, title format, years/numbers vs the fact-check table). Written for the #26+ text format; #24/#25 correctly show the answer before 50 % |
| Sync | `python3 eng/qa/qa_sync.py words.json lektor.wav --vo voNN.txt --film film.mp4` | karaoke times drifted from the real audio, text differing from the script, holes, overlaps (tested with a planted 0.6 s drift) |
| Frames | `python3 eng/qa/qa_frames.py film.mp4 --sheet sheet.png` | flat/black frames (FAIL), empty middle band, soft or very dark/bright frames (WARN), plus a contact sheet. Measurements, no taste |
| Kit regression | `python3 eng/qa/regress.py --kit <kit-cartoon> --fonts <dir>` | runs the scene gate on finished films and compares FAIL counts with `baseline.json`; use after any change to `person.js`/`look.js`/`props.js`. `--update` rewrites the baseline |
| Measure | `python3 eng/qa/measure.py pending` / `median --last 10` | films still waiting for 48 h numbers; median YT views vs the 10 films before. Filling the numbers stays manual (Buffer/Studio) |

`qa_frames.py --sheet s.png --vision` also sends the contact sheet to Gemini (key from env `GEMINI_API_KEY`, model `gemini-3.5-flash-lite`, fallbacks `gemini-3.5-flash`, `gemini-flash-latest`; `QA_VISION_MODEL` overrides) and prints its findings as WARN only, never FAIL. Checked on #25/#26 finals (silent) and on a flat clip (flags empty frames). It is a judgement, so read warnings on the sheet. Not covered: whether the film is *good* (humour, hook strength).

## One command: `qa_all.py` (21.12.2026)

`python3 eng/qa/qa_all.py --text NN-tekst.md --vo voNN.txt --pub NN-publikacja.md --words words.json --lektor lektor.wav --scene scene.js --kit <kit-cartoon> --film film.mp4 --thumb t.png [--draft] [--vision] --out report.json`

Each stage runs when its inputs are given (text, sync, scene, file, frames), so the same command serves before the draft (text + sync + scene) and after the render (file + frames). Exit 0 = PASS, 1 = FAIL. The JSON has `verdict`, `stages`, `blockers` (each with `stage`, `kind`, `text` incl. shot and seconds, `hint` = what to change) and `warnings`. A blocker is every FAIL plus: a face hidden behind something, a head cut by the frame (each 0.5 s or longer), target out of frame, empty middle of the picture, any remark by the vision model, and a vision review that could not run (missing review = hold). Checked: #26 and #25 finals PASS (0 blockers), a flat clip FAILs. Stage run needs `three` + fonts next to the kit (see `regress.py`) and `GEMINI_API_KEY` for `--vision`.
