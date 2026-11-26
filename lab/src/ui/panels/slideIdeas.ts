// Design ideas: the slide on the canvas, already poured into other layouts, for the teacher to pick from (as
// PowerPoint's Designer offers). It is worked out by rules, not an AI: every layout in the catalogue is tried with
// the slide's own words and pictures (layouts/relayout.ts), and only those where everything finds a place, and no
// sample words are left over, are offered. A layout of repeated items (cards, columns, steps) is built with as many
// items as the slide has points, so three points make three cards. Nothing on the slide changes until one is picked.
import type { Deck, Layer, Slide } from '../../core';
import { LAYOUTS, cardsSlide, columnsSlide, journeySlide, keywordsSlide, layoutFor, mindmapSlide, railSlide, relayout, relayoutBlocked, setSlideGround, type LayoutDef, type LayoutStyle } from '../../layouts';

/** `lost`: lines sent to the notes and pictures with no place. `unfilled`: places left holding the layout's sample
 *  words. `emptyPictures`: picture places left to fill, which say so on the slide. */
export interface DesignIdea { layout: LayoutDef; slide: Slide; lost: number; unfilled: number; emptyPictures: number; crammed: number; foreign: number }

const words = (l: Layer) => l.kind === 'text' && typeof l.params.hfSlot !== 'string' && l.visible !== false && l.face !== 'back';
const textOf = (l: Layer) => (typeof l.params.text === 'string' ? l.params.text.trim() : '');
const lines = (l: Layer) => textOf(l).split('\n').filter((t) => t.trim()).length;
const isList = (l: Layer) => !!l.params.list && l.params.list !== 'none';
/** What a layout may hold to be an idea: words, pictures and the drawing round them. A chart, a timer, a table or a
 *  widget comes with sample figures or settings of its own, which the slide's words cannot fill. */
const PLAIN = new Set(['solid', 'text', 'image', 'shape', 'icon', 'line', 'connector']);

/** The layouts' heads of a point: a card's head, a term, a mind map's branch, a step, a point's heading. */
const HEAD_GROUPS = new Set(['card-heads', 'terms', 'branches', 'steps', 'points']);
const isHead = (l: Layer) => l.name === 'Heading' || l.params.cardPart === 'head' || HEAD_GROUPS.has(String(l.params.fitGroup ?? ''));
/** Numbers a layout draws itself (a column's 1, 2, 3) are not the slide's words. */
const isCounter = (l: Layer) => l.params.fitGroup === 'numbers' || /^\d{1,2}\.?$/.test(textOf(l));

/** The slide's words as a title and its points, a point's heading kept with it (a card's head, a term). */
export interface SlideWords { title: string; points: { head?: string; text: string }[] }

export function wordsOf(s: Slide): SlideWords {
  const body = s.layers.filter((l) => words(l) && textOf(l));
  const title = body.find((l) => l.params.fitGroup === 'title') ?? [...body].sort((a, b) => Number(b.params.size ?? 0) - Number(a.params.size ?? 0))[0];
  const points: SlideWords['points'] = [];
  let head: string | undefined;
  for (const l of body) {
    if (l === title || isCounter(l)) continue;
    if (isHead(l)) { if (head) points.push({ text: head }); head = textOf(l); continue; }
    const parts = isList(l) ? textOf(l).split('\n').map((t) => t.trim()).filter(Boolean) : [textOf(l)];
    parts.forEach((text, i) => { points.push(i === 0 && head ? { head, text } : { text }); });
    head = undefined;
  }
  if (head) points.push({ text: head });
  return { title: title ? textOf(title) : '', points };
}

type Built = (st: LayoutStyle, w: SlideWords) => ReturnType<LayoutDef['make']> | null;
const plain = (w: SlideWords) => w.points.map((p) => (p.head ? `${p.head}: ${p.text}` : p.text));
const numbered = (w: SlideWords) => w.points.map((p, i): [string, string] => [p.head ?? String(i + 1), p.text]);
const headed = (w: SlideWords) => w.points.every((p) => p.head);
const between = (w: SlideWords, lo: number, hi: number) => w.points.length >= lo && w.points.length <= hi;
/** Layouts of repeated items, built for the slide's own count of points: null when they do not suit it. */
const SIZED: Record<string, Built> = {
  cards: (st, w) => (between(w, 2, 4) ? cardsSlide(st, w.title, numbered(w)) : null),
  columns: (st, w) => (between(w, 2, 4) ? columnsSlide(st, w.title, plain(w)) : null),
  rail: (st, w) => (between(w, 2, 5) ? railSlide(st, w.title, plain(w)) : null),
  journey: (st, w) => (between(w, 3, 6) ? journeySlide(st, w.title, '', numbered(w)) : null),
  keywords: (st, w) => (between(w, 2, 6) && headed(w) ? keywordsSlide(st, w.title, numbered(w)) : null),
  mindmap: (st, w) => (between(w, 3, 6) && headed(w) ? mindmapSlide(st, w.title, numbered(w)) : null),
};

