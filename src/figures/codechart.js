/* Code ↔ chart: the lecture's answer to "how does that work in Altair?"
 *
 * The Altair on the page (left), the chart it makes on the stage (right) and
 * the mechanics strip beneath both: input → parameter → predicate → visual
 * response, the grammar of the students' guide (§5). Each Next types one
 * more line, lights it, changes the chart to match, and lights the strip box
 * that line belongs to. The chart is live: hover it, and it answers with the
 * tooltip the code on the left has built so far.
 *
 * figureData:
 *   code     the program's lines, all of them; steps reveal them
 *   chart    'scatter' | 'bars'
 *   plot     the chart's data, as scatter() or bars() take it (plots.js);
 *            without it, the figure's own data is the chart's
 *   columns  for tooltip='all': the columns in the order the table has them
 *   guide    the footer: where the same pattern is in the student's guide
 *   strip    { input, parameter, predicate, response }: the four boxes' words
 *   codeSize, codeLh, codeY  the page's type size, line height and first line, for a longer program
 *
 * chart: 'output' is a notebook cell instead of a live chart: the stage shows what the code typed so far
 * prints (a picture of the chart it draws, a table, or nothing), and the foot is a caption band that says
 * what this part does and why, "Lead\tWords" (the lead in red). figureData.outputs holds what can be shown:
 * { picture: data URI, w, h } | { table: { columns, rows } }; a step's `out` is an index into it (none:
 * the cell prints nothing yet, and `outNote` says so). Blank lines are half height on its page.
 * Each step may set:
 *   caption, show (the line indexes on the page, in order, or a count from
 *   the top), lit ([line indexes] to light; default: the lines this step typed), tooltip (the spec in force: a list,
 *   'all', or null), demo (a row id whose card is pinned open), strip (which
 *   box is lit: 'input' | 'parameter' | 'predicate' | 'response'), stripText
 *   (this step's words for the boxes), split (bars drawn as their parts),
 *   bug ([line indexes] ringed in red), colour, mark (a row id lit in red).
 */
import { NU, W, H, SPLIT, el, set, tween, wrap, textWidth } from './kit.js';
import { scatter, bars, tooltipRows, cardAt } from './plots.js';

var CODE = { x: 56, y: 150, size: 15, lh: 22.5 };
var CHART = { x0: SPLIT.x + 96, x1: W - 50, y0: 170, y1: SPLIT.y - 92 };
var BOXES = [
  ['input', 'INPUT', 'what the reader does'],
  ['parameter', 'PARAMETER', 'what the chart stores'],
  ['predicate', 'PREDICATE', 'what it tests'],
  ['response', 'VISUAL RESPONSE', 'what changes']
];

