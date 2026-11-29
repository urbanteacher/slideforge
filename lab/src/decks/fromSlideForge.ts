import { DECK_VERSION, createLayer, uid, type Deck, type LiveFigure, type Slide } from '../core';
import { videoEmbed } from '../engine';
import { CHART_DARK, CHART_LIGHT } from '../charts';
import { EXPERIMENTS, LOOKS, SCENES, experimentPreset } from '../experiments';
import { LAYOUTS, blankSlide, explainSlide, resultsSlide, spotfakeSlide, sceneSlide, beforeAfterSlide, icebergSlide, shiftSlide, sourcecheckSlide, spectrumSlide, bulletsSlide, cardsSlide, chartSlide, codeSlide, experimentSlide, columnsSlide, compareSlide, exploreSlide, framedPictureSlide, simulationSlide, funnelSlide, gallerySlide, introductionSlide, journeySlide, keyfactSlide, keywordsSlide, mindmapSlide, orgchartSlide, pointsSlide, quoteSlide, railSlide, sectionSlide, sidecarTitleSlide, splitSlide, statPanelsSlide, statsSlide, tableSlide, timelineSlide, titleSlide, gameClock, syncHeaderFooter, type LayoutStyle } from '../layouts';
import { feedbackOf, gameSlides, fitSize, type ShowcaseGame } from '../designs';
import { addThemeArt, themeGround, type ArtContext } from '../theme';
import { finish, finishSlide, framed, kit } from './ukbtDeck';
import { aiad27Slide, builds27 } from './aiad27';
import { leftoverQuizzes, scoresFor } from './fromQuiz';
import { isNativeFigure, revealOf } from './reveals';

// SlideForge slides, built in the lab. A SlideForge slide is content with a type — a title, points,
// a table, chart data — and the lab has a layout for each type, on its own standard rules. This
// reads the content and hands it to the matching layout, so a SlideForge deck comes in native:
// every word editable, every set sized together, the deck's palette and grounds applied. Nothing
// is measured off SlideForge's screen. Where the lab draws a thing differently (a chart kind it
// does not have, a live moment it cannot run) the slide's notes say what it was and what it is here.

/** A SlideForge slide's content: only the fields the lab reads. */
export interface SFSlide {
  id?: string;
  type: string;
  /** Kept out of the show: a teacher's preparation, an extension held back. */
  hidden?: boolean;
  /** The room's say on the slide: a poll, word cloud, brainstorm or scale, with its settings. */
  feedback?: Record<string, unknown> | null;
  /** How a picture fills its box (contain shows it whole), and which side of a split it is on. */
  imageFit?: string;
  imageSide?: string;
  /** A title slide's date (2026-09-21), which SlideForge sets under the subtitle. */
  date?: string;
  /** Where the author moved the theme's shapes on this slide (src/render/art.js), by shape. */
  art?: { poses?: Record<string, { x?: number; y?: number; scale?: number; hidden?: boolean; order?: 'back' | 'front' }> };
  /** A game slide's game, in SlideForge's game store (the lesson brings it compiled: SFDeck.games). */
  gameId?: string;
  /** Seconds the slide is timed for: SlideForge draws its game clock and counts it down. */
  timeLimit?: number;
  title?: string;
  subtitle?: string;
  body?: string;
  bullets?: string[];
  notes?: string;
  image?: string;
  chartKind?: string;
  chartSource?: string;
  design?: Record<string, unknown>;
  exploration?: Record<string, unknown>;
  /** A "Transform the chart" experiment: its preset, prediction prompt, states and step time. */
  experiment?: { preset?: string; prompt?: string; states?: unknown[]; duration?: number };
  progressive?: boolean;
  code?: string;
  language?: string;
  typewrite?: boolean;
  videoPoster?: string;
  /** A motion specimen's behaviour (mask, draw, cards…: src/render/motion-lab.js); its look is design.motionLook. */
  motionScene?: string;
}
/** A lesson's game, compiled by SlideForge (js/lab-engine.js, SF.compileGame) as the lab's own games
 *  are (tools/lab-games.mjs), and whether it opens with a cover (its intro or How to play). */
export type LessonGame = ShowcaseGame & { cover?: boolean };
export interface SFDeck { key: string; title: string; theme: string; slides: SFSlide[]; images: Record<string, string>; games?: Record<string, LessonGame> }

const cells = (line: string) => line.split('\t').map((c) => c.trim());
const pairs = (b: string[] = []) => b.filter((l) => l.trim()).map((l) => { const [a = '', c = ''] = cells(l); return [a, c] as [string, string]; });
const triples = (b: string[] = []) => b.filter((l) => l.trim()).map((l) => { const [a = '', c = '', d = ''] = cells(l); return [a, c, d] as [string, string, string]; });
const hasPairs = (b: string[] = []) => b.some((l) => l.includes('\t'));

// The lab's chart draws columns, bars, lines, pies and donuts, one series each. SlideForge's other
// kinds come in as the nearest of those, with the reason in the notes.
/** SlideForge's table-shaped chart data as the lab's "label, value" lines: the first series. */
function chartData(kind: string, body: string): string {
  const rows = String(body ?? '').split('\n').map((r) => r.trim()).filter(Boolean).map(cells);
  if (kind === 'histogram') {
    const vals = rows.slice(1).map((r) => parseFloat(r[0])).filter(Number.isFinite);
    if (!vals.length) return '';
    const lo = Math.floor(Math.min(...vals) / 10) * 10, bins = new Map<number, number>();
    vals.forEach((v) => { const b = Math.floor((v - lo) / 10); bins.set(b, (bins.get(b) ?? 0) + 1); });
    return [...bins.entries()].sort((a, b) => a[0] - b[0]).map(([b, n]) => `${lo + b * 10}–${lo + b * 10 + 9}, ${n}`).join('\n');
  }
  if (kind === 'sankey') {
    const into = new Map<string, number>();
    rows.slice(1).forEach(([, to, v]) => { const n = parseFloat(v); if (to && Number.isFinite(n)) into.set(to, (into.get(to) ?? 0) + n); });
    return [...into.entries()].map(([k, v]) => `${k}, ${v}`).join('\n');
  }
  if (kind === 'box') {
    return rows.slice(1).map((r) => { const v = r.slice(1).map(parseFloat).filter(Number.isFinite).sort((a, b) => a - b); return `${r[0]}, ${v[Math.floor(v.length / 2)] ?? 0}`; }).join('\n');
  }
  return rows.slice(1).filter((r) => r.length > 1).map((r) => `${r[0]}, ${parseFloat(String(r[1]).replace(/[^0-9.-]/g, '')) || 0}`).join('\n');
}