/** Layouts built from the slide's own points: their words are the slide's, so none of them is a sample. */
const OWN_WORDS = new WeakSet<LayoutDef>();

/** The catalogue as tried for this slide: a layout of repeated items made with the slide's own points. */
function candidates(old: Slide, theme: LayoutStyle): LayoutDef[] {
  const w = wordsOf(old);
  return LAYOUTS.map((l) => {
    const sized = SIZED[l.id];
    if (!sized) return l;
    const made = sized(theme, w);
    if (!made) return l;
    const own: LayoutDef = { ...l, make: (st: LayoutStyle) => (st === theme ? made : sized(st, w) ?? l.make(st)) };
    OWN_WORDS.add(own);
    return own;
  });
}

/** The layout as built for this slide, with the slide's ground kept, and what of the slide it fails to place. */
export function tryLayout(old: Slide, layout: LayoutDef, theme: LayoutStyle, deck: Pick<Deck, 'width' | 'height'>): DesignIdea {
  const fresh = layoutFor(layout, theme, deck);
  const { slide, leftover, picturesLeft } = relayout(old, fresh, deck.height);
  // On the slide's own ground (quiet, loud), as Change layout keeps it. The deck is read for its theme only.
  if (old.ground) setSlideGround({ ...deck, slides: [slide] } as Deck, slide.id, old.ground);
  // A place whose words are still the layout's sample words was not filled: the slide would say something the
  // teacher never wrote.
  const sample = new Map(OWN_WORDS.has(layout) ? [] : fresh.layers.filter(words).map((l) => [l.id, textOf(l)]));
  const unfilled = slide.layers.filter((l) => words(l) && sample.has(l.id) && textOf(l) && textOf(l) === sample.get(l.id)).length;
  const emptyPictures = slide.layers.filter((l) => l.kind === 'image' && !l.params.src).length;
  // Points run together into one place that is not a list (three points as a subtitle) read as one muddled line.
  const before = new Map(fresh.layers.map((l) => [l.id, l]));
  const crammed = slide.layers.filter((l) => words(l) && !isList(l) && before.has(l.id) && lines(l) > Math.max(1, lines(before.get(l.id)!))).length;
  const foreign = fresh.layers.filter((l) => !PLAIN.has(l.kind)).length;
  return { layout, slide, lost: leftover.length + picturesLeft, unfilled, emptyPictures, crammed, foreign };
}

/**
 * Up to `n` layouts for this slide, best first, at most two from any one group of the catalogue so the ideas differ.
 * Only ideas that lose nothing and invent nothing are offered: no words sent to the notes, no picture without a place,
 * no place left with the layout's sample words, no points run into one line, and no chart or timer with sample
 * figures of its own. Fewest empty picture places first. The layout the
 * slide already has (by its name) is left out. Empty for a game, an activity or anything else Change layout refuses.
 */
export function designIdeas(old: Slide, theme: LayoutStyle, deck: Pick<Deck, 'width' | 'height'> & Partial<Deck>, n = 6): DesignIdea[] {
  if (relayoutBlocked(old)) return [];
  if (!old.layers.some((l) => words(l) && textOf(l))) return [];
  const tried = candidates(old, theme).filter((l) => l.name !== old.name).map((l) => {
    try { return tryLayout(old, l, theme, deck); } catch { return null; }
  }).filter((x): x is DesignIdea => !!x && !x.lost && !x.unfilled && !x.crammed && !x.foreign);
  tried.sort((a, b) => a.emptyPictures - b.emptyPictures);
  const out: DesignIdea[] = [];
  const per = new Map<string, number>();
  for (const idea of tried) {
    const g = idea.layout.group;
    if ((per.get(g) ?? 0) >= 2) continue;
    per.set(g, (per.get(g) ?? 0) + 1);
    out.push(idea);
    if (out.length >= n) break;
  }
  return out;
}
