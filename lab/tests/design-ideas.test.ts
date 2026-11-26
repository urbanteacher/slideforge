// Design ideas (ui/panels/slideIdeas.ts): the slide in its own words in the layouts that fit it. Every idea keeps
// every word and picture, leaves no sample words behind, and differs from the layout the slide has. A stand-in
// canvas measures words.
import { test } from 'node:test';
import assert from 'node:assert/strict';
const g = globalThis as unknown as { OffscreenCanvas?: unknown };
const ctx = { font: '40px Inter', measureText(t: string) { const px = Number(/(\d+(?:\.\d+)?)px/.exec(this.font)?.[1] ?? 40); return { width: t.length * px * 0.5, actualBoundingBoxAscent: px * 0.8, actualBoundingBoxDescent: px * 0.2, fontBoundingBoxAscent: px * 0.9, fontBoundingBoxDescent: px * 0.25 }; } };
g.OffscreenCanvas ??= class { getContext() { return ctx; } };
import '../src/kinds';
import { DEFAULT_THEME, LAYOUTS, bulletsSlide, keywordsSlide } from '../src/layouts';
import { designIdeas } from '../src/ui/panels/slideIdeas';
import type { Slide } from '../src/core';

const deck = { width: 1920, height: 1080, slides: [] as Slide[] };
const said = (s: Slide) => s.layers.filter((l) => l.kind === 'text').map((l) => String(l.params.text)).join('\n');
const samples = new Set(LAYOUTS.flatMap((l) => l.make(DEFAULT_THEME).layers.filter((x) => x.kind === 'text').map((x) => String(x.params.text).trim())).filter((t) => t.length > 2));

test('a list slide gets ideas that keep every point and invent nothing', () => {
  const points = ['Axes start at zero', 'Scale is honest', 'Colour means something'];
  const old = bulletsSlide(DEFAULT_THEME, 'Why charts mislead', points);
  old.name = 'Bullets';
  const ideas = designIdeas(old, DEFAULT_THEME, deck);
  assert.ok(ideas.length >= 3, `only ${ideas.map((i) => i.layout.name).join(', ')}`);
  for (const i of ideas) {
    assert.notEqual(i.layout.name, 'Bullets', 'not the layout it has');
    const text = said(i.slide);
    for (const p of ['Why charts mislead', ...points]) assert.ok(text.includes(p), `${i.layout.name} lost “${p}”`);
    assert.equal(i.slide.notes, old.notes, `${i.layout.name} sent words to the notes`);
    for (const l of i.slide.layers) if (l.kind === 'text') assert.ok(!samples.has(String(l.params.text).trim()) || [old, ...[]].some((o) => said(o).includes(String(l.params.text).trim())), `${i.layout.name} kept sample words “${l.params.text}”`);
  }
  const groups = new Map<string, number>();
  for (const i of ideas) groups.set(i.layout.group, (groups.get(i.layout.group) ?? 0) + 1);
  assert.ok([...groups.values()].every((n) => n <= 2), 'at most two from a group');
});

test('nothing is offered for a game or a slide with no words', () => {
  const game = { ...bulletsSlide(DEFAULT_THEME, 'Quiz', ['a']), game: { style: 'quiz' } } as unknown as Slide;
  assert.deepEqual(designIdeas(game, DEFAULT_THEME, deck), []);
  const empty = { ...bulletsSlide(DEFAULT_THEME, 'x', ['y']), layers: [] } as Slide;
  assert.deepEqual(designIdeas(empty, DEFAULT_THEME, deck), []);
});

test('the slide keeps its ground in every idea', () => {
  const old = bulletsSlide(DEFAULT_THEME, 'On the loud ground', ['One point', 'Another point']);
  const loud = DEFAULT_THEME.grounds?.find((x) => x.id !== 'working');
  if (!loud) return;
  old.ground = loud.id;
  const d = { ...deck, theme: DEFAULT_THEME.id };
  for (const i of designIdeas(old, DEFAULT_THEME, d)) assert.equal(i.slide.ground, loud.id, i.layout.name);
});

test('a layout of repeated items is built for the slide\'s own count: three points, three cards', () => {
  const old = bulletsSlide(DEFAULT_THEME, 'Three habits', ['Read the axis', 'Check the scale', 'Ask what is missing']);
  old.name = 'Bullets';
  const ideas = designIdeas(old, DEFAULT_THEME, deck, 40);
  const cards = ideas.find((i) => i.layout.id === 'cards');
  assert.ok(cards, `cards offered among ${ideas.map((i) => i.layout.name).join(', ')}`);
  const text = cards!.slide.layers.filter((l) => l.kind === 'text').map((l) => String(l.params.text));
  assert.deepEqual(text.filter((t) => /^[0-9]$/.test(t)), ['1', '2', '3'], 'three numbered cards, no fourth');
});

test('terms keep their meanings: keywords become cards headed by each term', () => {
  const old = keywordsSlide(DEFAULT_THEME, 'Words we will use', [['Mean', 'Add them up and divide.'], ['Median', 'The middle value.'], ['Mode', 'The most common value.']]);
  const ideas = designIdeas(old, DEFAULT_THEME, deck, 40);
  const cards = ideas.find((i) => i.layout.id === 'cards');
  assert.ok(cards, `cards offered among ${ideas.map((i) => i.layout.name).join(', ')}`);
  const text = cards!.slide.layers.filter((l) => l.kind === 'text').map((l) => String(l.params.text));
  for (const [t, m] of [['Mean', 'Add them up and divide.'], ['Median', 'The middle value.'], ['Mode', 'The most common value.']]) assert.equal(text[text.indexOf(t) + 1], m, t);
});
