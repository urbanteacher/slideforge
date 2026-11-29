'use strict';
/* Week 11 · Is it fair, and does it work? Ethics and evaluation: every slide, in teaching order.
 * The plan is docs/ipdv-week11-plan.md. Two questions, five stops: three on ethics (true numbers that mislead,
 * doubt, who is left out), two on evaluation (where a chart fails, watching someone read it).
 *
 * Support, not answers (plan section 3.0): every worked example is on London's air (Week 9's file), never on
 * the AE2 green-jobs data. Green jobs appear only as questions students take away, and no GLA, ONS or Nesta
 * chart is shown or critiqued. Every number comes from data/facts.json, which code/steps.py computes. */
const D = require('./drawings.js');
const F = D.FACTS, n = D.n;

const DIR = 'assets/lesson/ipdv/week11';
const asset = name => `${DIR}/${name}`;
const drawn = (title, file, notes, extra) => Object.assign({ type: 'image', title, image: asset(file), imageFit: 'contain', design: { capStyle: 'none' }, notes }, extra || {});
const section = (title, part, notes) => ({ type: 'section', title, subtitle: part, notes });
const statement = (title, notes) => ({ type: 'statement', title, body: title, notes });
const reveal = (title, eyebrow, key, captions, notes) => {
  const data = D.REVEAL[key], start = data.mode === 'answers' ? -1 : 0;
  return { type: 'figure', figure: 'reveal', title, figureGround: 'paper', figureEyebrow: eyebrow, notes,
    figureAlt: `${title}: ${data.rows.map(r => [r.name || r.say, r.tag && r.tag.text, r.text].filter(Boolean).join(', ')).join('; ')}`, figureData: { ...data, dim: false },
    figureSteps: captions.map((caption, i) => ({ caption, upto: start + i })) };
};
const pfig = (title, svg, boxes, captions, notes) => ({
  type: 'figure', figure: 'panels', title, figureGround: 'paper', figureWhy: false, notes,
  figureAlt: `${title}: ${captions.join(' ')}`,
  figureData: { svg: svg.replace(/^<svg[^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">'), boxes, ground: '#fbfaf8', dim: false },
  figureSteps: captions.map((caption, i) => ({ caption, upto: i }))
});
/* No two neighbouring slides share a shape: each list takes the layout its words argue for (a process is a
   journey, a contrast a compare, a few numbers panels, a claim a source check). The two that recur, the recap
   and the AE2 questions, keep one shape each all lecture, so the room knows them on sight. */
/* The recap that closes each stop, asked before it is shown: the title is the question, three cards the answers, one per click. */
const remember = (title, lines, notes) => ({ type: 'cards', title, bullets: lines, progressive: true, notes });
const stopQ = k => `Stop ${k}: what are the three to keep?`;
const stop1Q = stopQ(1), stop2Q = stopQ(2), stop3Q = stopQ(3), stop4Q = stopQ(4), stop5Q = stopQ(5);
/* The questions for the student's own AE2 data are gathered in "Carry it over" at the close (plan section 3.0: no answers). */

const m = F.my1, per = F.monitorsPerYear, kc = F.kerbCount;
const list = xs => xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}` : xs.join('');

/* Each Build-it is typed live (Week 5's code ↔ chart figure, in its notebook-cell mode): each click types the next
   part of the code on the left, and the right shows what the cell prints once it has run: a table, the chart so
   far, or nothing. The caption band under both says what that part does and why; the last click keeps the chart
   and says what it shows and why it matters. Every output is the real output of the lines on screen
   (code/steps.py runs them: steps.json `demo`). The words are the steps' captions, editable in the Figure tab.
   parts: one caption per part, in steps.py's DEMO order; a part may be { say, lit, note }. */
const STEPS = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'code/steps.json'), 'utf8')).steps;
const demo = id => STEPS.find(s => s.id === id).demo;
const years = Object.entries(per).sort((a, b) => a[1] - b[1]);
const firstNaN = (() => { const t = demo('coverage').outputs[0].table; return t.rows.find(r => r[t.columns.indexOf('shown')] === 'NaN')[0]; })();
const BUILDS = {
  setup: { title: 'Set up: the file, and a count', parts: [
    { say: 'Load the tools\tAltair draws the charts; pandas holds the table. Every Build-it today starts from this cell.', note: 'Nothing printed: importing only gets the tools ready.' },
    'Read the file, and look at it\tOne row per monitor per year: code, site, borough, kind, year and NO₂. my1 keeps Marylebone Road, the road Week 9 followed.',
    'Count before you average\tcount() counts the rows in each year, so each bar is a number of monitors, not a reading of the air.'],
    result: `What it shows, and why it matters\t${per['2010']} monitors in 2010, ${years[years.length - 1][1]} at most (${years[years.length - 1][0]}), ${per['2025']} in 2025: never the same set twice. So a “London average” can move when monitors open or close, even if the air doesn’t. Count first, in any data.` },
  framing: { title: 'One road, two framings', parts: [
    { say: 'A chart as a function\tframed() draws one road’s line. Only the years and the title change; the scale stays 0 to 100, so the scale can’t be the trick.', lit: [2], note: 'Nothing drawn yet: a function draws only when it is called.' },
    'Call it once\t2010 to 2025, titled “Down by two-thirds”. True, and it is the whole run.',
    'Call it again\t2020 to 2023, titled “No better in four years”. Also true. The same function: only the window and the sentence changed.'],
    result: `Two true stories\t2010 to 2025: down ${-F.my1Change}%. 2020 to 2023: ${m['2020']} to ${m['2023']}, flat. A reader can’t see the years you left out: show the full run, or name your window and say why.` },
  dual: { title: 'Two axes, or one', parts: [
    'The road\tbase names each line in a key, by colour and by dash, so no reader needs colour alone. road keeps Marylebone Road. Run alone, its axis fits the road.',
    'The suburb\tSlade Green in Bexley, the same way: a dashed line. Run alone, its axis fits its own, much smaller values.',
    'The trick\tresolve_scale(y=\'independent\') puts the two together, each on its own axis stretched to the full height. Now the suburb looks as dirty as the road, and the lines cross.',
    'The fix, side by side\tLeave resolve_scale out and both share one axis. Both charts say NO₂ (µg/m³): only the numbers on the right-hand axis give the trick away.'],
    result: `Why two axes mislead\tReaders compare heights, not the numbers on an axis. On one axis the road starts at ${m['2010']}, the suburb at ${F.bx1['2010']}. Use one axis, or start both lines at 100 and show the change from there, and say so.` },
  doubt: { title: 'Show how sure you are', parts: [
    `Count them first\tKerbside monitors stand right by the traffic, and there are only ${F.kinds.Kerbside.perYear[0]} to ${F.kinds.Kerbside.perYear[1]} a year. few is true when a year rests on fewer than 7: ${list(F.kerbFew.map(String))}.`,
    'Count each year, then draw the doubt\tFirst, n: the count of monitors in each year, added to every row. Then a bar for each year: the 95% range, where the average would most likely land with other, similar monitors.',
    'Add the average\tThe navy line is the average of that year’s monitors. With the bars behind it, it no longer looks exact.',
    'Add the count\tAlong the top, the count for each year: red when under 7. The reader can see how much each point rests on.',
    'Say it in words\tThe title and subtitle say what each mark means, and where the data comes from.'],
    result: `Why it matters\tA line alone looks exact. The bars show how much the monitors agreed; the red counts show how few there were. ${list(F.kerbFew.map(String))} have short bars but rest on 5 or 6 monitors: one closing could move them. Don’t trust a wiggle smaller than the bars.` },
  coverage: { title: 'Say where there is no data', codeSize: 13, codeLh: 18.5, codeY: 140, parts: [
    `Count per borough\tFor 2025, each borough’s average and its number of monitors. shown keeps an average only where there are 2 or more: one street isn’t a borough, so ${firstNaN} gets NaN (no number).`,
    'Every borough’s shape\tThe counts are now joined to the map by borough name (transform_lookup). With no colour yet, every borough looks the same, as if we knew them all.',
    'The gaps get two greys, and a key\tDark grey for one monitor, light grey for none. Every other borough is light grey for now: the next layer covers the ones with an average. Grey, not a colour: no reader takes it for clean air or for danger.',
    'The averages on top\tOnly boroughs with 2 or more monitors, in one blue that only darkens. It starts at mid blue, so the palest blue can’t pass for grey.',
    'Write the alt text, and say it\tsays is what a screen reader (software that reads the screen aloud) reads out, attached with description=. The subtitle names the gaps and the source.'],
    result: `Why name the gaps\t${F.noMonitor2025.length} light grey, ${F.oneMonitor2025.length} dark grey, ${F.boroughs - F.noMonitor2025.length - F.oneMonitor2025.length} with an average. A blank, or a pale colour, reads as “clean air”; a red one as “danger”. Grey says “we don’t know”. The alt text says what the map is, not what it means: in the lab, fix that.` }
};
const lower = t => t.charAt(0).toLowerCase() + t.slice(1);
/* A PNG's size, from its header, so the slide can fit the picture before it has loaded. */
/* Inlined, with its size from the PNG header: the studio draws a figure as an image, which loads no file. */
const inline = file => { const b = require('fs').readFileSync(require('path').join(__dirname, '../..', file)); return { picture: `data:image/png;base64,${b.toString('base64')}`, w: b.readUInt32BE(16), h: b.readUInt32BE(20) }; };
const build = (id, notes) => {
  const B = BUILDS[id], dm = demo(id);
  if (B.parts.length !== dm.parts.length) throw new Error(`${id}: ${B.parts.length} captions for ${dm.parts.length} parts`);
  const parts = B.parts.map(p => (typeof p === 'string' ? { say: p } : p));
  const outputs = dm.outputs.map(o => (!o ? null : o.picture ? inline(asset(o.picture)) : o));
  const steps = parts.map((p, i) => ({ caption: p.say, show: dm.parts[i].show, out: outputs[i] ? i : null,
    ...(p.lit ? { lit: p.lit } : {}), ...(p.note ? { outNote: p.note } : {}) }));
  const last = steps[steps.length - 1];
  steps.push({ caption: B.result, show: last.show, out: last.out, lit: [] });
  /* The page is 640 wide: the longest line sets the type size (a mono letter is about 0.6 of its size wide). */
  const longest = Math.max(...steps.flatMap(s => s.show.map(i => dm.lines[i].length)));
  /* and the tallest part must end above the caption band (y 548), a blank line counting half */
  const rows = Math.max(...steps.map(s => s.show.reduce((t, i) => t + (dm.lines[i].trim() ? 1 : 0.5), 0)));
  const size = B.codeSize || Math.min(15, Math.floor((640 - 56 - 18) / (longest * 0.6) * 2) / 2, Math.floor((536 - 146) / rows / 1.48 * 2) / 2);
  return { type: 'figure', figure: 'codechart', title: B.title, figureGround: 'split', figureEyebrow: 'Build it · Altair', figureWhy: false, notes,
    figureAlt: `Build it, ${lower(B.title)}. ${B.result.replace('\t', ': ')} The Altair is typed part by part on the left, with what it prints on the right: ${parts.map(s => s.say.replace('\t', ': ')).join(' ')}`,
    figureData: { chart: 'output', code: dm.lines, outputs, build: id, codeSize: size, codeLh: B.codeLh || Math.round(size * 1.48 * 2) / 2, codeY: B.codeY || 146 },
    figureSteps: steps };
};

function lesson() {
  return [
  /* ======================================================== Opening */
  { type: 'title', title: 'Is it fair?\nDoes it work?',
    subtitle: 'LDSCI6253 Advanced Information Presentation & Visualisation · Week 11 · Ethics and evaluation',
    notes: 'Up as they arrive. Two questions carry today: is the chart fair (ethics), and does it work for its reader (evaluation)? Built from Dimitris Mylonas\'s LDSCI5209 lecture (Week 12: Evaluation and Storytelling, its evaluation half), the 2025 Week 11 deck (its trust checklist and glance test), and the AE2 brief, whose sections 4 and 5 ask for exactly this.' },

  { type: 'keyfact', title: 'Before we start', body: 'AE2: 4 December',
    subtitle: 'Now due by 13:00 on Friday 4 December: a week’s extension. AI is not allowed.',
    bullets: [
      'Reading: Munzner, Visualization Analysis and Design, chapter 4: four levels for validation',
      'Today’s examples: London’s air, the Week 9 file. Your AE2 analysis of green jobs stays yours',
      'Data and code: no2_london.csv, london-boroughs.geojson and week11_build_its.py'
    ],
    notes: '1 min. Say the line about examples plainly: everything today is shown on air pollution, so it supports AE2 without doing it. The brief asks for ethics (section 5), trust and uncertainty (section 4) and a peer review of one another\'s charts (section 4). The new hand-in date is from the extension announced this week.' },

  reveal('One question on last week', 'Remember first', 'recall', ['Talk to the person next to you: 30 seconds.', 'The baseline, and recall per group.'],
    '1 min. Recall before new learning. Link to today: last week a number (98% accurate) was true and still misled. Today that idea grows: true numbers, false pictures.'),

  drawn('Eleven weeks in, one to go', 'route.svg',
    '1 min. The route, Week 11 marked. Next week is the final week: web apps and AI. AE2 is due by 13:00 on Friday 4 December, and asks for today by name: ethics and evaluation. Next: the hook.',
    { imageAlt: 'The course route, Weeks 1 to 12, with Week 11 marked: from making a chart right, to telling a story with it, to checking it. Today asks whether a chart is fair and whether it works. Week 12, the final week, is web apps and AI. AE2 is due by 13:00 on Friday 4 December.' }),

  Object.assign(pfig('Two charts, one road: which is honest?', D.hookSvg(), D.panelBoxes(2, { sub: true }), ['A: 2010 to 2025.', 'B: 2020 to 2023. Which is honest? Hands up.'],
    `3 min. Show A, then B. ASK: "Which one is honest?" Take hands for A, B, both, neither. Then: both are honest about their numbers, every point is a real yearly average from the same monitor (${Object.entries(m).map(([y, v]) => `${y} ${v}`).join(', ')}). What differs is one filter: the years. B is true and still misleads, unless the question really is "what changed after 2020?".`),
    { figureAlt: `Two charts of Marylebone Road’s yearly NO₂, on the same 0 to 100 scale. A, 2010 to 2025, titled “Down by two-thirds”: the line falls from ${m['2010']} to ${m['2025']}. B, 2020 to 2023, titled “No better in four years”: the line stays flat, ${m['2020']} to ${m['2023']}. Which is honest?` }),

  statement('Every number on both charts is true. The choices around the numbers push the reader one way.', '30 s. The verdict on the hook: both are honest about their numbers, and B still misleads. Ethics in a chart is mostly in the choices, not the arithmetic. Next: what "ethical" means today.'),

  /* What ethics means here, on screen, before Part 1: the working definition the close (and the five questions) come back to. */
  { type: 'cards', title: 'What makes a chart ethical?', progressive: true,
    bullets: [
      'Fair to the data\tAll of what the numbers say, not just the part that suits. If not: whoever decides from it is misled.',
      'Fair to the people\tCounts who is there, names who is missing, protects the few. If not: those left out drop out of the decision.',
      'Fair to the reader\tEvery reader can read it, and see how sure it is. If not: readers who can’t are shut out.'
    ],
    notes: '1.5 min. One card per click. Today\'s working definition, not a quote: ethics in a chart is the set of choices that make it fair to the data it shows, the people counted in it, and the readers who act on it. Stops 1 and 2 are fair to the data, stop 3 fair to the people and the reader; stops 4 and 5 ask the other question, does it work? ASK: "Who could be hurt by chart B?" (Anyone who decides from it that nothing changed, or that nothing more is needed.) The close of the lecture comes back to these three.' },

  drawn('Two questions, five stops', 'map.svg',
    '1 min. Today\'s map, and today\'s outcomes: by the end, each stop\'s question is one a student can answer. Stops 1 to 3 ask "is it fair?" (ethics), stops 4 and 5 "does it work?" (evaluation). The bridge between them: you only find out whether a chart misleads by watching someone read it.',
    { imageAlt: 'Today’s map: two questions, five stops. Is it fair (ethics): 1, true numbers, false picture; 2, how sure are we; 3, who is left out. Does it work (evaluation): 4, where can it go wrong; 5, watch someone read it.' }),

  { type: 'stats', title: 'Today’s data: London’s air, again', design: { statStyle: 'panels' }, progressive: true,
    subtitle: 'London Air Quality Network, the Week 9 file: every problem today needs, and not your AE2 topic',
    bullets: [
      `Rows\t${n(F.rows)}\tone per monitor per year, ${F.years[0]} to ${F.years[1]}`,
      `Monitors\t${F.monitors}\tfive kinds, kerbside to industrial`,
      'Legal limit, NO₂\t40\tµg/m³: micrograms per cubic metre, yearly',
      `A monitor counts\t75%\tof the year’s hours read, at least`
    ],
    factCheck: { note: 'The 40 µg/m³ annual mean limit for NO₂: check it against the Air Quality Standards Regulations 2010 before naming the source.' },
    notes: `1.5 min. One panel per click. Stress the 75% rule: it comes back at stop 3. Students met this file in Week 9 (Marylebone Road, the martini glass). Source: ${F.source}. The 40 µg/m³ is the UK annual mean limit value for NO₂ that Week 9 drew as a dashed line. Each borough is written the way the borough map writes it (steps.py lists the few renamed: the Crown Estate monitors are in Westminster, Heathrow in Hillingdon, the National Physical Laboratory in Richmond upon Thames).` },

  /* ======================================================== ① True numbers, false picture */
  section('Can true numbers mislead?', 'Part 1 · Is it fair? · Stop 1 of 5 · True numbers, false picture', '20 s. Point back to the map: stop 1.'),

  { type: 'compare', title: 'Week 2 caught the loud tricks. Today: the quiet ones', subtitle: 'Loud · Week 2\tQuiet · today',
    bullets: [
      'The trick\tthe lie factor, a cut-off axis, 3D and area\tthe years, the place, the unit, the axes, the headline',
      'The numbers\tdistorted: the picture grows more than the number\tevery one is right',
      'You see it\tat a glance, once you know the trick\tonly if you ask what was left out',
      'The result\ta false picture\ttrue numbers, a misleading story'
    ],
    notes: '1 min. Recall only: Tufte\'s six principles and the lie factor were Week 2. Ask for one example from that week before pointing to the right-hand column.' },

  build('setup', '1.5 min. Before the last click, ASK: "More monitors in 2025 than in 2010, or fewer? Hands up for more." The setup every later Build-it starts from. The bar chart is the first warning: London had fewer monitors in 2025 than in 2010, so a "London average" rests on different monitors each year.'),

  reveal('Five choices that change the story', 'Name it', 'choices', ['Pick the years.', 'Pick the place.', 'Pick the unit.', 'Pick the axes.', 'Pick the headline.'],
    `3 min. One per click, each from the same file. Years: the hook. Place: Marylebone Road fell ${m['2010']} to ${m['2025']}; Slade Green (Bexley, suburban) fell ${F.bx1['2010']} to ${F.bx1['2025']}. Unit: at "Pick the unit", ASK first: "The road fell ${-F.my1Change}%, the suburb ${-F.bx1Change}%. In µg/m³, how many times bigger was the road's fall? Shout a number." (${F.my1Drop} against ${F.bx1Drop}: over four times.) Axes: the Build-it after next. Headline: the central ULEZ (Ultra Low Emission Zone, a daily charge on older, dirtier vehicles) began in April 2019 and the first lockdown in March 2020, so the 2019 to 2020 fall can't be given to one cause from this line.`),

  build('framing', '2 min. One function, two calls: the only differences are the years and the title. That is the point: framing lives in a filter and a sentence, so it is easy to do without noticing. Ask: when would the 2020 to 2023 chart be the honest one? (When the question is about the years after 2020, and the chart says so.) Its subtitle names the source: the first of the five questions before you publish.'),
  build('dual', `2 min. A dual axis is the quiet trick that looks most like analysis. Each axis stretches its line to fill the height, so any two lines can be made to look alike or cross. Marylebone Road ${m['2010']} against Slade Green ${F.bx1['2010']} in 2010. Before the third click, ASK: "I'm giving each line its own axis. Point up or down: where will the suburb's line sit?" The fixes: one shared axis, or index both to 100 (divide each line by its first year and multiply by 100, so both start at 100 and show their own change) and say so. The key names each line by colour and by dash: not colour alone, as stop 3 asks.`),

  { type: 'sourcecheck', title: '“ULEZ cut Marylebone Road’s pollution by half”', subtitle: 'Check the headline: the chart shows when, not why',
    body: 'The rule: claim only what the chart and its source show', progressive: true,
    bullets: [
      `Shows\t${m['2018']} to ${m['2020']}\tMarylebone Road’s yearly NO₂, 2018 to 2020`,
      'Also then\tthree changes\tthe ULEZ (Ultra Low Emission Zone) April 2019, lockdown March 2020, newer vehicles',
      'Can’t show\twhich one did it\tone line, several causes at once',
      'Say instead\twhen, not why\t“NO₂ nearly halved, 2018 to 2020, as the ULEZ began and lockdown came”'
    ],
    factCheck: { note: 'Central ULEZ 8 April 2019 (TfL, as Week 9 cites it); first national lockdown 23 March 2020. "Newer buses and cars" is a general point, not a measured one: check both dates before quoting them.' },
    notes: `1.5 min. Before the last row, ASK: "Rewrite the headline so it's true. 30 seconds." Then show it. ${m['2018']} to ${m['2020']} is a fall of ${Math.round(100 * (m['2018'] - m['2020']) / m['2018'])}%: "nearly halved", not "halved". The ULEZ (Ultra Low Emission Zone: a daily charge on older, dirtier vehicles) and lockdown dates are the ones Week 9 annotated on this road. The rewrite keeps the timing and drops the cause. Who it could mislead: anyone deciding where to extend a scheme from this headline. Week 9's headline test: can the reader check the title against the chart?` },

  remember(stop1Q, [
    'True numbers\tcan still mislead: the choices around them carry the story',
    'Five choices\tyears, place, unit, axes, headline: say why you chose yours',
    'Headlines\tclaim only what the chart shows: when, not why'
  ], '1 min. Retrieval first: ASK the room to write the three, 30 seconds, before you click. Then one card per click, and ASK: "Which one would you fail on today?" Next: a number can be true and still unsure.'),

  /* ======================================================== ② How sure are we? */
  section('How sure are we?', 'Part 1 · Is it fair? · Stop 2 of 5 · Uncertainty: how far a number might be from the truth', '20 s. Point back to the map: stop 2.'),

  { type: 'stats', title: 'A London average moves when the monitors change', design: { statStyle: 'panels' }, progressive: true,
    subtitle: `2010 → 2025. Each monitor gives one yearly average, from at least ${n(F.hoursForCapture)} hours of readings`,
    bullets: [
      `Monitors\t${per['2010']}\u00a0→\u00a0${per['2025']}\ta different set every year`,
      `Average, all\t${F.meanAll[0].toFixed(1)}\u00a0→\u00a0${F.meanAll[1].toFixed(1)}\tover whichever monitors reported`,
      `Average, same ${F.steadyMonitors}\t${F.meanSteady[0].toFixed(1)}\u00a0→\u00a0${F.meanSteady[1].toFixed(1)}\tthe ${F.steadyMonitors} counted every year`,
      `Kerbside\t${F.kinds.Kerbside.perYear[0]}–${F.kinds.Kerbside.perYear[1]}\ta year: only a rough estimate`
    ],
    notes: `2 min. The point: an average of whatever reported that year moves for two reasons, the air and which monitors are in it. Monitors counted per year: ${Object.entries(per).map(([y, v]) => `${y} ${v}`).join(', ')}. Kerbside monitors per year: ${Object.entries(kc).map(([y, v]) => `${y} ${v}`).join(', ')}. ASK: "Which average would you publish, and what would you say under it?"` },

  build('doubt', `2.5 min. Before the second click, ASK: "2022 to 2024 rest on 5 or 6 monitors. Will their bars be longer or shorter than 2010's?" Most say longer; they are shorter, because those few monitors agreed. That is why the count goes on top: a short bar on 5 monitors is still fragile. Three marks: the average (navy line), its 95% range (grey bars) and the count (along the top, red when fewer than 7). Kerbside monitors are few (${F.kinds.Kerbside.perYear[0]} to ${F.kinds.Kerbside.perYear[1]} a year), though not the fewest kind: industrial has ${F.kinds.Industrial.perYear[0]} to ${F.kinds.Industrial.perYear[1]}. The early bars are long though there were more monitors: the monitors disagreed more. The red counts are ${list(F.kerbFew.map(String))}. Altair draws the range by resampling (a bootstrap), so it shifts a little each time it is drawn; say so if a student asks.`),

  reveal('Four ways to show doubt', 'Name it', 'doubt', ['A range.', 'The count.', 'Mark the weak.', 'Say it in words.'],
    '1.5 min. One per click. The opposite of each is the common mistake: a single point, no count, every value drawn the same, and the doubt kept in a footnote nobody reads. Week 10 said the same of a model\'s score: a range, not a point.'),

  remember(stop2Q, [
    'Averages\tmove with the air, and with who was counted',
    'Show it\tthe range and the count; mark what rests on few',
    'Say it\t“estimate”, “about” and your rule, on the chart'
  ], '1 min. Retrieval first: ASK the room to write the three, 30 seconds, before you click. Then one card per click, and ASK: "Which one would you fail on today?" Next: who isn\'t counted at all?'),

  /* ======================================================== ③ Who is left out? */
  section('Who is in the data, and who is left out?', 'Part 1 · Is it fair? · Stop 3 of 5 · Coverage: who the data counts, and who it leaves out', '20 s. Point back to the map: stop 3.'),

  { type: 'spectrum', title: 'Who chose the categories?', subtitle: 'At the kerb\tAway from roads', progressive: true,
    body: 'Someone drew each line. Would a different line change your chart?',
    bullets: [
      'Kerbside\t20\tright by the traffic',
      'Roadside\t50\tby a road, further back',
      'Urban background\t80\tspeaks for a wider area'
    ],
    notes: '1.5 min. One kind per click. The 20, 50 and 80 only place each kind along the line: they are not metres. Then ASK the question at the bottom out loud. Week 10\'s example: playlists, where someone chose where one genre ends and the next begins. Then, before the next slide, ASK: "Write a number: how many of London\'s 33 areas have no monitor in this file?" The site types come with the LAQN data. Defra\'s Local Air Quality Management guidance gives the distances (kerbside within about 1 m of the kerb, roadside about 1 to 5 m): check the current guidance before quoting exact figures. The general point is the one from Week 10: a label is someone\'s choice.',
    factCheck: { note: 'Kerbside and roadside distances: check Defra\'s current LAQM technical guidance (LAQM.TG22 or later) before quoting them.' } },

  { type: 'keyfact', title: 'Where London has no monitor', body: `${F.noMonitor2025.length} of ${F.boroughs}`,
    subtitle: 'London areas (32 boroughs and the City) with no monitor in this file in 2025',
    bullets: [
      `${F.oneMonitor2025.length} more have just one, so one street stands for the whole borough`,
      'This file only: councils run other monitors too, and simple tubes on lamp posts',
      'Left blank, a map says “nothing here”, and the people there drop out of the story. Grey and labelled, it says “we don’t know”'
    ],
    notes: `2 min. ASK: "What would a blank map tell a councillor in Barnet?" (Barnet has no monitor in this file.) No monitor in 2025: ${list(F.noMonitor2025)}. One monitor: ${list(F.oneMonitor2025)}. Be careful with the claim: these boroughs may well have other monitoring (borough networks, diffusion tubes, other projects); the gap is in this file, and that is the point about coverage, say what your data covers. The City of London is one of the ${F.boroughs} areas on the map but not a borough, hence "areas". The diffusion tubes are the simple tubes on lamp posts. The people version of the same idea: statistics offices hide or group very small counts so no one can be identified; and ask who collected the data, and for what.` },

  build('coverage', '2.5 min. The code is long: read the captions, not every line. Two layers: every borough first, light grey (no monitor) or dark grey (one, so no average). Why greys, not pink: next to blues a red reads as the worst air, and a pale colour as the cleanest. Grey says only "no data", then the averages on top. Nothing is left blank, and no borough average comes from one street. description= is the chart\'s alt text: Vega-Lite puts it on the chart for screen readers. The colour scale is one blue that only darkens, safe for colour-blind readers (Week 4), and the gaps have their own key. The alt text is a weak one on purpose: it says what the map is, not what it means. The next slide picks that up, and the lab fixes it.'),

  { type: 'iceberg', title: 'Fair to every reader', subtitle: 'The reader you pictured', progressive: true,
    body: 'So: a chart some readers can’t use isn’t fair to them',
    bullets: [
      'Alt text\tCan’t see\tsays what the chart shows and what it means, not “a chart”',
      'Not colour alone\tColour-blind\tlabel, shape or a pattern as well (Week 4)',
      'Plain words\tNew to it\ta title a non-specialist can read, units written out',
      'Size\tOn a phone\ttext big enough to read there'
    ],
    notes: '1 min. One layer per click. Above the waterline, the reader you pictured while you made it; below, the four you didn\'t. Accessibility as ethics, not style. Read out the map\'s alt text as a screen reader would ("Map of London boroughs, NO₂ in 2025. Grey: no monitor. Pink: one monitor, so no average."), then ASK: does it say what the chart means?' },

  { type: 'table', title: 'Three frameworks, each asked of the borough map', tableHeader: true,
    body: `Framework\tThe question it asks\tAsked of the borough map\nCode of Practice for Statistics (UK Statistics Authority)\tIs it trustworthy, good quality, and of value to the public?\tIs the source named, the ${F.noMonitor2025.length} gaps stated, the doubt shown?\nData Feminism (D’Ignazio and Klein, 2020)\tWho is counted, who decides, and who benefits?\tWhose streets are grey, and who decided where the monitors go?\nData Ethics Canvas (Open Data Institute)\tWho could this affect, and how, before you publish?\tWho acts on this map, a council or a parent, and what if it misleads them?`,
    notes: '2 min. Read across one row at a time: the framework\'s question, then the same question asked of the map students just built. AE2 section 5 asks for "ethical frameworks for data communication": pick one, say why it fits your data, and ask its question of your own chart. Which fits a student\'s AE2 data is their call, and part of the mark: don\'t choose for them. The question column paraphrases each framework; it doesn\'t quote them. The Code is written for official statistics; others can choose to follow it. The Code\'s three pillars are trustworthiness, quality and value. Data Feminism (MIT Press, 2020) sets out seven principles, beginning "examine power" and "challenge power". The ODI\'s canvas is a one-page set of questions for a project team.',
    factCheck: { note: 'The questions paraphrase each framework. Check the current UK Statistics Authority Code of Practice for Statistics, the ODI Data Ethics Canvas and D’Ignazio and Klein (2020) before quoting their wording.' } },

  /* One framework applied, worked on air: framework, then what it shows in the data, then what changed on the chart. */
  { type: 'quote', title: 'A framework, used on air',
    body: `Data Feminism asks who is counted. ${F.noMonitor2025.length} of London’s ${F.boroughs} areas had no monitor in 2025. So the map greys them, names them in its key, and says the gap is in the file.`,
    subtitle: 'Worked on air: the question, the data, the change',
    notes: '1.5 min. The move AE2 section 5 asks for, shown once on air: name a framework, ask its question of your data, say what you found, and say what you changed because of it. Students do this for their own data; don\'t write theirs. ASK: "Which framework would you pick for your data, and why?" Take one answer, don\'t judge it.' },

  remember(stop3Q, [
    'Categories\tare someone’s choice: say whose',
    'Gaps\tget a colour and a label, never a blank',
    'Every reader\tgets alt text, more than colour, and plain words'
  ], '1 min. Retrieval first: ASK the room to write the three, 30 seconds, before you click. Then one card per click, and ASK: "Which one would you fail on today?" That ends "is it fair?".'),

  statement('A fair chart can still fail its reader. You only find out by watching someone read it.', '30 s. The bridge to part 2. Everything in part 1 was the author checking alone. Part 2 asks the other question, does it work? Stop 4 says where a chart can fail; stop 5 brings in the reader.'),

  /* ======================================================== ④ Where can it go wrong? */
  section('Where can a chart go wrong?', 'Part 2 · Does it work? · Stop 4 of 5 · Evaluation: testing whether a chart does its job', '20 s. Point back to the map: stop 4. Munzner\'s nested model, from Week 3.'),

  { type: 'split', title: 'Why evaluate? A chart can fail at four levels',
    image: 'assets/lesson/ipdv/nested-model-threats.png', imageFit: 'contain', progressive: true,
    bullets: ['Domain, the people and their problem: you misunderstood their needs.',
      'Abstraction, the data and the task: you’re showing them the wrong thing.',
      'Idiom, the chart type and its design: the way you show it doesn’t work.',
      'Algorithm, the code that draws it: it is too slow.'],
    imageAlt: 'Munzner’s nested model: four nested boxes, domain outside, then abstraction, idiom, and algorithm inside. Each level names its threat; the list beside the picture repeats them.',
    notes: '2 min. Why evaluate at all: to know the audience, to check they read what we meant, to know what to change, and to prove it works with evidence, not our own opinion (Dimitris Mylonas, LDSCI5209, Week 12; the last is the one AE2 marks). Then recall from Week 3, the same picture. An outer failure spoils everything inside it: a beautiful chart of the wrong thing still fails. Today adds the checks for each level, on the next slide. Source: Munzner (2009), A Nested Model for Visualization Design and Validation, IEEE Transactions on Visualization and Computer Graphics 15(6).' },

  { type: 'table', title: 'Check before you build, and again after', tableHeader: true,
    body: 'Level\tBefore you build\tAfter you build\nDomain\tAsk them: what do you decide?\tDo they use it?\nAbstraction\tRight data for their question?\tDoes it answer it?\nIdiom\tWhat do we know of how people read charts?\tTest it: right answers, and how fast\nAlgorithm\tWill it cope with all the data?\tTime it as it opens',
    factCheck: { note: 'Munzner’s own names for checking before and after: check chapter 4 of Visualization Analysis and Design before naming them.' },
    notes: '2 min. After Munzner (2009) and her chapter 4 (this week\'s reading), which separates checks you can make straight away from checks that wait until the later levels are built. Point to the idiom row: that is stop 5, done this week, for free. Work top-down from a problem, or bottom-up from a technique.' },

  reveal('Which level failed?', 'Check', 'levels', ['Five cases. Read each, then fingers up for a level.', 'A: domain.', 'B: abstraction.', 'C: idiom.', 'D: algorithm.', 'E: abstraction, from today.'],
    '3 min. Read each case, then one show of fingers: 1 domain, 2 abstraction, 3 idiom, 4 algorithm. Spend the time on B and C, where the room will split; A and D nearly name themselves. Then click. A: the team never learnt the problem. B: right people, wrong data (hourly, not yearly). C: last year\'s clustering slide, seen in Week 10: group numbers on a continuous scale. D: the code. These are made-up cases, except C and E. E joins the halves: the hook\'s chart B answers the wrong question for "has the road got cleaner?", the data chosen, not the drawing: abstraction.'),

  { type: 'compare', title: 'Two kinds of evidence', subtitle: 'Measure\tListen',
    bullets: [
      'How\tcount right answers and time them\twatch and ask, saying what they think',
      'Readers\tmany, a few questions each\ta few, one at a time',
      'This week\tnot needed\tthis one: a few readers, one chart, one change',
      'Look for\tclarity: do they read it right, and how fast?\tcredibility and honesty: do they trust it, and should they?'
    ],
    notes: '1.5 min. The words in "Look for" are AE2\'s three, the same as the peer-review card. Mylonas: quantitative studies test with measurements, qualitative ones with observation, interviews and questionnaires. His five criteria (functionality, effectiveness, efficiency, usability, usefulness) are cut here to the three a student can test this week. Honesty is today\'s addition.' },

  remember(stop4Q, [
    'Four levels\tdomain, abstraction, idiom, algorithm: each fails its own way',
    'Check\tat each level, before you build and after',
    'Outer first\tthe right chart of the wrong thing still fails'
  ], '1 min. Retrieval first: ASK the room to write the three, 30 seconds, before you click. Then one card per click, and ASK: "Which one would you fail on today?" '),

  /* ======================================================== ⑤ Watch someone read it */
  section('How do you know it works?', 'Part 2 · Does it work? · Stop 5 of 5 · Watch someone read it', '20 s. Point back to the map: stop 5.'),

  { type: 'timeline', title: 'The glance test: three seconds', subtitle: 'Next slide: a chart, for three seconds. Then say what it told you, in one sentence',
    bullets: [
      '3 seconds\tThe glance\tthe one message',
      '10 seconds\tThe scan\twhat supports it',
      '30 seconds\tThe study\tthe source, the method, the doubt'
    ],
    notes: '1 min. From this course\'s 2025 Week 11 deck ("The Visual Hierarchy of Impact": the glance, scan and study phases). Explain it, then run it on the next two slides: everyone gets ready to write one sentence; count three seconds out loud; then the next slide hides the chart.' },

  { type: 'image', title: 'Three seconds: what does it say?', image: 'assets/lesson/ipdv/week9/code-headline.png', imageFit: 'contain', design: { capStyle: 'top' },
    body: ['Week 9’s headline Build-it: Marylebone Road’s yearly NO₂, 2010 to 2025.', 'Same file as today: the London Air Quality Network.'].join('\n'),
    imageAlt: `A line chart of Marylebone Road’s yearly NO₂, 2010 to 2025, falling from ${m['2010']} to ${m['2025']}, with the legal limit of 40 drawn as a dashed line. Its title: “Marylebone Road’s air has a third of the NO₂ it had in 2010”.`,
    notes: '30 s on screen: count "one, two, three" out loud, then click on. The chart is Week 9\'s headline Build-it (Marylebone Road with its finding in the title). Don\'t read it out: that spoils the test.' },

  statement('Hidden. Write one sentence: what did the chart say?', `1.5 min. Everyone writes one sentence, then hands up: "Who mentioned the legal limit? Who said a third, or 2010?" That count is the "Measure" kind of evidence. If the room says the title back, the title did its job; if they say "a line going down", it didn't. Then go back a slide for ten seconds: "What supports it?" The think-aloud task on the next slide asks about the limit, which the title doesn't answer: that is the evaluation coming up.`),

  { type: 'journey', title: 'A think-aloud in five steps', subtitle: 'A reader says what they see and think; you say nothing',
    bullets: [
      'Ask\tone task: “Is Marylebone Road under the legal limit now?”',
      'Say\t“Tell me what you see and what you think, as you go”',
      'Don’t help\tsay nothing, point at nothing',
      'Note\twhere they stop, what they misread, what they trust',
      'Change\tone thing, then test the next reader'
    ], progressive: true,
    notes: '1.5 min. Run one live if there is time: a volunteer thinks aloud on the three-second chart for 60 seconds, with the task on this slide. A think-aloud is the cheapest strong evidence there is. Five readers often find most of the big problems: Jakob Nielsen\'s argument (Why You Only Need to Test with 5 Users, 2000). Treat that as a rule of thumb, not a law.',
    factCheck: { note: 'Nielsen (2000), nngroup.com: check the exact claim before quoting a share of problems found.' } },

  { type: 'table', title: 'The peer-review card', tableHeader: true,
    body: 'AE2’s word\tAsk your classmate’s chart\nCredibility\tIs the source on the chart? Would a sceptic believe it?\nClarity\tWhat does it say in three seconds? Is that what they meant?\nHonesty\tWould other years, places or axes tell another story? Is the doubt shown?',
    notes: '1.5 min. The card is printed or on Canvas: hand it out now (plan D5). AE2\'s three words for the peer review (section 4: "credibility, clarity and honesty"). The brief (section 4, Peer Review): the feedback you write is not marked and doesn\'t count towards the 600 words; the reflection on what you gave and got, and how it changed your charts, sits inside the 600 and is marked. Give questions and what you saw, not the fix: the redesign is theirs.' },

  /* Evaluation shown, not described: one chart, a weak review beside a strong one, then the change and the next reader. */
  { type: 'compare', title: 'Two reviews of the three-second chart', subtitle: 'A weak review\tA strong review',
    bullets: [
      'It says\t“Looks clean, nice colours. Try a bar chart? 8/10.”\t“Asked: under the limit now? They read the title, then hunted for 2025.”',
      'It rests on\tthe reviewer’s taste\twhat one reader did with one task',
      'It gives\ta fix, imposed\ta question: is your point the fall, or the limit? Where is the source?',
      'AE2’s words\tnone of them\tclarity (the hunt) and credibility (no source)'
    ],
    notes: '2 min. Made-up reviews, like the cases at stop 4. Both findings can be checked on the chart: its title is about 2010, not the limit, and it has no source line. ASK first: "Which review would help you change your chart?"' },

  { type: 'gallery', title: 'One change, then the next reader', imageFit: 'contain', design: { imageFrame: '16:9', capStyle: 'plain' },
    layers: [
      { image: asset('eval-before.png'), caption: 'Before: the reader hunts' },
      { image: asset('eval-after.png'), caption: 'After one change: the answer is on the chart' }
    ],
    notes: `1.5 min. Click once: the changed chart drops onto the old one. Before: to answer "under the limit now?", the reader hunts. After: the last point labelled and the source named. One change, because of what a reader did: the last point is labelled and the source is named; the title stays. Then test the next reader with the same task. Marylebone Road: ${m['2023']} in 2023, ${m['2024']} in 2024, ${m['2025']} in 2025, so under the 40 limit since ${F.evaluate.since}. This is the whole of stop 5 on one chart: a task, what a reader did, one change, the next reader.` },

  /* The peer review as the AE2 brief sets it (section 4, Peer Review): what is written, what is marked, and where. */
  { type: 'compare', title: 'The peer review in AE2: what counts', subtitle: 'The feedback you give\tThe reflection you write',
    bullets: [
      'What\tcredibility, clarity, honesty\twhat you gave, got and changed',
      'Where\tto your classmate\tsection 4 of your report',
      'Words\tnot in the 600\tinside section 4’s 600',
      'Marked?\tno\tyes, against the rubric',
      'No feedback?\tstill give yours\tsay so; reflect on your own review'
    ],
    notes: '1.5 min. All of this is from the AE2 brief, section 4, "Peer Review": the feedback is written on credibility, clarity and honesty; it is not marked and does not count towards the 600 words; the reflection on the feedback you gave and received, and how it informed your revisions, sits inside the 600 words and is assessed. If a student received no feedback, they say so and reflect on their own review process. The section 4 rubric asks for "before/after or comparison examples and critical reflection": the one-change slide was exactly that.' },

  /* A reflection worked on air: what a reader saw, the word it hit, what changed, and the next reader. */
  { type: 'quote', title: 'A reflection, worked on air',
    body: `My reader hunted for 2025 (clarity) and asked for the source (credibility). So I labelled the last point, named the source, and tested it on the next reader.`,
    subtitle: 'Worked on London’s air: what they saw, the word it hit, what changed',
    notes: '1 min. The three moves of the reflection, shown once on air, in the first person because the reflection is: what the reader saw, which of the three words it hit, what you changed (or why you didn\'t). About 60 words of the 600. Students write their own from their own review; don\'t write theirs.' },

  remember(stop5Q, [
    'Three seconds\tthe chart says its message at a glance',
    'Think aloud\tone task, no help, note where they stop',
    'Review\tquestions, not fixes; then change one thing'
  ], '1 min. Retrieval first: ASK the room to write the three, 30 seconds, before you click. Then one card per click, and ASK: "Which one would you fail on today?" Next: both halves in one list.'),

  /* ======================================================== Arriving */
  section('Before you publish', 'Arriving · both halves in one list', '20 s. Both halves of today: is it fair, then does it work.'),

  /* The step from air to the student's own data, made explicit, with nothing about green jobs in it: every stop's
     questions for their own AE2 data, in one place, beside what the lecture did on air. */
  { type: 'compare', title: 'Carry it over: is it fair? (AE2 sections 4 and 5)', subtitle: 'On London’s air, we…\tIn your own data, ask…',
    bullets: [
      'The window\tshowed 2010–2025, said why\twhich years, and who chose them?',
      'Place and unit\tcompared two places, two units\tbest, worst or typical? count or share?',
      'The headline\tclaimed when, not why\ta cause your chart can’t show?',
      'Behind each number\tcounted, then drew the range\thow many behind yours? a range?',
      `The gaps\tgreyed ${F.noMonitor2025.length} areas with none\twho or where is left out?`,
      'The categories\tasked who drew kerbside\twho drew yours, and who collected it?'
    ],
    notes: `2 min. Stops 1 to 3, on air beside the same question of any table with a year, a place and a value. These are questions to take away: don't answer them for green jobs in the room, that analysis is AE2's, and marked. If asked, turn it back: "What does your source say?" The brief names this danger itself: "overstating job growth, cherry-picking favourable regions or time periods". The brief asks for "transparency about data limitations (including uncertainty and small sample sizes)" in section 4. The brief asks how design choices "build trust with audiences who may be sceptical of green-economy claims". AE2 asks for evidence for design choices: these turn "I think it works" into "a reader did this". Next: the check you can do this week.` },

  { type: 'compare', title: 'Carry it over: does it work? (AE2 section 4)', subtitle: 'On London’s air, we…\tIn your own data, ask…',
    bullets: [
      'The reader\tasked what parents decide\twho is it for, and what will they decide?',
      'The level\tnamed where each case failed\tif a reader got it wrong, at which level?',
      'Every reader\tadded alt text and a key\tdoes it work read aloud, or without colour?',
      'The evidence\ta task, a reader, one change\twhat did a reader do with your chart?'
    ],
    notes: '1.5 min. Stops 4 and 5, the same way. AE2 asks for evidence for design choices: these turn "I think it works" into "a reader did this". Then the five questions to keep.' },

  reveal('Five questions before you publish', 'Keep this', 'checklist', ['Fair to the data?', 'Honest about doubt?', 'Fair to the people?', 'Open to every reader?', 'Tested with a reader?'],
    '2 min. One per click. Question 1 is stop 1; 2 is stop 2; 3 and 4 are stop 3; 5 is stop 5. Stop 4 is the reason you test: say so. For AE2: pick one framework for the why; these five are the what, on your own data.'),

  reveal('What would you change?', 'Check', 'quiz', ['Call it out, fast.', 'The window.', 'One axis.', 'Show the count.', 'Name the gap.', 'Test it.'],
    '1.5 min. A flash round: read each problem, take the first answer called out, click.'),

  statement('Tell your neighbour: which of the five questions is your AE2 chart weakest on, and who would that affect?', '1.5 min. One answer each, to the person next to them. Take two answers. Don\'t solve them in the room: that is the lab.'),

  { type: 'journey', title: 'In the lab: audit a chart, then review a classmate’s', subtitle: 'Then reflect on the review in AE2 section 4. Due by 13:00 on Friday 4 December',
    bullets: [
      'Tutorial\tevery Build-it from today, with a Try-it after each',
      'Challenge\ta misleading chart of London’s air: find what misleads, then fix it',
      'Fix\tthe five problems from today, on that chart',
      'Then\ta glance test on your neighbour',
      'Peer review\tswap one AE2 chart, read it with a task, write the card: questions, not fixes'
    ], progressive: true,
    notes: '2 min. The challenge is on air, not green jobs, on purpose. The only green-jobs work in the lab is the peer review, which gives feedback, not answers: tutors don\'t redraw a student\'s AE2 chart. Notebooks: 11_Notebook_IPDV_Ethics_Evaluation.ipynb (tutorial), 11_Activity_IPDV_Chart_Audit.ipynb (challenge), with the teacher\'s solutions.' },

  statement('Both charts of Marylebone Road were true. A chart can be true and still unfair: check it against the data, the people and the reader, then watch someone read it.', '30 s. Back to the hook: both charts were true, and only one was fair to the reader. End here. Next week, the final week: web apps and AI. The lab is now.')
  ];
}

/* The student copy: room-only slides hidden. */
/* None: the neighbour question is the student's own rehearsal of the five questions, so it stays in their copy. */
const STUDENT = [];
/* Optional slides: "OPTIONAL: skip if short of time" in their notes. */
const REFERENCE = [];

module.exports = { lesson, STUDENT, REFERENCE, BUILDS };
