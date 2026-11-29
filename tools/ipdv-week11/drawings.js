'use strict';
/* Week 11's drawn pictures, as plain SVG at 1280x720 (no foreignObject: the Lesson studio cannot draw one).
 * Northeastern navy, red and warm white; any other colour is data. Every number comes from
 * data/facts.json, which code/steps.py computes from no2_london.csv: none is typed here.
 *
 *   routeSvg()        the course, Week 11 marked and Week 12 (AI) the final week
 *   mapSvg()          today: two questions, five stops
 *   hookSvg()         one road, two true charts (a panels figure)
 *   REVEAL            the lists revealed one row at a time (src/figures/reveal.js, built as studio layers)
 */
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '../..');
const DIR = 'assets/lesson/ipdv/week11';
const NU = {
  red: '#c8102e', navy: '#0c3354', deep: '#0a2a45', paper: '#fbfaf8', ink: '#14181f', dim: '#5a6572', rule: '#d9d4ca',
  serif: "'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif",
  sans: "'Avenir Next', Avenir, 'Segoe UI', Arial, sans-serif",
  mono: "'JetBrains Mono', 'SF Mono', Menlo, Consolas, monospace"
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pre = s => esc(s).replace(/ /g, '&#160;');
const open = (bg = NU.paper) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">\n<rect width="1280" height="720" fill="${bg}"/>`;
const heading = (eyebrow, title) => `<text x="64" y="58" font-family="${NU.sans}" font-size="15" font-weight="700" letter-spacing="2.6" fill="${NU.red}">${esc(eyebrow.toUpperCase())}</text>
<text x="64" y="100" font-family="${NU.serif}" font-size="36" fill="${NU.ink}">${esc(title)}</text>`;
const text = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || NU.sans}" font-size="${o.size || 16}" font-weight="${o.weight || 400}" text-anchor="${o.anchor || 'start'}" fill="${o.colour || NU.ink}"${o.spacing ? ` letter-spacing="${o.spacing}"` : ''}>${esc(t)}</text>`;
function wrap(t, size, width) {
  const words = String(t).split(/\s+/), lines = [];
  let line = '';
  for (const w of words) {
    const next = line ? line + ' ' + w : w;
    if (line && next.length * size * 0.52 > width) { lines.push(line); line = w; } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}
const FACTS = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/facts.json'), 'utf8'));
const F = FACTS;
const n = v => Number(v).toLocaleString('en-GB');

/* ------------------------------------------------------------ the route */
const WEEKS = [
  ['1', 'Why visualise?'], ['2', 'Building charts'], ['3', 'Encoding'], ['4', 'Colour'], ['5', 'Interaction'],
  ['6', 'Reading week'], ['7', 'Maps'], ['8', 'Networks and trees'], ['9', 'Telling the story'], ['10', 'Machine learning'],
  ['11', 'Ethics and evaluation'], ['12', 'Web apps and AI']
];
function routeSvg() {
  const out = [open(), heading('The route', 'Eleven weeks in, one to go: from building a chart to trusting it')];
  const x = i => 92 + i * 100, y = 330, HERE = 10;
  out.push(`<line x1="${x(0)}" y1="${y}" x2="${x(WEEKS.length - 1)}" y2="${y}" stroke="${NU.rule}" stroke-width="6"/>`);
  out.push(`<line x1="${x(0)}" y1="${y}" x2="${x(HERE)}" y2="${y}" stroke="${NU.navy}" stroke-width="6"/>`);
  WEEKS.forEach(([k, t], i) => {
    const here = i === HERE, done = i < HERE, gap = k === '6';
    out.push(`<circle cx="${x(i)}" cy="${y}" r="${here ? 30 : 22}" fill="${here ? NU.red : done ? NU.navy : NU.paper}" stroke="${here ? NU.red : NU.navy}" stroke-width="4" ${gap ? 'stroke-dasharray="5 5"' : ''}/>`);
    out.push(`<text x="${x(i)}" y="${y + 8}" text-anchor="middle" font-family="${NU.sans}" font-size="${here ? 22 : k.length > 1 ? 17 : 20}" font-weight="700" fill="${here || done ? '#fff' : NU.navy}">${k}</text>`);
    wrap(t, 17, 98).forEach((l, j) => out.push(text(x(i), y + 62 + j * 22, l, { size: 17, anchor: 'middle', weight: here ? 700 : 500, colour: here ? NU.red : NU.ink })));
  });
  out.push(text(x(HERE), y - 52, 'YOU ARE HERE', { size: 16, weight: 700, anchor: 'middle', colour: NU.red, spacing: 1.5 }));
  out.push(text(x(WEEKS.length - 1), y + 124, 'FINAL WEEK', { size: 15, weight: 700, anchor: 'middle', colour: NU.navy, spacing: 1.5 }));
  out.push(text(64, 556, 'Weeks 1–10: make a chart right, tell a story with it, check a model with it. Today: is it fair, and does it work?', { size: 21, colour: NU.dim }));
  out.push(text(64, 590, 'Next week, the last: web apps and AI. AE2 is due by 13:00 on Friday 4 December.', { size: 21, colour: NU.dim }));
  out.push('</svg>');
  return out.join('\n');
}

/* ------------------------------------------------------------ today: two questions, five stops */
const STOPS = [
  ['1', 'True numbers, false picture', 'Can true numbers mislead?', 'framing · dual axis · the headline'],
  ['2', 'How sure are we?', 'What does it owe the reader about doubt?', 'error bars · counts · “estimate”'],
  ['3', 'Who is left out?', 'Who could it hurt, or miss?', 'gaps · small numbers · alt text'],
  ['4', 'Where can it go wrong?', 'At which level did it fail?', 'nested model · threats · checks'],
  ['5', 'Watch someone read it', 'Does it work for a reader?', 'glance test · think-aloud · review']
];
function mapSvg() {
  const out = [open(), heading('Today', 'Two questions, five stops')];
  const w = 212, gap = 23, top = 196;
  out.push(text(64 + w + gap / 2 + w / 2 + 117, 160, 'IS IT FAIR? · ETHICS', { size: 20, weight: 700, colour: NU.red, anchor: 'middle', spacing: 2 }));
  out.push(text(64 + 3 * (w + gap) + w + gap / 2, 160, 'DOES IT WORK? · EVALUATION', { size: 20, weight: 700, colour: NU.navy, anchor: 'middle', spacing: 2 }));
  out.push(`<line x1="64" y1="174" x2="${64 + 3 * w + 2 * gap}" y2="174" stroke="${NU.red}" stroke-width="3"/>`);
  out.push(`<line x1="${64 + 3 * (w + gap)}" y1="174" x2="${64 + 5 * w + 4 * gap}" y2="174" stroke="${NU.navy}" stroke-width="3"/>`);
  STOPS.forEach(([k, name, q, charts], i) => {
    const x = 64 + i * (w + gap), c = i < 3 ? NU.red : NU.navy;
    out.push(`<rect x="${x}" y="${top}" width="${w}" height="400" rx="10" fill="#fff" stroke="${NU.rule}"/>`);
    out.push(`<circle cx="${x + 44}" cy="${top + 52}" r="26" fill="${c}"/>`);
    out.push(text(x + 44, top + 61, k, { size: 24, weight: 700, anchor: 'middle', colour: '#fff' }));
    wrap(name, 25, w - 36).forEach((l, j) => out.push(text(x + 20, top + 122 + j * 30, l, { font: NU.serif, size: 25, colour: NU.navy })));
    wrap(q, 18, w - 36).forEach((l, j) => out.push(text(x + 20, top + 200 + j * 24, l, { size: 18 })));
    out.push(`<line x1="${x + 20}" y1="${top + 290}" x2="${x + w - 20}" y2="${top + 290}" stroke="${NU.rule}"/>`);
    wrap(charts, 17, w - 36).forEach((l, j) => out.push(text(x + 20, top + 318 + j * 23, l, { size: 17, weight: 600, colour: c })));
  });
  out.push(text(64, 656, 'Every example is on London’s air, the Week 9 file. Each stop ends with questions for your own AE2 data: the answers are yours.', { size: 19, colour: NU.dim }));
  out.push('</svg>');
  return out.join('\n');
}

/* ------------------------------------------------------------ panels: one idea per picture */
function png(file) {
  const b = fs.readFileSync(path.join(root, DIR, file));
  return { uri: `data:image/png;base64,${b.toString('base64')}`, w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}
function picture(file, w, h) {
  const p = png(file), k = Math.min(w / p.w, h / p.h);
  return `<image href="${p.uri}" x="${((w - p.w * k) / 2).toFixed(1)}" y="${((h - p.h * k) / 2).toFixed(1)}" width="${(p.w * k).toFixed(1)}" height="${(p.h * k).toFixed(1)}"/>`;
}
function panelsSvg(eyebrow, title, items, o = {}) {
  const out = [open(), heading(eyebrow, title)];
  if (o.sub) out.push(text(64, 134, o.sub, { size: 20, colour: NU.dim }));
  const k = items.length, gap = 20, w = (1152 - gap * (k - 1)) / k, top = o.sub ? 160 : 140;
  const lines = Math.max(...items.map(it => wrap(it.text, 18, w - 40).length));
  const dh = 660 - top - 18 - 64 - 34 - lines * 25 - 4;
  items.forEach((it, i) => {
    const x = 64 + i * (w + gap);
    out.push(`<rect x="${x}" y="${top}" width="${w}" height="${660 - top}" rx="10" fill="#fff" stroke="${NU.rule}"/>`);
    out.push(`<g transform="translate(${x + 20} ${top + 18})">${it.draw(w - 40, dh)}</g>`);
    const ty = top + dh + 64;
    out.push(text(x + 20, ty, it.title, { font: NU.serif, size: Math.min(28, (w - 40) / (it.title.length * 0.47)), colour: it.colour || NU.navy }));
    wrap(it.text, 18, w - 40).forEach((l, j) => out.push(text(x + 20, ty + 34 + j * 25, l, { size: 18 })));
  });
  out.push('</svg>');
  return out.join('\n');
}
function panelBoxes(k, o = {}) {
  const gap = 20, w = (1152 - gap * (k - 1)) / k, top = o.sub ? 160 : 140;
  return Array.from({ length: k }, (_, i) => { const x = 64 + i * (w + gap), lead = i ? gap - 2 : 6; return [x - lead, top - 6, w + lead + 4, 660 - top + 12]; });
}
function hookSvg() {
  const m = F.my1;
  return panelsSvg('Hook', 'Two charts, one road: which is honest?', [
    { title: 'A: “Down by two-thirds”', text: `Marylebone Road, 2010 to 2025: ${m['2010']} to ${m['2025']} µg/m³.`, draw: (w, h) => picture('hook-a.png', w, h) },
    { title: 'B: “No better in four years”', text: `Marylebone Road, 2020 to 2023: ${m['2020']} to ${m['2023']} µg/m³.`, draw: (w, h) => picture('hook-b.png', w, h) }
  ], { sub: 'The same monitor, the same file, the same scale. Every point on both is a real yearly average.' });
}

/* The Build-its are not drawn here: they are typed live by the codechart figure (lesson.js, build()). */
const STEPS = JSON.parse(fs.readFileSync(path.join(__dirname, 'code/steps.json'), 'utf8')).steps;

/* ------------------------------------------------------------ the revealed lists */
const st = (w = 3.2) => `fill="none" stroke="${NU.navy}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const ICON = {
  check: `<circle r="17" ${st()}/><path d="M-8 0 l6 6 l10 -12" ${st(3.4)}/>`,
  question: `<circle r="17" ${st()}/><path d="M-5 -6 a6 6 0 1 1 7 6 v4" ${st(3)}/><circle cy="10" r="2.4" fill="${NU.navy}"/>`,
  people: `<circle cx="-7" cy="-7" r="6" ${st(2.6)}/><path d="M-18 14 a11 10 0 0 1 22 0" ${st(2.6)}/><circle cx="10" cy="-4" r="5" ${st(2.4)}/><path d="M4 14 a8 8 0 0 1 14 0" ${st(2.4)}/>`,
  range: `<path d="M-16 0 h32" ${st(2.8)}/><path d="M-16 -8 v16 M16 -8 v16" ${st(2.8)}/><circle r="4.5" fill="${NU.red}"/>`,
  data: `<ellipse cx="0" cy="-10" rx="15" ry="6" ${st(2.6)}/><path d="M-15 -10 v20 a15 6 0 0 0 30 0 v-20" ${st(2.6)}/>`,
  window: `<rect x="-18" y="-14" width="36" height="28" rx="3" ${st(2.6)}/><path d="M-12 8 l8 -8 l6 4 l10 -10" stroke="${NU.red}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  pin: `<path d="M0 16 C-12 2 -12 -4 -12 -6 a12 12 0 0 1 24 0 c0 2 0 8 -12 22 Z" ${st(2.6)}/><circle cy="-6" r="4" fill="${NU.red}"/>`,
  axes: `<path d="M-16 -16 v32 h32 M16 -16 v32" ${st(2.6)}/>`,
  quote: `<text y="16" text-anchor="middle" font-family="${NU.serif}" font-size="44" fill="${NU.navy}">“</text>`,
  count: `<text y="9" text-anchor="middle" font-family="${NU.sans}" font-size="22" font-weight="700" fill="${NU.navy}">n</text>`,
  fade: `<circle cx="-8" r="8" fill="${NU.navy}"/><circle cx="10" r="8" fill="${NU.navy}" opacity="0.3"/>`,
  words: `<path d="M-16 -10 h32 M-16 -2 h26 M-16 6 h30 M-16 14 h18" ${st(2.6)}/>`,
  eye: `<path d="M-19 0 C-10 -12 10 -12 19 0 C10 12 -10 12 -19 0 Z" ${st(2.6)}/><circle r="5" fill="${NU.red}"/>`,
  letter: t => `<text y="10" text-anchor="middle" font-family="${NU.serif}" font-size="30" fill="${NU.navy}">${t}</text>`,
  number: t => `<text y="9" text-anchor="middle" font-family="${NU.sans}" font-size="26" font-weight="700" fill="#fff">${t}</text>`
};
const num = t => ({ icon: ICON.number(t), ring: NU.navy });
const tag = (t, fill = NU.navy) => ({ text: t, fill });
const m = F.my1, b = F.bx1, per = F.monitorsPerYear;
const REVEAL = {
  recall: { mode: 'answers', sub: 'No notes. Answer from memory, then we check.', textX: 640, size: 22, max: 170,
    rows: [{ icon: ICON.question, name: 'What goes beside a model’s accuracy?', text: 'Week 10: the baseline, what a rule that learns nothing scores. And recall for each group.' }] },
  choices: { mode: 'build', max: 100, size: 18, textX: 600, sub: 'Framing: the choices around true numbers. Cherry-picking: keeping only the part that suits you.',
    rows: [
      { icon: ICON.window, name: 'Pick the years', text: `2010 to 2025: down two-thirds. 2020 to 2023: ${m['2020']} to ${m['2023']}, flat.` },
      { icon: ICON.pin, name: 'Pick the place', text: `Marylebone Road fell ${-F.my1Change}%; Slade Green in Bexley ${-F.bx1Change}%.` },
      { icon: ICON.data, name: 'Pick the unit', text: `In µg/m³, the road fell ${F.my1Drop}; the suburb ${F.bx1Drop}. A percentage hides the size.` },
      { icon: ICON.axes, name: 'Pick the axes', text: 'Two y-axes can make any two lines look alike, or cross.' },
      { icon: ICON.quote, name: 'Pick the headline', text: 'A title can claim a cause, “the Ultra Low Emission Zone cut it”, that the line can’t show.' }] },
  doubt: { mode: 'build', max: 100, size: 19, textX: 560, sub: 'What a chart owes the reader about how sure it is.',
    rows: [
      { icon: ICON.range, name: 'A range, not just a point', text: 'An error bar or a band round the line.' },
      { icon: ICON.count, name: 'How many stand behind it', text: 'The count on the chart: monitors, people, responses.' },
      { icon: ICON.fade, name: 'Mark the weak ones', text: 'Fade or colour the values that rest on too few.' },
      { icon: ICON.words, name: 'Say it in words', text: '“An estimate”, “about”, and the rule used, in the subtitle.' }] },
  levels: { mode: 'answers', sub: 'Four made-up cases and one from today. Which level failed? Fingers up, then we check.', size: 17, max: 84, nameX: 150, tagX: 740, textX: 990,
    rows: [
      { icon: ICON.letter('A'), name: 'A team builds an air dashboard for councillors, but never asks them what they decide', tag: tag('DOMAIN', NU.red), text: 'The wrong problem.' },
      { icon: ICON.letter('B'), name: 'Parents want the worst hour of the school run; the chart shows yearly averages', tag: tag('ABSTRACTION'), text: 'The right people, the wrong data.' },
      { icon: ICON.letter('C'), name: 'Group numbers 0, 1, 2 drawn on a light-to-dark scale, as if 2 is “more”', tag: tag('IDIOM'), text: 'The wrong picture (Week 10).' },
      { icon: ICON.letter('D'), name: 'A map of every hourly reading takes a minute to open', tag: tag('ALGORITHM'), text: 'The wrong build.' },
      { icon: ICON.letter('E'), name: 'Chart B of the hook: 2020 to 2023, for “has the road got cleaner?”', tag: tag('ABSTRACTION'), text: 'The wrong slice of data.' }] },
  checklist: { mode: 'build', rail: true, max: 96, size: 19, textX: 520, sub: 'Before you publish a chart: five questions, both halves of today.',
    rows: [
      { ...num(1), name: 'Fair to the data?', text: 'Would other years, places, units or axes tell another story? Say why, and name your source.' },
      { ...num(2), name: 'Honest about doubt?', text: 'A range, the count, the weak values marked, “estimate” in words.' },
      { ...num(3), name: 'Fair to the people?', text: 'Who is missing, who chose the groups, could a small number point at someone?' },
      { ...num(4), name: 'Open to every reader?', text: 'Alt text, colour-blind-safe, not colour alone, plain words.' },
      { ...num(5), name: 'Tested with a reader?', text: 'A glance test and a think-aloud, then one change because of what you saw.' }] },
  quiz: { mode: 'answers', sub: 'What would you change? Call it out, then we check.', size: 18, max: 84, tagX: 700, textX: 930,
    rows: [
      { icon: ICON.letter('1'), name: 'The chart starts in the one year that flatters it', tag: tag('THE WINDOW'), text: 'show the full run, or say why' },
      { icon: ICON.letter('2'), name: 'Two lines on two y-axes cross', tag: tag('ONE AXIS'), text: 'or start both at 100' },
      { icon: ICON.letter('3'), name: 'The average rests on five monitors', tag: tag('COUNT IT'), text: 'and a range round it' },
      { icon: ICON.letter('4'), name: 'Boroughs with no data are left blank', tag: tag('NAME THE GAP'), text: 'grey, labelled “no monitor”' },
      { icon: ICON.letter('5'), name: 'Nobody has read it but you', tag: tag('TEST IT'), text: 'three seconds, then think aloud' }] }
};

module.exports = { routeSvg, mapSvg, hookSvg, panelBoxes, REVEAL, STEPS, FACTS, n, NU, open, heading, text, wrap };