/* Python, coloured just enough to read: strings and numbers navy, comments grey, keywords bold. */
var TOKENS = /(#.*$)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|\b(\d+(?:\.\d+)?)\b|\b(import|from|as|True|False|None|def|return|lambda|if|else)\b|(\balt\.)/g;
/** @param {Element} text @param {string} line */
function colour(text, line) {
  text.textContent = '';
  var last = 0, m;
  TOKENS.lastIndex = 0;
  /** @param {string} s @param {Record<string, any>} [a] */
  function span(s, a) { if (s) el('tspan', a || {}, text, s); }
  while ((m = TOKENS.exec(line))) {
    span(line.slice(last, m.index));
    if (m[1]) span(m[1], { fill: NU.dim, 'font-style': 'italic' });
    else if (m[2]) span(m[2], { fill: NU.navy, 'font-weight': 600 });
    else if (m[3]) span(m[3], { fill: NU.navy });
    else if (m[4]) span(m[4], { 'font-weight': 700 });
    else if (m[5]) span(m[5], { fill: NU.dim });
    last = m.index + m[0].length;
  }
  span(line.slice(last));
}

export var codechart = {
  /** @param {any} fig */
  mount: function (fig) {
    var d = fig.data, svg = fig.svg, st = fig.stage, code = d.code || [], out = d.chart === 'output';
    var C = { x: CODE.x, y: d.codeY || CODE.y, size: d.codeSize || CODE.size, lh: d.codeLh || CODE.lh };

    /* The page: the program, one text per line, and a bar that marks the lit ones. */
    var page = el('g', { 'font-family': NU.mono, 'font-size': C.size }, svg);
    var lines = code.map(function (/** @type {string} */ src) {
      var bug = el('rect', { x: C.x - 12, width: SPLIT.x - C.x - 4, height: C.lh, rx: 5, fill: 'none', stroke: NU.red, 'stroke-width': 2.5, opacity: 0 }, page);
      var bar = el('rect', { x: C.x - 22, width: 5, height: C.lh - 4, fill: NU.red, opacity: 0 }, page);
      var text = el('text', { x: C.x, fill: NU.ink, style: 'white-space:pre' }, page);
      return { src: src, text: text, bar: bar, bug: bug, typed: false };
    });
    /** A line's place on the page: below the lines shown before it, so a variant takes its original's place.
     * @param {any} l @param {number} y */
    function place(l, y) {
      set(l.text, { y: y }); set(l.bar, { y: y - C.size + 1 }); set(l.bug, { y: y - C.size - 2 });
    }
    if (d.guide) el('text', { x: W - 50, y: SPLIT.y - 12, 'text-anchor': 'end', 'font-family': NU.sans, 'font-size': 13, 'font-weight': 700, 'letter-spacing': 1.4, fill: NU.red }, svg, d.guide.toUpperCase());

    /* The stage: the chart the code makes. */
    var look = { ink: NU.paper, soft: NU.mist, font: 14 };
    var plotData = d.plot || d;
    /* Bars carry their category labels on the left: give them room clear of the page. */
    var chart = out ? null : d.chart === 'bars' ? bars(svg, plotData, Object.assign({}, CHART, { x0: SPLIT.x + 210 }), look) : scatter(svg, plotData, CHART, look);
    var cell = out ? outputCell(svg, d) : null;
    var ring = el('circle', { r: 0, fill: 'none', stroke: NU.paper, 'stroke-width': 2.5, opacity: 0, 'pointer-events': 'none' }, svg);
    var cardLayer = el('g', { 'pointer-events': 'none' }, svg);

    /* The strip: four boxes along the foot. */
    var stripG = el('g', { 'font-family': NU.sans }, svg), bw = (W - 128 - 3 * 34) / 4;
    var boxes = (out && !d.strip ? [] : BOXES).map(function (b, i) {
      var x = 64 + i * (bw + 34), y = SPLIT.y + 22;
      var r = el('rect', { x: x, y: y, width: bw, height: 86, rx: 10, fill: 'rgba(255,255,255,.04)', stroke: NU.line, 'stroke-width': 1.5 }, stripG);
      var label = el('text', { x: x + 16, y: y + 26, 'font-size': 13, 'font-weight': 700, 'letter-spacing': 1.6, fill: NU.mist }, stripG, b[1]);
      el('text', { x: x + bw - 14, y: y + 26, 'text-anchor': 'end', 'font-size': 12, fill: NU.mist, opacity: 0.8 }, stripG, b[2]);
      var words = el('text', { x: x + 16, y: y + 60, 'font-size': 19, fill: NU.paper }, stripG);
      if (i < 3) el('path', { d: 'M' + (x + bw + 8) + ' ' + (y + 43) + ' h18 m-7 -7 l7 7 l-7 7', fill: 'none', stroke: NU.mist, 'stroke-width': 2 }, stripG);
      return { key: b[0], rect: r, label: label, words: words };
    });

    var spec = /** @type {any} */ (null), pinned = /** @type {any} */ (null), hovered = /** @type {any} */ (null);
    function paintCard() {
      var m = hovered || pinned, rows = m && spec ? tooltipRows(m.row, spec, d.columns) : [];
      set(ring, { opacity: m && rows.length && m.r ? 1 : 0, cx: m ? m.x : 0, cy: m ? m.y : 0, r: m && m.r ? m.r + 4 : 0 });
      cardAt(cardLayer, rows.length ? m : null, rows);
    }
    if (fig.interactive && chart) {
      svg.addEventListener('pointermove', function (/** @type {PointerEvent} */ e) {
        var p = fig.toSlide(e), best = p.x > SPLIT.x && p.y < SPLIT.y ? /** @type {any} */ (chart).nearest(p) : null;
        if (best !== hovered) { hovered = best; paintCard(); }
      });
      svg.addEventListener('pointerleave', function () { hovered = null; paintCard(); });
    }

    var cancel = function () {}, /** @type {number[]} */ shownLines = [];
    return {
      /** @param {any} step @param {boolean} animate */
      update: function (step, animate) {
        cancel();
        if (cell) { st.caption(''); cell.say(step.caption); } else st.caption(step.caption);
        /** @type {number[]} */
        var show = Array.isArray(step.show) ? step.show : code.map(function (/** @type {string} */ _, /** @type {number} */ i) { return i; }).slice(0, step.show == null ? code.length : step.show);
        var fresh = show.filter(function (i) { return shownLines.indexOf(i) < 0; });
        var lit = step.lit || (shownLines.length ? fresh : []);
        var bugs = step.bug || [];
        var y = C.y;
        show.forEach(function (/** @type {number} */ i) {
          if (!lines[i]) return;
          place(lines[i], y);
          y += out && !lines[i].src.trim() ? Math.round(C.lh * 0.5) : C.lh;
        });
        lines.forEach(function (/** @type {any} */ l, /** @type {number} */ i) {
          var on = show.indexOf(i) >= 0;
          set(l.text, { opacity: !on ? 0 : lit.length && lit.indexOf(i) < 0 ? (out ? 0.72 : 0.34) : 1 });
          set(l.bar, { opacity: on && lit.indexOf(i) >= 0 ? 1 : 0 });
          set(l.bug, { opacity: on && bugs.indexOf(i) >= 0 ? 1 : 0 });
          if (on) colour(l.text, l.src);
          else l.text.textContent = '';
        });
        /* New lines type themselves in, a character at a time, while the chart waits for them. */
        var typing = animate && shownLines.length ? fresh : [];
        shownLines = show;
        var total = typing.reduce(function (n, i) { return n + lines[i].src.length; }, 0);
        function settle() {
          if (cell) { cell.show(step, animate && typing.length > 0); return; }
          spec = step.tooltip === undefined ? spec : step.tooltip;
          if (d.chart === 'bars') /** @type {any} */ (chart).split(!!step.split);
          else /** @type {any} */ (chart).paint({ colour: !!step.colour, lit: step.mark || null, fade: 0.3 });
          pinned = step.demo ? (d.chart === 'bars' ? /** @type {any} */ (chart).find(step.demo) : /** @type {any} */ (chart).byId[step.demo]) : null;
          paintCard();
          boxes.forEach(function (b) {
            var on = step.strip === b.key, words = (step.stripText || {})[b.key] ?? (d.strip || {})[b.key] ?? '';
            set(b.rect, { stroke: on ? NU.red : NU.line, fill: on ? 'rgba(200,16,46,.16)' : 'rgba(255,255,255,.04)' });
            set(b.label, { fill: on ? NU.paper : NU.mist });
            b.words.textContent = words;
          });
        }
        if (!typing.length) { settle(); return; }
        if (cell) cell.running();
        typing.forEach(function (i) { lines[i].text.textContent = ''; });
        cancel = tween(Math.min(2600, total * 22), function (k) {
          var chars = Math.round(k * total);
          typing.forEach(function (i) {
            var src = lines[i].src, n = Math.max(0, Math.min(src.length, chars));
            if (n >= src.length) colour(lines[i].text, src); else lines[i].text.textContent = src.slice(0, n);
            chars -= src.length;
          });
          if (k >= 1) settle();
        }, function (t) { return t; });
      },
      destroy: function () { cancel(); if (cell) cell.destroy(); }
    };
  }
};

/* ------------------------------------------------------------ chart: 'output', a notebook cell's output

   The stage is the cell's output: what the code on the page prints when it is run, shown once the typing
   stops, as a notebook shows it under the cell. A picture of a chart sits on a white card (Altair draws on
   white), a table is printed in the stage's own type, and a cell that prints nothing says so. The foot is the
   caption band: the step's caption, its lead in red, the words under it. */
var OUT = { x: SPLIT.x + 40, y: 98, w: W - SPLIT.x - 40 - 44, h: SPLIT.y - 98 - 18 };
/** @param {Element} svg @param {any} d */
function outputCell(svg, d) {
  var outputs = d.outputs || [];
  var label = el('text', { x: OUT.x, y: OUT.y - 22, 'font-family': NU.sans, 'font-size': 13, 'font-weight': 700, 'letter-spacing': 1.8, fill: NU.mist }, svg, 'OUTPUT');
  var g = el('g', {}, svg);
  var said = el('text', { x: 64, y: SPLIT.y + 46, 'font-family': NU.sans, fill: NU.paper, class: 'fig-caption' }, svg);
  var shown = /** @type {any} */ (undefined), wait = function () {};
  /** @param {any} o @param {string} note */
  function paint(o, note) {
    g.textContent = '';
    set(label, { fill: NU.mist }); label.textContent = 'OUTPUT';
    if (o && o.picture) {
      var w = o.w || 720, h = o.h || 480, s = Math.min((OUT.w - 24) / w, (OUT.h - 24) / h), cw = w * s + 24, ch = h * s + 24, x = OUT.x + (OUT.w - cw) / 2;
      el('rect', { x: x, y: OUT.y, width: cw, height: ch, rx: 10, fill: '#ffffff' }, g);
      el('image', { x: x + 12, y: OUT.y + 12, width: w * s, height: h * s, href: o.picture, preserveAspectRatio: 'xMidYMid meet' }, g);
    } else if (o && o.table) {
      var cols = o.table.columns || [], rows = o.table.rows || [], size = 16, gap = 26;
      /** @param {number} sz */
      var widths = function (sz) { return cols.map(function (/** @type {string} */ c, /** @type {number} */ j) {
        return Math.max(textWidth(c, sz, false), Math.max.apply(null, rows.map(function (/** @type {string[]} */ r) { return textWidth(String(r[j] || ''), sz, true); }).concat([0])));
      }); };
      var ws = widths(size), total = function () { return ws.reduce(function (a, b) { return a + b; }, 0) + gap * (cols.length - 1); };
      while (total() > OUT.w - 8 && size > 11) { size -= 1; gap = Math.round(size * 1.5); ws = widths(size); }
      var lh = Math.round(size * 2), y0 = OUT.y + 20, xs = [OUT.x];
      ws.forEach(function (wd, j) { if (j) xs.push(xs[j - 1] + ws[j - 1] + gap); });
      cols.forEach(function (/** @type {string} */ c, /** @type {number} */ j) { el('text', { x: xs[j], y: y0, 'font-family': NU.sans, 'font-size': size, 'font-weight': 700, fill: NU.mist }, g, c); });
      el('line', { x1: OUT.x, x2: OUT.x + total(), y1: y0 + 12, y2: y0 + 12, stroke: NU.line, 'stroke-width': 1.5 }, g);
      rows.forEach(function (/** @type {string[]} */ r, /** @type {number} */ i) {
        r.forEach(function (v, j) { el('text', { x: xs[j], y: y0 + 12 + lh * (i + 1) - 6, 'font-family': NU.sans, 'font-size': size, fill: v === 'NaN' ? NU.mist : NU.paper }, g, String(v)); });
      });
    } else {
      wrap(note || 'Nothing printed: this part only sets things up.', 20, OUT.w - 20).forEach(function (l, i) {
        el('text', { x: OUT.x, y: OUT.y + 30 + i * 28, 'font-family': NU.sans, 'font-size': 20, 'font-style': 'italic', fill: NU.mist }, g, l);
      });
    }
  }
  return {
    /** The code is being typed: the old output stays until it has run. */
    running: function () { set(label, { fill: NU.red }); label.textContent = 'RUNNING…'; },
    /** @param {any} step @param {boolean} late  wait a beat after the typing, as a cell takes a moment to run */
    show: function (step, late) {
      wait();
      var o = typeof step.out === 'number' ? outputs[step.out] || null : null;
      if (o === shown && g.childNodes.length) { paint(o, step.outNote); return; }
      shown = o;
      if (!late) { paint(o, step.outNote); return; }
      wait = tween(260, function (k) { if (k >= 1) paint(o, step.outNote); }, function (t) { return t; });
    },
    /** @param {string} text */
    say: function (text) {
      said.textContent = '';
      var parts = String(text || '').split('\t'), lead = parts.length > 1 ? parts[0] : '', body = parts.length > 1 ? parts.slice(1).join(' ') : parts[0];
      var width = W - 128 - 150, n = 0;
      if (lead) { el('tspan', { x: 64, dy: 0, 'font-size': 23, 'font-weight': 700, fill: '#ff5a6e' }, said, lead); n = 1; }
      wrap(body, 20, width).slice(0, lead ? 3 : 4).forEach(function (l, i) { el('tspan', { x: 64, dy: n || i ? (i === 0 ? 34 : 27) : 0, 'font-size': 20 }, said, l); });
    },
    destroy: function () { wait(); }
  };
}