/** Whether a ground is dark, so a chart takes SlideForge's dark-ground steps. */
function dark(hex: string): boolean {
  const n = parseInt(hex.replace('#', '').slice(0, 6), 16);
  return Number.isFinite(n) && ((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 < 128;
}

/** A full-bleed picture with its caption on a scrim. */
function photo(st: LayoutStyle, src: string, caption: string, credit: string): Slide {
  const s = LAYOUTS.find((l) => l.id === 'image')!.make(st);
  const pic = s.layers.find((l) => l.kind === 'image')!;
  pic.name = 'Picture';
  Object.assign(pic.params, { src, fit: 'cover', frame: 'bleed', capStyle: 'gradient' });
  s.layers.find((l) => l.name === 'Caption band')!.params.captionOf = pic.id;
  s.layers.find((l) => l.name === 'Caption')!.params.text = caption;
  const cr = s.layers.find((l) => l.name === 'Caption credit')!;
  if (credit) cr.params.text = credit; else s.layers = s.layers.filter((l) => l !== cr);
  return s;
}

/** A statement in SlideForge's framed composition. SlideForge's statements are often a whole
 *  question, a sentence or two (AI Awareness Day's discussion questions): the line is set in the
 *  frame's width, sized so it fits above its credit, and shrinks to fit rather than growing past the
 *  frame and over the credit. */
function statement(st: LayoutStyle, line: string, credit: string): Slide {
  const s = LAYOUTS.find((l) => l.id === 'statement-frame')!.make(st);
  const l = s.layers.find((x) => x.name === 'Statement')!;
  l.params.text = line;
  fitStatement(l, !!credit);
  const c = s.layers.find((x) => x.name === 'Credit')!;
  if (credit) c.params.text = credit; else s.layers = s.layers.filter((x) => x !== c);
  return s;
}

/** The statement frame's line: the frame's width less its margins, down to the credit (or the frame's
 *  foot without one), at the largest size that fits, and shrinking to fit what the measure misses. */
export function fitStatement(l: Slide['layers'][number], credit: boolean) {
  const box = { x: 210, y: 250, w: 1500, h: credit ? 430 : 600, rot: 0 };
  l.box = box;
  l.params.size = fitSize([String(l.params.text ?? '')], box.w, box.h, { ...l.params }, 168, 72);
  l.params.fit = 'shrink';
}

type Ground = 'working' | 'quiet' | 'loud';

/** A picture shown whole where SlideForge shows it whole (imageFit: contain), not cropped to its box. */
function fitted(slide: Slide, fit?: string): Slide {
  if (fit === 'contain') for (const l of slide.layers) if (l.kind === 'image' && l.name === 'Picture') l.params.fit = 'contain';
  return slide;
}

/** A split's picture at its share of the width (SlideForge's Image share: 35, 50 or 65%), the words
 *  given the rest. Their column runs from the slide's margin to the grid's gutter short of the
 *  picture, so a narrow one wastes none of its width; and a narrow one beside a picture on the right,
 *  where the page number sits over the picture, runs down to the rail, its points set closer, so the
 *  words keep the lab's reading size (36px, never less) rather than running off the slide. */
function shareSplit(slide: Slide, pic: Slide['layers'][number], side: 'left' | 'right', share: number) {
  if (![35, 65].includes(share) || !pic.box) return;
  const M = 78, G = 54, w = Math.round(1920 * share / 100);
  pic.box = { ...pic.box, w, x: side === 'right' ? 1920 - w : 0 };
  const left = side === 'right' ? M : w + G, right = side === 'right' ? 1920 - w - G : 1920 - M;
  const narrow = share === 65;
  for (const l of slide.layers) {
    if (l === pic || !l.box || l.name === 'Ground' || l.params.hfSlot) continue;
    // The short accent bar keeps its length; the heading and the points take the column.
    if (l.box.w <= 240) { l.box = { ...l.box, x: left }; continue; }
    l.box = { ...l.box, x: left, w: right - left };
    if (narrow && l.name === 'Bullet points') {
      l.params.lineHeight = 1.2;
      if (side === 'right') l.box.h = 1050 - l.box.y;
    }
  }
}

/** A contained picture on a split that is not full (SlideForge's media ground): the picture on a
 *  white card in its half, inset from its edges, over a quiet ground (css/northeastern.css
 *  .layout-split .split-media: NU London's navy mist; the theme's panel elsewhere). */
function cardSplit(slide: Slide, pic: Slide['layers'][number], st: LayoutStyle, theme: string) {
  if (!pic.box) return;
  const half = { ...pic.box };
  const inset = 42, card = { ...half, x: half.x + inset, y: half.y + inset, w: half.w - inset * 2, h: half.h - inset * 2 };
  const nul = theme.startsWith('northeastern');
  const mist = createLayer('shape', { name: 'Picture ground', box: half, anim: { type: 'none', duration: 0 },
    params: nul ? { shape: 'rect', radius: 0, fill: '#e8eef4', gradient: true, fill2: '#d9e3ec', angle: 70, strokeWidth: 0 } : { shape: 'rect', radius: 0, fill: st.panel, strokeWidth: 0 } });
  const back = createLayer('shape', { name: 'Picture card', box: card, anim: { type: 'none', duration: 0 },
    params: { shape: 'rect', radius: 21, fill: '#ffffff', stroke: '#0c3354', strokeOpacity: 0.12, strokeWidth: 1.5 } });
  pic.box = { ...card, x: card.x + 12, y: card.y + 12, w: card.w - 24, h: card.h - 24 };
  pic.params.radius = 12;
  slide.layers.splice(slide.layers.indexOf(pic), 0, mist, back);
}

/** A title slide's date under its subtitle, as SlideForge sets it (js/render.js, en-GB: 21 September
 *  2026): NU London's in small tracked capitals in its sky blue (css/northeastern.css), others in the
 *  quiet text at the size SlideForge gives it (css/app.css .slide-date). */
function datedTitle(slide: Slide, date: string | undefined, st: LayoutStyle, theme: string) {
  const when = date ? new Date(`${date}T12:00:00`) : null;
  if (!when || Number.isNaN(when.getTime())) return;
  const text = when.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const words = slide.layers.filter((l) => l.kind === 'text' && l.box && !l.params.hfSlot);
  const under = words.sort((a, b) => (b.box!.y + b.box!.h) - (a.box!.y + a.box!.h))[0];
  if (!under?.box) return;
  const nul = theme.startsWith('northeastern');
  slide.layers.push(createLayer('text', {
    name: 'Date', box: { x: under.box.x, y: under.box.y + under.box.h + (nul ? 42 : 36), w: under.box.w, h: nul ? 40 : 56, rot: 0 },
    anim: { type: 'fade', duration: 0.7, delay: 0.28 },
    params: nul
      ? { text, font: st.body, weight: '600', size: 22, color: '#7fa6c6', tracking: 0.22, uppercase: true, lineHeight: 1.2, fit: 'shrink' }
      : { text, font: st.body, weight: '400', size: 38, color: st.muted, lineHeight: 1.2, fit: 'shrink' },
  }));
}
/** Where a SlideForge theme sets a type on its dark ground (Northeastern: title, section, quote). */
const QUIET = new Set(['title', 'section', 'quote']);

/** One SlideForge slide as a lab slide, or null for what the lab leaves out (games). */
export function convert(s: SFSlide, on: (g: Ground) => LayoutStyle, img: (p?: string) => string, mark: string, theme = ''): { slide: Slide; ground: Ground; note?: string } | null {
  // The theme's own ground for the type where it has one (NU London's red section breaks), else the rule.
  const g: Ground = themeGround(theme, s.type) ?? (QUIET.has(s.type) && s.design?.composition !== 'sidecar' ? 'quiet' : 'working');
  const st = on(g);
  const t = s.title ?? '', sub = s.subtitle ?? '', b = s.bullets ?? [];
  const comp = String(s.design?.composition ?? '');
  switch (s.type) {
    case 'title': {
      const slide = comp === 'sidecar' ? sidecarTitleSlide(st, t, sub, mark) : titleSlide(st, t, sub);
      datedTitle(slide, s.date, st, theme);
      return { slide, ground: g };
    }
    case 'statement': return { slide: statement(st, s.body ?? t, sub), ground: g };
    case 'section': return { slide: sectionSlide(st, t, sub), ground: g };
    case 'introduction': return { slide: introductionSlide(st, t, sub, s.body ?? ''), ground: g };
    case 'quote': return { slide: quoteSlide(st, s.body ?? '', sub), ground: g };
    case 'content':
      if (comp === 'columns') return { slide: columnsSlide(st, t, b), ground: g };
      if (comp === 'rail') return { slide: railSlide(st, t, b), ground: g };
      if (hasPairs(b)) return { slide: pointsSlide(st, t, pairs(b)), ground: g };
      {
        const slide = bulletsSlide(st, t, b);
        // Built a point per press in SlideForge: the same here, one line per click.
        if (s.progressive) { const l = slide.layers.find((x) => x.name === 'Bullet points'); if (l) l.anim = { ...l.anim, type: 'fade', build: 'lines' }; }
        return { slide, ground: g };
      }
    case 'journey': {
      const slide = journeySlide(st, t, sub, pairs(b));
      // Walked through a stop per press in SlideForge: the same here. The track is there from the start,
      // so the room sees the route; each stop arrives on a click, its number and words straight after it.
      if (s.progressive) {
        let inStop = false;
        for (const l of slide.layers) {
          if (l.name === 'Stop') { inStop = true; l.anim = { ...l.anim, trigger: 'onClick', delay: 0 }; }
          else if (inStop) l.anim = { ...l.anim, trigger: 'afterPrev', delay: 0, duration: 0.4 };
        }
      }
      return { slide, ground: g };
    }
    case 'mindmap': return { slide: mindmapSlide(st, t, pairs(b)), ground: g };
    case 'keyfact': return { slide: keyfactSlide(st, t, s.body ?? '', sub, b), ground: g };
    case 'orgchart': return { slide: orgchartSlide(st, t, triples(b)), ground: g };
    case 'stats': return { slide: s.design?.statStyle === 'panels' ? statPanelsSlide(st, t, sub, triples(b), !!s.progressive) /* design.statStyle 'panels': label, number, note and source apart */ : statsSlide(st, t, triples(b).map(([label, value, note]) => [value, note ? `${label} — ${note}` : label] as [string, string]), s.body ?? ''), ground: g };
    case 'compare': {
      // SlideForge writes the two headings with a tab between them; a hand-typed one may use a bar.
      const heads = (sub.split(/\t|\|/).map((x) => x.trim()) as [string, string]);
      return { slide: compareSlide(st, t, [heads[0] ?? 'One', heads[1] ?? 'Two'], triples(b)), ground: g };
    }
    case 'funnel': return { slide: funnelSlide(st, t, sub, triples(b)), ground: g };
    case 'timeline': return { slide: timelineSlide(st, t, sub, triples(b)), ground: g };
    case 'sourcecheck': return { slide: sourcecheckSlide(st, t, sub, triples(b), s.body ?? '', !!s.progressive), ground: g };
    case 'shift': return { slide: shiftSlide(st, t, sub, triples(b), s.body ?? '', !!s.progressive), ground: g };
    case 'iceberg': return { slide: icebergSlide(st, t, sub, triples(b), s.body ?? '', !!s.progressive), ground: g };
    case 'spectrum': {
      // The two ends, written with a bar or a tab between them, as compare's headings are.
      const ends = sub.split(/\t|\|/).map((x) => x.trim());
      return { slide: spectrumSlide(st, t, [ends[0] ?? '', ends[1] ?? ''], triples(b), s.body ?? '', !!s.progressive), ground: g };
    }
    case 'cards': {
      const items = pairs(b);
      const slide = cardsSlide(st, t, items);
      // Built a card per press in SlideForge: the same here. Each card arrives on a click, and its rule,
      // heading and words follow it at once; the slide's own heading is there from the start.
      if (s.progressive) {
        let inCard = false;
        for (const l of slide.layers) {
          if (l.name === 'Card') { inCard = true; l.anim = { ...l.anim, trigger: 'onClick', delay: 0 }; }
          else if (inCard && /^(Rule|Heading|Text)$/.test(l.name)) l.anim = { ...l.anim, trigger: 'afterPrev', delay: 0, duration: 0.4 };
        }
      }
      return { slide, ground: g, note: items.length > 4 ? `SlideForge shows ${items.length} cards here; the lab's cards take four a slide, so the rest are in these notes: ${items.slice(4).map((x) => x.join(' — ')).join('; ')}.` : undefined };
    }
    case 'keywords': return { slide: keywordsSlide(st, t, pairs(b)), ground: g };
    case 'italics': {
      const slide = keywordsSlide(st, t, pairs(b));
      slide.layers.filter((l) => l.name === 'Keyword').forEach((l) => { l.params.italic = true; });
      return { slide, ground: g };
    }
    case 'links': return { slide: pointsSlide(st, t, pairs(b)), ground: g };
    case 'join': return { slide: bulletsSlide(st, t, b), ground: g, note: 'In SlideForge this slide shows the live session’s join code and QR code; the lab has no live session, so it keeps the words.' };
    case 'table': return { slide: tableSlide(st, t, s.body ?? ''), ground: g };
    case 'code': return { slide: codeSlide(st, t, s.code ?? '', s.language ?? 'code', !!s.typewrite), ground: g };
    case 'chart': {
      const kind = String(s.chartKind ?? 'bar');
      const body = s.body ?? '';
      const slide = chartSlide(st, t, s.chartSource ? `Source: ${s.chartSource}` : '');
      const chart = slide.layers.find((l) => l.kind === 'chart')!;
      // One series draws as the lab's own column, bar, line, pie or donut; more, and every other idiom,
      // is SlideForge's, read from the same table (engine/chartKinds.ts).
      const series = (body.split('\n').find((r) => r.trim()) ?? '').split(/\t|\|/).length - 1;
      const single: Record<string, string> = { bar: 'column', column: 'column', hbar: 'bar', line: 'line', pie: 'pie', donut: 'donut' };
      const own = single[kind] && (series <= 1 || kind === 'pie' || kind === 'donut');
      const lab = own ? single[kind] : kind === 'bar' || kind === 'column' || kind === 'hbar' ? 'grouped' : kind === 'line' ? 'lines' : kind;
      Object.assign(chart.params, own
        ? { chart: lab, data: chartData(kind, body) }
        : { chart: lab, data: body, palette: (dark(st.ground) ? CHART_DARK : CHART_LIGHT).join(','), surface: st.ground, icon: String((s as { chartIcon?: string }).chartIcon ?? '●'), unit: Number((s as { chartUnit?: number }).chartUnit ?? 0) || 0 });
      if (!s.chartSource) slide.layers = slide.layers.filter((l) => l.name !== 'Source');
      return { slide, ground: g };
    }
    case 'figure': {
      if (isNativeFigure(s)) return { ...revealOf(st, s), ground: g }; // a revealed list: the lab's own layers (decks/reveals.ts)
      // A live figure is SlideForge's to play. The shell hands its last step over as a picture (figureStill,
      // js/lab-engine.js), which stands in for it here; with no picture, the slide stays SlideForge's alone.
      const still = (s as { figureStill?: string }).figureStill;
      if (!still) return null;
      return { slide: framedPictureSlide(st, t, sub, still, '16:9', 'none', ''), ground: g,
        note: 'A live figure, drawn here as its last step. The show plays the real one: the room can hover it and Next steps it.' };
    }
    case 'image': {
      // A frame (16:9, 4:3, 1:1…) or facts on the back make it SlideForge's framed picture; else full bleed.
      const frame = String((s.design as { imageFrame?: string } | undefined)?.imageFrame ?? '');
      const facts = String(s.body ?? '').trim();
      const capStyle = (s.design as { capStyle?: string } | undefined)?.capStyle;
      // capStyle 'none': SlideForge draws the picture alone, full slide, no caption and no scrim. A
      // deck that designs its own full-slide pictures (Week 4's) asks for exactly that, so the lab
      // keeps it bare too, with the facts still a flip away when there are any.
      if (capStyle === 'none' && !frame) {
        return { slide: fitted(framedPictureSlide(st, t, sub, img(s.image), '16:9', 'none', facts), s.imageFit), ground: g };
      }
      if (frame || facts || capStyle === 'top') {
        const cap = (['bar', 'scrim', 'top'] as const).find((c) => c === capStyle) ?? 'plain'; // scrim: a fade; top: red title above
        return { slide: fitted(framedPictureSlide(st, t, sub, img(s.image), frame || '4:3', cap, facts), s.imageFit), ground: g };
      }
      return { slide: fitted(photo(st, img(s.image), t, sub), s.imageFit), ground: g };
    }
    case 'split': {
      // SlideForge keeps the side on the slide (imageSide), not in its design.
      const side = (s.imageSide ?? s.design?.imageSide) === 'left' ? 'left' : 'right';
      const slide = splitSlide(st, t, b, side);
      const pic = slide.layers.find((l) => l.kind === 'image')!;
      const contain = s.imageFit === 'contain';
      Object.assign(pic.params, { src: img(s.image), fit: contain ? 'contain' : 'cover' });
      shareSplit(slide, pic, side, Number(s.design?.imageShare));
      if (contain && s.design?.mediaGround !== 'full') cardSplit(slide, pic, st, theme);
      return { slide, ground: g };
    }
    case 'gallery': {
      const figs = ((s as { layers?: { image?: string; caption?: string; source?: string }[] }).layers ?? []).filter((l) => l.image)
        .map((l) => ({ src: img(l.image), caption: l.caption ?? '', source: l.source ?? '' }));
      const design = (s.design ?? {}) as { imageFrame?: string; capStyle?: string };
      const fit = (s as { imageFit?: string }).imageFit === 'cover' ? 'cover' : 'contain';
      return { slide: gallerySlide(st, t, figs.length ? figs : ['First picture', 'Second picture', 'Third picture'], design.imageFrame || '4:3', design.capStyle === 'bar' ? 'bar' : 'plain', fit), ground: g };
    }
    case 'beforeafter': {
      const e = s.exploration ?? {};
      const before = img(String(e.before ?? ''));
      return { slide: beforeAfterSlide(st, t, before, img(String(e.after ?? '')), [String(e.beforeLabel ?? 'Before'), String(e.afterLabel ?? 'After')], before ? aspectOf(before) : 0), ground: g };
    }
    case 'explore': {
      const spots = ((s.exploration?.spots ?? []) as { x: number; y: number; zoom?: number; title: string; body?: string }[]);
      const src = img(s.image);
      return { slide: exploreSlide(st, t, src, spots, aspectOf(src)), ground: g };
    }
    case 'experiment': {
      // The lab's experiment layer runs SlideForge's presets and states: predict, then Next through them.
      const e = s.experiment ?? {}, resolved = experimentPreset({ preset: e.preset ?? '', data: s.body ?? '', prompt: e.prompt ?? '' });
      const preset = EXPERIMENTS[resolved] ? resolved : 'polling';
      return { slide: experimentSlide(st, t, e.prompt || EXPERIMENTS[preset].prompt, { preset, data: s.body || EXPERIMENTS[preset].data, states: e.states?.length ? JSON.stringify(e.states) : '', duration: e.duration, layout: s.design?.experimentLayout === 'focus' ? 'focus' : undefined }, s.chartSource ?? ''), ground: g };
    }
    case 'motion': {
      // SlideForge's motion specimen is the lab's scene layer: the same ten behaviours in the same five
      // looks, stepped by Next and, in the show, dragged or pressed (src/render/motion-lab.js). A scene
      // SlideForge does not know draws as its points, as SlideForge's own fallback does.
      const mode = String(s.motionScene || s.design?.motionScene || '');
      if (!SCENES[mode]) return { slide: bulletsSlide(st, t, b), ground: g };
      const look = String(s.design?.motionLook ?? '');
      const factor = String(s.body ?? '').trim() && Number.isFinite(Number(s.body)) ? Math.max(-10, Math.min(10, Number(s.body))) : 2;
      return { slide: sceneSlide({ mode, look: LOOKS[look] ? look : 'editorial', title: t, subtitle: sub, items: b.filter((x) => x.trim()).slice(0, 4), image: img(s.image), factor }, LOOKS, SCENES), ground: g };
    }
    case 'explain': {
      // A question's explanation: the answer by its letter, or as text for a typed or number question.
      const q = s as SFSlide & { question?: string; options?: string[]; correct?: number; input?: string; answer?: string; questionNumber?: number };
      const typed = q.input === 'text' || q.input === 'number';
      return { slide: explainSlide(st, { number: q.questionNumber, question: q.question ?? t, key: q.input === 'number' ? '↔' : typed ? '✎' : 'ABCDEF'[Number(q.correct)] ?? '?',
        answer: typed ? String(q.answer ?? '') : String(q.options?.[Number(q.correct)] ?? ''), body: s.body ?? '', source: sub, clicks: !!s.progressive }), ground: g };
    }
    case 'results': return { slide: resultsSlide(st, t), ground: g };
    case 'spotfake': {
      // The names are the subtitle's "A | B"; the pictures the exploration's before and after; `correct` says which is real.
      const [a = '', c = ''] = sub.includes('\t') ? cells(sub) : sub.split('|').map((x) => x.trim()), e = s.exploration ?? {};
      return { slide: spotfakeSlide(st, { title: t, names: [a || 'A', c || 'B'], pictures: [img(String(e.before ?? '')), img(String(e.after ?? ''))],
        real: Number((s as { correct?: number }).correct) === 1 ? 1 : 0, tells: b.filter((x) => x.trim()), clicks: !!s.progressive }), ground: g };
    }
    case 'blank': {
      // Its free blocks, each in the cells the author gave it (design.regions, keyed blocks.<id>).
      const regions = (s.design?.regions ?? {}) as Record<string, { col: number; row: number; cols: number; rows: number }>;
      const blocks = ((s as { blocks?: { id?: string; kind?: string; text?: string }[] }).blocks ?? []).filter((x) => x?.id);
      return { slide: blankSlide(st, blocks.map((x) => ({ kind: String(x.kind ?? 'text'), text: x.kind === 'image' ? img(String(x.text ?? '')) : String(x.text ?? ''), region: regions[`blocks.${x.id}`] }))), ground: g };
    }
    case 'simulation': return { slide: simulationSlide(st, t, (s.exploration ?? {}) as Parameters<typeof simulationSlide>[2]), ground: g };
    case 'video': {
      // The clip plays over its poster, which shows until the first frame decodes. It keeps the
      // slide's sound: SlideForge's video slide is a clip to watch, not a backdrop. It plays as the
      // slide arrives when the slide says autoplay, and otherwise waits for a press (engine/raster.ts showMedia).
      const slide = photo(st, img(s.videoPoster), t, '');
      const pic = slide.layers.find((l) => l.kind === 'image')!;
      if (s.design?.capStyle === 'none') bareVideo(slide);
      const v = s as { video?: string; videoAutoplay?: boolean; videoStart?: number };
      const clip = img(v.video);
      if (clip) slide.layers.splice(slide.layers.indexOf(pic) + 1, 0, createLayer('video', { name: 'Video', box: { ...pic.box! },
        params: { ...videoSound(s), src: clip, fit: 'cover', ...(Number(v.videoStart) > 0 ? { start: Number(v.videoStart) } : {}) },
        anim: { type: 'fade', duration: 0.6 } }));
      return { slide, ground: g };
    }
    default: return null; // games and activities are SlideForge's, not the lab's
  }
}

/** What a SlideForge slide does in the room, onto the lab slide built from it: its audience feedback,
 *  and its time as the game clock level with the heading (the Timed task's clock), the heading kept
 *  clear of it. Nothing already there is replaced. */
export function carryLive(s: SFSlide, slide: Slide, st: LayoutStyle): boolean {
  let changed = false;
  const f = feedbackOf(s.feedback);
  if (f && !slide.feedback) { slide.feedback = f; changed = true; }
  const secs = Number(s.timeLimit);
  if (secs > 0 && !slide.layers.some((l) => l.kind === 'timer')) {
    const head = slide.layers.find((l) => l.kind === 'text' && l.box && /^(Heading|Hero|Title)$/i.test(l.name) && !l.params.hfSlot);
    const row = head?.box ? { ...head.box } : undefined;
    const clock = gameClock(st, Math.max(0.5, Math.round((secs / 60) * 2) / 2), row);
    if (head?.box && clock.box && head.box.x + head.box.w > clock.box.x - 48) head.box.w = Math.max(120, clock.box.x - 48 - head.box.x);
    slide.layers.push(clock);
    changed = true;
  }
  return changed;
}

/** A lab copy made before converted slides kept their feedback and timers, given them from its
 *  SlideForge lesson: each lab slide matched to its source by `sourceSlideId`, or, for a copy older
 *  than that, in order when the counts agree. How many slides took something. */
export function carryDeckLive(deck: Deck, source: SFSlide[], paletteId = 'nul', set?: string): number {
  const { on } = kit(paletteId, set);
  const byId = new Map(source.filter((s) => s.id).map((s) => [s.id as string, s]));
  let pairs: [Slide, SFSlide][] = [];
  if (deck.slides.some((s) => s.sourceSlideId)) {
    for (const s of deck.slides) { const src = s.sourceSlideId ? byId.get(s.sourceSlideId) : undefined; if (src) pairs.push([s, src]); }
  } else {
    const built = source.filter((s) => convertsSlide(s));
    if (built.length === deck.slides.length) pairs = deck.slides.map((s, i) => [s, built[i]] as [Slide, SFSlide]);
  }
  let n = 0;
  for (const [slide, s] of pairs) {
    const g: Ground = slide.ground === 'quiet' || slide.ground === 'loud' ? slide.ground : 'working';
    if (carryLive(s, slide, on(g))) n++;
  }
  return n;
}

/** Whether the lab can build this SlideForge slide. What it cannot (activities) stays SlideForge's. A game slide
 *  it can build when its game came with the lesson, compiled (`games`), and makes lab slides: a game the lab
 *  has no copy of then means its author deleted it, as for any other slide (M13). */
let probe: ReturnType<typeof kit> | null = null;
export function convertsSlide(s: SFSlide, games?: SFDeck['games']): boolean {
  probe ??= kit('nul');
  const img = (p?: string) => p ?? '';
  const g = s.type === 'game' && s.gameId ? games?.[s.gameId] : undefined;
  try {
    if (s.type === 'game') return !!g && buildGame(s, g, probe, img).length > 0;
    return s.type === 'quiz' ? leftoverQuizzes([s], probe.on('working'), img).has(s) : !!convert(s, probe.on, img, '');
  } catch { return false; }
}

/** SlideForge's video slide is a clip to watch: its sound on, once through, and playing as the slide
 *  arrives unless the slide says not to (engine/raster.ts showMedia). A slide set to loop or to start
 *  muted keeps that: a silent demonstration (a GIF made into a clip) plays round and round. */
function videoSound(s: SFSlide) {
  const v = s as { videoAutoplay?: boolean; videoLoop?: boolean; videoMuted?: boolean };
  return { muted: v.videoMuted === true, autoplay: v.videoAutoplay !== false, loop: v.videoLoop === true };
}
/** "No caption": the clip fills the slide with nothing over it, as a bare picture does. */
function bareVideo(slide: Slide) {
  slide.layers = slide.layers.filter((l) => !['Caption band', 'Caption', 'Caption credit'].includes(l.name));
  const pic = slide.layers.find((l) => l.kind === 'image' && l.name === 'Picture');
  if (pic) pic.params.capStyle = 'none';
}
/** A lab copy made before video slides kept their sound (version 12): each clip that came from a
 *  SlideForge video slide and was never set either way gets it, and a "no caption" slide loses its band. */
export function carryDeckVideo(deck: Deck, source: SFSlide[]): number {
  const byId = new Map(source.filter((s) => s.id).map((s) => [s.id, s] as const));
  let n = 0;
  for (const sl of deck.slides) {
    const s = sl.sourceSlideId ? byId.get(sl.sourceSlideId) : undefined;
    if (!s || s.type !== 'video') continue;
    let changed = false;
    for (const l of sl.layers) if (l.kind === 'video' && l.params.muted === undefined && !videoEmbed(l.params)) { Object.assign(l.params, videoSound(s)); changed = true; }
    if (changed && s.design?.capStyle === 'none') bareVideo(sl);
    if (changed) n++;
  }
  return n;
}

/** The converter's version, kept on each lab copy as `carried`. 1: slides keep their feedback and
 *  timers. 2: experiments are built. 3: the theme's artwork is on the slides. 4: games are built. 5: the artwork follows the author's poses, with NU London's progress rail. 6: a statement's line fits its frame, and AI Awareness Day 2026 wears its badge, hashtag, slide labels and type. 7: a slide hidden in SlideForge is hidden in the lab. 8: AI Awareness Day 2027 wears its frame (strand, lockup, campaign line, page number) and its labels over the words. 9: AI Awareness Day 2027's compositions are built as its design draws them. 10: its takeaways are the lab's numbered block, its ballot the lab's choice block. A copy made at an older version is brought up to date when it
 *  next opens (embed.ts), taking only what that version could not build. 11: Week 3's perception
 *  demonstration gets its own preset key, leaving `channels` to the older marks demonstration. 12: a
 *  video slide's clip keeps its sound and plays as the slide arrives; with no caption, nothing covers it.
 *  13: a live figure gets a stand-in, a picture of its last step; the show still plays the figure.
 *  14: the infographics that take a claim apart are built: claim & source, then / now / next, the
 *  iceberg and the spectrum. 15: a live figure's stand-in carries the figure itself (slide.figure).
 *  16 (M13): SlideForge's last slide types are built: motion specimens, quiz slides left in a lesson,
 *  explanations, results, spot the fake and blank slides. */
export const CARRIED = 16;

/** Upgrade saved layer names and the Week 3 preset without changing authored data or states. */
export function carryDeckExperimentPresets(deck: Deck): number {
  let changed = 0;
  for (const slide of deck.slides) for (const layer of slide.layers) {
    if (layer.kind !== 'experiment') continue;
    if (layer.name === 'Experiment') layer.name = 'Predict and compare';
    if (layer.params.preset !== 'channels') continue;
    if (experimentPreset(layer.params) !== 'perception') continue;
    layer.params.preset = 'perception';
    changed++;
  }
  return changed;
}

/** A SlideForge figure slide's live figure, whole: what the show needs to play it. */
export function figureOf(s: SFSlide): LiveFigure {
  const f = s as SFSlide & Partial<LiveFigure>;
  const out: LiveFigure = { figure: String(f.figure ?? '') };
  for (const k of ['figureData', 'figureSteps', 'title', 'figureGround', 'figureEyebrow', 'figureCredit', 'figureAlt', 'figureStory', 'figureWhy', 'figureCaptionTop'] as const) {
    if (f[k] !== undefined) (out as unknown as Record<string, unknown>)[k] = structuredClone(f[k]);
  }
  return out;
}

/** A lab copy made before version 15 kept only a figure's picture; the show took the figure from the
 *  SlideForge lesson. Each stand-in gets its figure from that lesson: by the slide it came from, or,
 *  when the lesson's slide ids have changed since (a lesson rebuilt and filed again), by its title,
 *  and last by place among the figures still to find. A stand-in that finds none keeps the picture. */
export function carryDeckFigures(deck: Deck, source: SFSlide[]): number {
  const figures = source.filter((s) => s.type === 'figure' && (s as { figure?: unknown }).figure);
  const left = new Set(figures);
  const take = (s: SFSlide | undefined) => (s && left.delete(s) ? s : undefined);
  // The figure each stand-in shows, from its name: `Live figure · ${title}`, after any page number.
  const titleOf = (name?: string) => (name ?? '').replace(/^\s*\d+\s*·\s*/, '').replace(/^Live figure\s*·\s*/, '').trim();
  const wanting = deck.slides.filter((sl) => sl.liveFigure && !sl.figure?.figure);
  if (!wanting.length) return 0;
  // Stand-ins that already carry their figure have theirs: it is not another's to take.
  for (const sl of deck.slides) if (sl.liveFigure && sl.figure?.figure) take(figures.find((s) => s.id && s.id === sl.sourceSlideId));
  const found = new Map<Slide, SFSlide>();
  for (const sl of wanting) { const s = take(figures.find((f) => left.has(f) && f.id && f.id === sl.sourceSlideId)); if (s) found.set(sl, s); }
  for (const sl of wanting) {
    if (found.has(sl)) continue;
    const t = titleOf(sl.name);
    const s = t ? take(figures.find((f) => left.has(f) && (f.title ?? '').trim() === t)) : undefined;
    if (s) found.set(sl, s);
  }
  const rest = wanting.filter((sl) => !found.has(sl));
  if (rest.length && rest.length === left.size) { const order = [...left]; rest.forEach((sl, i) => found.set(sl, take(order[i])!)); }
  for (const [sl, s] of found) {
    sl.figure = figureOf(s);
    if (s.id) sl.sourceSlideId = s.id;
  }
  return found.size;
}

/** The SlideForge slide types each version of the converter first built. A lab copy made before a
 *  version gets those slides when it next opens. Only those: a slide the lab could already build is
 *  missing from a copy because its author deleted it, and it stays deleted. */
const FIRST_BUILT: Record<number, string[]> = { 2: ['experiment'], 4: ['game'], 13: ['figure'], 14: ['sourcecheck', 'shift', 'iceberg', 'spectrum'], 16: ['motion', 'quiz', 'explain', 'results', 'spotfake', 'blank'] };

type Kit = ReturnType<typeof kit>;

/** One SlideForge slide as the lab slide a fresh conversion makes of it, or null for what the lab leaves out. */
export function buildSlide(s: SFSlide, k: Kit, img: (p?: string) => string, art?: ArtContext): Slide | null {
  // AI Awareness Day 2027's compositions are built as the design draws them (aiad27.ts).
  const out = art && builds27(art.theme, s) ? aiad27Slide(s, art.theme) : convert(s, k.on, img, k.guide.marks[1]?.src ?? k.guide.marks[0]?.src ?? '', art?.theme);
  if (!out) return null;
  const notes = [s.notes ?? '', out.note ? `LAB — ${out.note}` : ''].filter(Boolean).join('\n\n');
  const made = k.put(out.slide, out.ground, notes);
  if (s.id) made.sourceSlideId = s.id;
  if (s.type === 'figure' && !isNativeFigure(s)) { made.liveFigure = true; made.figure = figureOf(s); made.name = `Live figure · ${s.title ?? ''}`.trim(); }
  // A slide SlideForge keeps out of the show stays out of it: a teacher's preparation is not for the wall.
  if (s.hidden) made.hidden = true;
  carryLive(s, made, k.on(out.ground));
  if (art) addThemeArt(made, s, art, img);
  return made;
}

/** A lesson's game slide as the lab's game: built by the same code as the lab's own games
 *  (designs/formats.ts gameSlides), so each question carries what the live room plays it by
 *  (src/deck/labshow.js) and is answered on the slide after. SlideForge plays a game without its
 *  cover when its intro and How to play are off, as the Checks in a lecture are; so does the lab.
 *  Every slide is filed under the game's SlideForge slide, and the first carries its notes. */
function buildGame(s: SFSlide, g: LessonGame, k: Kit, img: (p?: string) => string, art?: ArtContext): Slide[] {
  // A question's picture is an address as SlideForge wrote it: made to work here, as a slide's is.
  const pictured: LessonGame = { ...g, slides: g.slides.map((q) => (q.image ? { ...q, image: img(q.image) } : q)) };
  return filed(s, gameSlides(pictured, k.on('working')).filter((x) => g.cover || x.game?.role !== 'cover'), img, art);
}
/** A game's slides filed under the SlideForge slide they came from: hidden with it, the first carrying its notes. */
function filed(s: SFSlide, slides: Slide[], img: (p?: string) => string, art?: ArtContext): Slide[] {
  slides.forEach((x, i) => {
    if (s.id) x.sourceSlideId = s.id;
    if (s.hidden) x.hidden = true;
    if (i === 0 && s.notes) x.notes = [s.notes, x.notes ?? ''].filter(Boolean).join('\n\n');
    // The theme's artwork, as on SlideForge's quiz slides (UK Black Tech's waves, AI Awareness's rule).
    if (art) addThemeArt(x, { type: 'quiz' }, art, img);
  });
  return slides;
}

/** What a slide's lab slides take from the rest of its lesson: the lab's game of its leftover questions (fromQuiz.ts). */
interface Lesson { source: SFSlide[]; quizzes: Map<SFSlide, Slide[]> }

/** One SlideForge slide as lab slides: one for most, a game's question and answer (and its cover)
 *  for a game the lesson brought compiled, none for what the lab leaves out. */
function buildSlides(s: SFSlide, k: Kit, img: (p?: string) => string, art: ArtContext | undefined, games: SFDeck['games'], lesson?: Lesson): Slide[] {
  const g = s.type === 'game' && s.gameId ? games?.[s.gameId] : undefined;
  if (g) return buildGame(s, g, k, img, art);
  // A quiz slide left in the lesson: its question and answer in the lesson's game of them (fromQuiz.ts).
  if (s.type === 'quiz') return filed(s, lesson?.quizzes.get(s) ?? [], img, art);
  const one = buildSlide(s, k, img, art);
  // A results slide is the scores of the questions before it, when the lab made a game of them.
  const scores = one && s.type === 'results' && lesson ? scoresFor(s, lesson.source) : null;
  if (one && scores) one.game = { ...scores, role: 'end', settings: {} };
  return one ? [one] : [];
}

/** AI Awareness Day 2027's page number, bottom right on every slide but the cover ("2 / 7"): the
 *  deck's own footer, so it follows the slides as they move. The rest of its frame is the theme's
 *  artwork (themeArt.ts). */
export function pageNumbers(d: Deck): Deck {
  if (d.headerFooter?.enabled) return d;
  d.headerFooter = { enabled: true, hideOnCover: true, slots: { 'footer-right': { kind: 'pages' } } };
  syncHeaderFooter(d);
  return d;
}

/** A lab copy of an AI Awareness Day 2027 lesson made before version 9: each slide from a composition
 *  aiad27.ts builds is built again, in its place, keeping its id and whether it is hidden. Slides the
 *  author added, and the takeaways, stay as they are. How many. */
export function carryDeck27(deck: Deck, source: SFSlide[], from: ArtSource, paletteId: string, set?: string): number {
  if (!from.theme.startsWith('aiad27')) return 0;
  const k = kit(paletteId, set);
  const byId = new Map(source.map((s, i) => [s.id, i] as const));
  let n = 0;
  deck.slides = deck.slides.map((old) => {
    const i = old.sourceSlideId ? byId.get(old.sourceSlideId) : undefined;
    if (i === undefined || !builds27(from.theme, source[i])) return old;
    const made = buildSlide(source[i], k, (p) => p ?? '', { theme: from.theme, index: i, deckTitle: from.title, total: source.length, slides: source });
    if (!made) return old;
    n++;
    return Object.assign(made, { id: old.id, name: old.name, hidden: old.hidden, notes: old.notes, transition: old.transition });
  });
  if (n && deck.headerFooter?.enabled) syncHeaderFooter(deck);
  return n;
}

/** A lab copy made before version 7 showed every slide, the ones SlideForge keeps out of the show too:
 *  each slide from a hidden one is hidden. A slide shown in SlideForge is left as it is. How many. */
export function carryDeckHidden(deck: Deck, source: SFSlide[]): number {
  const hidden = new Set(source.filter((s) => s.hidden && s.id).map((s) => s.id));
  let n = 0;
  for (const sl of deck.slides) if (sl.sourceSlideId && hidden.has(sl.sourceSlideId) && !sl.hidden) { sl.hidden = true; n++; }
  return n;
}

/** The lesson a lab copy came from, for its artwork: its theme and name. */
export interface ArtSource { theme: string; title: string }

/** A lab copy made before the converter drew themes' artwork, given it: each slide that came from the
 *  lesson and has none gets its theme's, for its type and its place in the lesson. Only the pieces
 *  drawn for the ground the slide is on. How many slides took some. */
export function carryDeckArt(deck: Deck, source: SFSlide[], from: ArtSource): number {
  const at = new Map(source.map((s, i) => [s.id, i] as const));
  let n = 0;
  for (const slide of deck.slides) {
    const i = slide.sourceSlideId ? at.get(slide.sourceSlideId) : undefined;
    if (i === undefined) continue;
    if (addThemeArt(slide, source[i], { theme: from.theme, index: i, deckTitle: from.title, total: source.length, slides: source }, (p) => p ?? '')) n++;
  }
  return n;
}

/** SlideForge's frame for a converted NU London lesson (css/northeastern.css): the logo top right and
 *  the page number bottom right, nothing else; off on the covers, which carry their own logo. */
function lessonFrame(d: Deck, logo: string): Deck {
  d.headerFooter = { enabled: true, hideOnCover: true, slots: { 'header-right': { kind: 'logo', src: logo }, 'footer-right': { kind: 'pages' } } };
  syncHeaderFooter(d);
  return d;
}

/** A lab copy made at converter version `from`, given the slides later versions build: each one built
 *  as a fresh conversion would, and put after the lab slide of the SlideForge slide before it. Needs
 *  the copy's slides to know their source (`sourceSlideId`); an older copy is left as it is. How many
 *  slides came in. */
export function carryDeckMissing(deck: Deck, source: SFSlide[], paletteId = 'nul', from = 1, set?: string, art?: ArtSource, games?: SFDeck['games']): number {
  const types = new Set(Object.entries(FIRST_BUILT).filter(([v]) => Number(v) > from).flatMap(([, t]) => t));
  if (!types.size || !deck.slides.some((s) => s.sourceSlideId)) return 0;
  const have = new Set(deck.slides.map((s) => s.sourceSlideId).filter(Boolean));
  const k = kit(paletteId, set);
  const img = (p?: string) => p ?? '';
  const lesson = { source, quizzes: types.has('quiz') ? leftoverQuizzes(source, k.on('working'), img) : new Map<SFSlide, Slide[]>() };
  let n = 0;
  // Where the next slide goes: after the lab slide of the last source slide the copy has, or first.
  let at = 0;
  for (const s of source) {
    if (s.id && have.has(s.id)) {
      // After the last of its slides: a game is several.
      const i = deck.slides.map((x) => x.sourceSlideId).lastIndexOf(s.id);
      if (i >= 0) at = i + 1;
      continue;
    }
    if (!s.id || !types.has(s.type)) continue;
    const made = buildSlides(s, k, img, art && { theme: art.theme, index: source.indexOf(s), deckTitle: art.title, total: source.length, slides: source }, games, lesson);
    if (!made.length) continue;
    deck.slides.splice(at, 0, ...made.map((x, j) => finishSlide(x, at + j)));
    have.add(s.id);
    at += made.length;
    n += made.length;
  }
  // The deck's header and footer onto the new slides, as framing a fresh conversion puts them.
  if (n && deck.headerFooter?.enabled) syncHeaderFooter(deck);
  return n;
}

/** A SlideForge deck, built in the lab in a palette (NU London's for the Northeastern theme). */
export function deckFromSlideForge(data: SFDeck, paletteId = 'nul', opts: { frame?: boolean; games?: string; set?: string } = {}): Deck {
  const k = kit(paletteId, opts.set);
  const img = (p?: string) => (p && data.images[p]) || '';
  const slides: Slide[] = [];
  let skipped = 0;
  const lesson = { source: data.slides, quizzes: leftoverQuizzes(data.slides, k.on('working'), img) };
  data.slides.forEach((s, index) => {
    const made = buildSlides(s, k, img, { theme: data.theme, index, deckTitle: data.title, total: data.slides.length, slides: data.slides }, data.games, lesson);
    if (made.length) slides.push(...made); else skipped++;
  });
  const deck: Deck = { carried: CARRIED, id: uid(), title: `${data.title}${skipped ? (opts.games ?? ` (without its ${skipped} games)`) : ''}`, width: 1920, height: 1080, version: DECK_VERSION, theme: 'guide', styleGuide: k.guide, slides: finish(slides) };
  if (data.theme?.startsWith('aiad27')) return pageNumbers(deck);
  if (opts.frame === false) return deck;
  // A NU London lesson wears SlideForge's frame; the lab's own NU decks keep theirs.
  return data.theme.startsWith('northeastern') ? lessonFrame(deck, k.guide.marks[0]?.src ?? '') : framed(deck, k.guide.marks[0]?.src ?? '', 'Northeastern University London');
}

/** One of the Slide designs: a SlideForge slide with a special feature, built natively in the lab. */
export interface SlideDesign { id: string; name: string; group: string; blurb: string; slide: Slide }

const DESIGN_GROUPS: [string, (s: SFSlide) => boolean][] = [
  ['Pictures that move', (s) => ['explore', 'gallery', 'beforeafter', 'video'].includes(s.type) || (s.type === 'image' && !!String(s.body ?? '').trim())],
  ['Things the room drives', (s) => s.type === 'simulation'],
  ['Charts', (s) => s.type === 'chart'],
  ['Structures', (s) => ['mindmap', 'orgchart', 'timeline', 'funnel', 'journey'].includes(s.type)],
];

/**
 * The Slide designs: every slide in the Layout bank whose point is a feature — a picture explored,
 * flipped, piled or wiped; a model the room drives; each chart idiom; the structures — built by the
 * same converter as the bank, in the style given, its SlideForge notes kept as speaker notes.
 */
export function slideDesigns(data: SFDeck, st: LayoutStyle): SlideDesign[] {
  const img = (p?: string) => (p && data.images[p]) || '';
  const out: SlideDesign[] = [];
  data.slides.forEach((s, i) => {
    const group = DESIGN_GROUPS.find(([, is]) => is(s))?.[0];
    if (!group) return;
    const made = convert(s, () => st, img, '');
    if (!made) return;
    const note = String(s.notes ?? '');
    made.slide.notes = note;
    const name = String(s.title ?? s.type).replace(/^Chart\s*[·—-]\s*/, '').replace(/^\w/, (c) => c.toUpperCase());
    const blurb = (note.split('\n')[0] ?? '').replace(/^[A-Z /&-]+ — /, '').slice(0, 220);
    out.push({ id: `${s.type}-${i}`, name, group, blurb, slide: made.slide });
  });
  return out;
}
export const SLIDE_DESIGN_GROUPS = DESIGN_GROUPS.map(([g]) => g);

/** A picture's width over height, read from the PNG or JPEG header in its data address, so a slide can
 *  fit its frame to the picture without waiting for it to load. 16:9 when it can't be read. */
export function aspectOf(src: string): number {
  const b64 = src.split(',')[1];
  if (!b64) return 16 / 9;
  const bin = atob(b64.slice(0, 80000));
  const at = (i: number) => bin.charCodeAt(i);
  // SVG: its viewBox, or its width and height.
  if (/^\s*(<\?xml|<svg)/.test(bin)) {
    const vb = bin.match(/viewBox=["']\s*[-\d.]+[ ,]+[-\d.]+[ ,]+([\d.]+)[ ,]+([\d.]+)/);
    if (vb && +vb[2] > 0) return +vb[1] / +vb[2];
    const wh = bin.match(/<svg[^>]*\swidth=["']([\d.]+)[^>]*\sheight=["']([\d.]+)/);
    if (wh && +wh[2] > 0) return +wh[1] / +wh[2];
    return 16 / 9;
  }
  if (bin.startsWith('\x89PNG')) return ((at(16) << 24) | (at(17) << 16) | (at(18) << 8) | at(19)) / ((at(20) << 24) | (at(21) << 16) | (at(22) << 8) | at(23));
  if (at(0) === 0xff && at(1) === 0xd8) {
    for (let i = 2; i < bin.length - 9;) {
      if (at(i) !== 0xff) { i++; continue; }
      const m = at(i + 1), len = (at(i + 2) << 8) | at(i + 3);
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return ((at(i + 7) << 8) | at(i + 8)) / ((at(i + 5) << 8) | at(i + 6));
      i += 2 + len;
    }
  }
  return 16 / 9;
}
