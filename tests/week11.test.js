'use strict';
/* IPDV Week 11, ethics and evaluation (tools/build-ipdv-week11.js): the lesson is built in, every Build-it shows the
 * picture its code drew, the drawings are plain SVG, the numbers said out loud are the ones steps.py computed from
 * the air file, and the lecture supports AE2 without answering it: no green-jobs figure or source chart is on a slide. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const DIR = path.join(ROOT, 'assets/lesson/ipdv/week11');
const FILE = path.join(ROOT, 'js/lessons-ipdv-week11.js');
const FACTS = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/ipdv-week11/data/facts.json'), 'utf8'));

function lesson(key) {
  const context = { window: { SF: { LESSONS: [], LIBRARY_SEED_KEYS: {} } } };
  vm.runInNewContext(fs.readFileSync(FILE, 'utf8'), context);
  return { lesson: context.window.SF.LESSONS.find((l) => l.key === key), seeds: context.window.SF.LIBRARY_SEED_KEYS };
}
const words = (s) => JSON.stringify([s.title, s.subtitle, s.body, s.bullets, s.figureData && s.figureData.rows, s.figureSteps]);

test('Week 11 is built in, in the Northeastern folder, with a student copy', () => {
  const { lesson: l, seeds } = lesson('ipdv-ethics-w11');
  assert.ok(l, 'the lecture is built in');
  assert.equal(seeds['ipdv-ethics-w11'], 'nul');
  assert.equal(seeds['ipdv-ethics-w11-student'], 'nul');
  assert.ok(l.slides.length >= 40);
  assert.match(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'), /js\/lessons-ipdv-week11\.js/);
  assert.ok(fs.statSync(FILE).size < 1024 * 1024, `${Math.round(fs.statSync(FILE).size / 1024)} KB`);
});

test('every Build-it shows the picture its code drew, and its file is ready to run', () => {
  const { lesson: l } = lesson('ipdv-ethics-w11');
  const steps = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/ipdv-week11/code/steps.json'), 'utf8')).steps;
  const script = fs.readFileSync(path.join(DIR, 'week11_build_its.py'), 'utf8');
  for (const st of steps) {
    assert.ok(fs.existsSync(path.join(DIR, `code-${st.id}.png`)), `code-${st.id}.png`);
    const slide = l.slides.find((s) => s.figure === 'codechart' && s.figureData.build === st.id);
    assert.ok(slide && slide.figureSteps.length >= 3, `a slide types ${st.id} part by part`);
    // each part shows lines of the code and what those lines print; the last part prints the step's own chart
    slide.figureSteps.forEach((p, k) => {
      assert.ok(p.show.every((i) => typeof slide.figureData.code[i] === 'string'), `${st.id} part ${k + 1}: its lines`);
      assert.ok(p.out === null || slide.figureData.outputs[p.out], `${st.id} part ${k + 1}: its output`);
      assert.ok(/\t/.test(p.caption), `${st.id} part ${k + 1}: a lead and words`);
    });
    const end = slide.figureSteps[slide.figureSteps.length - 1];
    const lines = st.code.trim().split('\n'), seen = new Set(slide.figureSteps.flatMap((p) => p.show));
    lines.forEach((line, i) => assert.ok(!line.trim() || seen.has(i), `${st.id}: line ${i + 1} is typed in some part`));
    assert.equal(slide.figureData.code[end.show[end.show.length - 1]], lines[lines.length - 1], `${st.id}: the last part ends with the code's last line`);
    assert.match(String(slide.figureData.outputs[end.out].picture), /^data:image\/png;base64,/, `${st.id}: the chart is inlined`);
    for (const name of st.new) assert.ok(st.code.includes(name), `${st.id}: ${name} is in its code`);
    assert.ok(script.includes(st.code.trim().split('\n').pop()), `${st.id} is in week11_build_its.py`);
  }
  for (const s of l.slides) {
    if (s.type === 'statement') assert.ok(String(s.body || '').trim(), `${s.title}: words in body`);
    if (s.image) assert.ok(fs.existsSync(path.join(ROOT, s.image)), `${s.image} exists`);
  }
  for (const f of ['no2_london.csv', 'london-boroughs.geojson']) assert.ok(fs.existsSync(path.join(DIR, f)), f);
});

test('the drawings are plain SVG: no foreignObject, no bare &', () => {
  for (const f of fs.readdirSync(DIR).filter((n) => n.endsWith('.svg'))) {
    const svg = fs.readFileSync(path.join(DIR, f), 'utf8');
    assert.ok(!/<foreignObject/i.test(svg), `${f}: foreignObject`);
    assert.ok(!/&(?![a-z]+;|#\d+;)/i.test(svg), `${f}: a bare &`);
  }
});

test('the numbers the lecture says out loud are the ones computed from the air file', () => {
  const { lesson: l } = lesson('ipdv-ethics-w11');
  const all = l.slides.map(words).join(' ');
  for (const said of [`${FACTS.noMonitor2025.length} of ${FACTS.boroughs}`, `${-FACTS.my1Change}%`, `${-FACTS.bx1Change}%`,
    `${FACTS.monitorsPerYear['2010']}\u00a0→\u00a0${FACTS.monitorsPerYear['2025']}`, String(FACTS.meanSteady[1])]) assert.ok(all.includes(said), `the lecture says ${said}`);
  // the stories the slides tell must still be true of the data
  assert.ok(FACTS.my1['2010'] / FACTS.my1['2025'] >= 3, 'Marylebone Road fell by about two-thirds');
  assert.ok(Math.abs(FACTS.my1['2020'] - FACTS.my1['2023']) <= 3, 'and was flat from 2020 to 2023');
  assert.ok(FACTS.bx1Drop < FACTS.my1Drop, 'the suburb fell less in µg/m³');
});

test('support, not answers: no green-jobs figure, and no source chart from the AE2 readings, on any slide', () => {
  const { lesson: l } = lesson('ipdv-ethics-w11');
  for (const s of l.slides) {
    const w = words(s);
    assert.ok(!/\d[\d,.]*\s*(green jobs|jobs)\b/i.test(w), `${s.title}: a jobs figure`);
    assert.ok(!/(GLA|ONS|Nesta)/.test(w) || /AE2 data/.test(w), `${s.title}: names an AE2 source outside the take-away questions`);
    if (s.image) assert.ok(!/green|gla|ons-|nesta/i.test(path.basename(s.image)), `${s.image}: a source chart`);
  }
});

test('the lab is there: the tutorial, the challenge and its solutions, with no answers in the student copy', () => {
  for (const f of ['11_Notebook_IPDV_Ethics_Evaluation.ipynb', '11_Activity_IPDV_Chart_Audit.ipynb', '11_Activity_IPDV_Chart_Audit_Solutions.ipynb']) {
    const nb = JSON.parse(fs.readFileSync(path.join(ROOT, 'lessons', f), 'utf8'));
    assert.ok(nb.cells.length > 10, f);
  }
  const student = fs.readFileSync(path.join(ROOT, 'lessons/11_Activity_IPDV_Chart_Audit.ipynb'), 'utf8');
  const teacher = fs.readFileSync(path.join(ROOT, 'lessons/11_Activity_IPDV_Chart_Audit_Solutions.ipynb'), 'utf8');
  assert.ok(!/⟦|⟧/.test(student + teacher), 'no blank markers left');
  assert.ok(!/Teacher copy|Marking/.test(student), 'the student copy has no answers');
  assert.match(teacher, /Marking/);
  assert.ok(!/onrender/.test(student + teacher), 'the notebooks read their files from their own folder only');
});
