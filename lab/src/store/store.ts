import { produce } from 'immer';
import { create } from 'zustand';
import { contentHeight, shrinks, kind } from '../engine';
import { pinTheme, reflowCards, themeOf, themeSlide } from '../layouts';
import { syncConnectors, syncSlideConnectors, upgradeDeck, blankSlide, cloneLayer, cloneSlide, createLayer, demoDeck, hasFlagshipFrame, hasFlagshipTextImage, newSlideWithFrame, syncFrameCounters, type Deck, type Layer, type Slide } from '../core';
import { repairGames } from '../designs';

export type LeftTab = 'layers' | 'add';
export type InspectorTab = 'figure' | 'design' | 'picture' | 'video' | 'special' | 'animate' | 'interact' | 'engage';

/** SlideForge's three studios, as views of the lesson open in the lab. */
export type LabView = 'lesson' | 'quiz' | 'activities' | 'nodes';
/** Whether a slide belongs to a view: every slide to the lesson, a game's to the Quiz studio, an activity's to Activities. */
export const inView = (s: Slide, view: LabView) => view === 'lesson' || (view === 'quiz' ? !!s.game && !s.nodes : view === 'nodes' ? !!s.nodes : !!s.activity && !s.game);

interface State {
  deck: Deck;
  slideId: string;
  selectedId: string | null;
  leftTab: LeftTab;
  inspectorTab: InspectorTab;
  zoom: number | 'fit';
  fitZoom: number;
  past: Deck[];
  future: Deck[];
  lastMerge: { key: string; t: number } | null;
  saveState: 'saved' | 'saving' | 'unsaved';
  /** The open deck was saved by a newer studio (core/version.ts): its version, or null. Said above the inspector. */
  /** Set while the open deck was saved by a newer studio (its version, NaN when unreadable): it is not saved here. */
  deckTooNew: number | null;
  playToken: number;
  /** The timeline under the canvas is open (the canvas bar's timeline button). Remembered in this browser. */
  timelineOpen: boolean;
  /** Where the timeline's playhead is, on the slide's clock (s): the canvas shows that moment. Null is
   *  the built slide, as the canvas shows it for editing. */
  scrub: number | null;
  /** Seconds a build step is held before the next is clicked, on the timeline and in the video. */
  hold: number;
  /** Export → Video is open: for the deck, or for the slide on the canvas. */
  videoOpen: 'deck' | 'slide' | null;
  editingTextId: string | null;
  /** A layer inside a group that was double-clicked into: it is selected on its own, not with its group. */
  partId: string | null;
  galleryOpen: boolean;
  /** What a click in the Gallery does: add a slide after this one, or give this slide that layout (Change layout). */
  galleryMode: 'insert' | 'change';
  /** The slide panel shows Design ideas: this slide in the layouts that fit it (ui/panels/DesignIdeas.tsx). */
  designIdeas: boolean;
  /** Block view: every slide at once, to rearrange them (⌘G, or the grid on the canvas bar). */
  sorterOpen: boolean;
  /** The right-hand panel folded away, so the canvas has the width (the canvas bar's panel button). Remembered in this browser. */
  panelHidden: boolean;
  /** The left-hand panel folded away the same way (⌘⌥1, or the canvas bar's left button). Remembered in this browser. */
  leftHidden: boolean;
  /** The slide whose back (its Flip to facts face) the canvas shows, to edit it there; null for the fronts. */
  backOf: string | null;
  /** Which of SlideForge's studios the lab is: the Lesson studio (every slide), the Quiz studio (the
   *  lesson's games) or Activities (its activities). One lesson, three views of it. */
  view: LabView;
  /** Engage's list of games and activities to add is open (the canvas bar's + Game opens it). */
  galleryTab: 'layouts' | 'designs';
  clipboard: Layer | null;
  toast: string | null;

  mutate: (recipe: (d: Deck) => void, merge?: string) => void;
  undo: () => void;
  redo: () => void;
  loadDeck: (d: Deck) => void;
  set: (p: Partial<State>) => void;
  selectSlide: (id: string) => void;
  selectLayer: (id: string | null) => void;
  addLayer: (kindId: string, init?: Partial<Layer>) => string;
  insertLayer: (layer: Layer) => void;
  updateLayer: (id: string, recipe: (l: Layer) => void, merge?: string) => void;
  deleteLayer: (id: string) => void;
  duplicateLayer: (id: string) => void;
  moveLayer: (id: string, toIndex: number) => void;
  addSlide: (slide?: Slide) => void;
  duplicateSlide: (id: string) => void;
  deleteSlide: (id: string) => void;
  moveSlide: (id: string, toIndex: number) => void;
  updateSlide: (recipe: (s: Slide) => void, merge?: string) => void;
  showToast: (msg: string) => void;
}

const HISTORY = 120;

export function slideOf(s: Pick<State, 'deck' | 'slideId'>): Slide {
  return s.deck.slides.find((x) => x.id === s.slideId) ?? s.deck.slides[0];
}
export function layerOf(s: Pick<State, 'deck' | 'slideId' | 'selectedId'>): Layer | null {
  if (!s.selectedId) return null;
  return slideOf(s).layers.find((l) => l.id === s.selectedId) ?? null;
}

const isFinish = (l: Layer) => { const k = kind(l.kind); return !k.content && k.category !== 'generate'; };

function refitText(l: Layer) {
  const h = l.box ? contentHeight(l, l.box.w) : null;
  if (h !== null) l.box!.h = h;
}

const initial = demoDeck();
let toastTimer = 0;

/** A blank slide in the deck's theme, so a Cinematic deck's new slide is Cinematic too. */
function themedBlank(d: Deck): Slide {
  const s = blankSlide();
  const st = themeOf(d);
  if (st) themeSlide(s, st, d.width);
  return s;
}

export const useStore = create<State>((set, get) => ({
  deck: initial,
  slideId: initial.slides[0].id,
  selectedId: null,
  leftTab: 'layers',
  inspectorTab: 'design',
  zoom: 'fit',
  fitZoom: 0.5,
  past: [],
  future: [],
  lastMerge: null,
  saveState: 'saved',
  deckTooNew: null,
  backOf: null,
  view: 'lesson',
  playToken: 0,
  timelineOpen: (() => { try { return localStorage.getItem('sf-lab-timeline') === 'open'; } catch { return false; } })(),
  scrub: null,
  hold: 1.5,
  videoOpen: null,
  editingTextId: null,
  partId: null,
  galleryOpen: false,
  galleryMode: 'insert',
  designIdeas: false,
  sorterOpen: false,
  panelHidden: (() => { try { return localStorage.getItem('sf-lab-panel') === 'hidden'; } catch { return false; } })(),
  leftHidden: (() => { try { return localStorage.getItem('sf-lab-left') === 'hidden'; } catch { return false; } })(),
  galleryTab: 'layouts',
  clipboard: null,
  toast: null,

  set: (p) => set(p),

  mutate: (recipe, merge) => {
    const { deck, past, lastMerge } = get();
    // Connectors follow the layers they join, in the same change, so undo takes them back too (core/connectors.ts):
    // only on the slides this change touched that have one, rather than walking every slide of the deck through
    // immer's drafts on every drag step.
    const changed = produce(deck, recipe);
    if (changed === deck) return;
    const next = syncChangedConnectors(deck, changed);
    const now = performance.now();
    const coalesce = merge && lastMerge && lastMerge.key === merge && now - lastMerge.t < 1200;
    set({
      deck: next,
      past: coalesce ? past : [...past.slice(-HISTORY + 1), deck],
      future: [],
      lastMerge: merge ? { key: merge, t: now } : null,
      saveState: 'unsaved',
    });
  },

  undo: () => {
    const { past, deck, future, slideId } = get();
    if (!past.length) return;
    const prev = past[past.length - 1];
    set({
      deck: prev, past: past.slice(0, -1), future: [deck, ...future], lastMerge: null, saveState: 'unsaved',
      slideId: prev.slides.some((s) => s.id === slideId) ? slideId : prev.slides[0].id,
    });
  },

  redo: () => {
    const { past, deck, future, slideId } = get();
    if (!future.length) return;
    const nxt = future[0];
    set({
      deck: nxt, past: [...past, deck], future: future.slice(1), lastMerge: null, saveState: 'unsaved',
      slideId: nxt.slides.some((s) => s.id === slideId) ? slideId : nxt.slides[0].id,
    });
  },

  loadDeck: (d0) => {
    // Brought up to this studio's deck version (core/version.ts). One saved by a newer studio is shown exactly as it
    // came: no repairs, no refit, and the autosave leaves it unwritten (app/embed.ts), so nothing that studio added
    // is lost here. The Slide panel says so.
    const up = upgradeDeck(d0);
    if (up.newer) {
      set({ deck: up.deck, slideId: up.deck.slides[0].id, selectedId: null, past: [], future: [], lastMerge: null, saveState: 'unsaved', editingTextId: null, deckTooNew: up.from });
      return;
    }
    // Games built by an older lab brought up to date as the deck opens (model/gameLook.ts).
    let d = repairGames(up.deck);
    // A lesson from before CS-04 keeps the theme it wears now, so a later change to the studio's theme leaves it be.
    if (!d.themeCopy && d.theme && d.theme !== 'guide') { d = structuredClone(d); pinTheme(d); }
    set({ deck: d, slideId: d.slides[0].id, selectedId: null, past: [], future: [], lastMerge: null, saveState: 'unsaved', editingTextId: null, deckTooNew: null });
    refitAllText(); // a deck saved before a box type measured itself gets its heights now
  },

  selectSlide: (id) => set({ slideId: id, selectedId: null, editingTextId: null, partId: null, scrub: null }),

  selectLayer: (id) => set({ selectedId: id, editingTextId: get().editingTextId === id ? id : null, partId: get().partId === id ? id : null }),

  addLayer: (kindId, init) => {
    const layer = { ...createLayer(kindId), ...(init ?? {}) };
    get().insertLayer(layer);
    return layer.id;
  },

  insertLayer: (layer) => {
    const { slideId, selectedId } = get();
    get().mutate((d) => {
      const s = d.slides.find((x) => x.id === slideId)!;
      const at = selectedId ? s.layers.findIndex((l) => l.id === selectedId) : -1;
      let idx = at >= 0 ? at + 1 : s.layers.length;
      // With nothing selected, new content slides in beneath the finishing effects stacked on top
      // (grain, ripple, vignette…) so the slide's look carries over to it.
      if (at < 0 && kind(layer.kind).content) {
        while (idx > 0 && isFinish(s.layers[idx - 1])) idx--;
      }
      s.layers.splice(idx, 0, layer);
    });
    set({ selectedId: layer.id, leftTab: 'layers' });
  },

  updateLayer: (id, recipe, merge) => {
    const { slideId } = get();
    get().mutate((d) => {
      const s = d.slides.find((x) => x.id === slideId)!;
      const l = s.layers.find((x) => x.id === id);
      if (!l) return;
      const was = Number(l.params.size ?? 0);
      recipe(l);
      refitText(l);
      // A size the author sets is the size they get. Text that shrinks to fit its box was drawn at the
      // smaller of its size and what the box holds, so a bigger size typed into a box already full did
      // nothing: 100 still looked small. Its box grows, downwards, to hold the words at the new size.
      const now = Number(l.params.size ?? 0);
      if (now > was && shrinks(l) && l.box) {
        const need = contentHeight({ ...l, params: { ...l.params, fit: 'grow' } }, l.box.w);
        if (need && need > l.box.h) l.box.h = Math.min(need, d.height - l.box.y);
      }
      // A card's words changed or its box moved: the whole set of cards follows the fullest one.
      if (l.params.cardSet) reflowCards(s, d.height);
    }, merge);
  },

  deleteLayer: (id) => {
    const { slideId } = get();
    get().mutate((d) => {
      const s = d.slides.find((x) => x.id === slideId)!;
      s.layers = s.layers.filter((l) => l.id !== id);
    });
    if (get().selectedId === id) set({ selectedId: null, editingTextId: null });
  },

  duplicateLayer: (id) => {
    const s = slideOf(get());
    const l = s.layers.find((x) => x.id === id);
    if (!l) return;
    const c = cloneLayer(l);
    c.name = `${l.name} copy`;
    if (c.box) { c.box.x += 30; c.box.y += 30; }
    set({ selectedId: id });
    get().insertLayer(c);
  },

  moveLayer: (id, toIndex) => {
    const { slideId } = get();
    get().mutate((d) => {
      const s = d.slides.find((x) => x.id === slideId)!;
      const from = s.layers.findIndex((l) => l.id === id);
      if (from < 0) return;
      const [l] = s.layers.splice(from, 1);
      s.layers.splice(Math.max(0, Math.min(s.layers.length, toIndex)), 0, l);
    });
  },

  addSlide: (slide) => {
    const { slideId } = get();
    const current = slideOf(get());
    const index = get().deck.slides.findIndex((s) => s.id === slideId);
    const frameSource = hasFlagshipFrame(current) ? current : get().deck.slides.find(hasFlagshipFrame);
    const bodySource = get().deck.slides.find(hasFlagshipTextImage);
    const ns = slide ?? (frameSource
      ? newSlideWithFrame(frameSource, index + 2, get().deck.slides.length + 1, get().deck.width, bodySource)
      : themedBlank(get().deck));
    get().mutate((d) => {
      const i = d.slides.findIndex((s) => s.id === slideId);
      d.slides.splice(i + 1, 0, ns);
      syncFrameCounters(d.slides, d.width);
    });
    set({ slideId: ns.id, selectedId: null });
  },

  duplicateSlide: (id) => {
    const s = get().deck.slides.find((x) => x.id === id);
    if (!s) return;
    const c = cloneSlide(s);
    c.name = `${s.name} copy`;
    set({ slideId: id });
    get().addSlide(c);
  },

  deleteSlide: (id) => {
    const { deck } = get();
    if (deck.slides.length <= 1) return get().showToast('A deck needs at least one slide');
    const i = deck.slides.findIndex((s) => s.id === id);
    get().mutate((d) => {
      d.slides = d.slides.filter((s) => s.id !== id);
      syncFrameCounters(d.slides, d.width);
    });
    const slides = get().deck.slides;
    if (get().slideId === id) set({ slideId: slides[Math.max(0, i - 1)].id, selectedId: null });
  },

  moveSlide: (id, toIndex) => {
    get().mutate((d) => {
      const from = d.slides.findIndex((s) => s.id === id);
      const [s] = d.slides.splice(from, 1);
      d.slides.splice(Math.max(0, Math.min(d.slides.length, toIndex)), 0, s);
      syncFrameCounters(d.slides, d.width);
    });
  },

  updateSlide: (recipe, merge) => {
    const { slideId } = get();
    get().mutate((d) => { recipe(d.slides.find((s) => s.id === slideId)!); }, merge);
  },

  showToast: (msg) => {
    set({ toast: msg });
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => set({ toast: null }), 2600);
  },
}));

/** Re-measure every auto-height box once web fonts have arrived (without touching undo history). */
/** `after` with the connectors brought up to date on each slide that differs from `before` and has one. */
export function syncChangedConnectors(before: Deck, after: Deck): Deck {
  const was = new Map(before.slides.map((s) => [s.id, s]));
  const touched = after.slides.map((s, i) => (was.get(s.id) !== s && s.layers.some((l) => l.kind === 'connector') ? i : -1)).filter((i) => i >= 0);
  if (!touched.length) return after;
  return produce(after, (d) => { for (const i of touched) syncSlideConnectors(d.slides[i]); });
}

export function refitAllText() {
  const st = useStore.getState();
  const next = produce(st.deck, (d) => {
    for (const s of d.slides) {
      for (const l of s.layers) {
        const h = l.box ? contentHeight(l, l.box.w) : null;
        if (h !== null && Math.abs(h - l.box!.h) > 0.5) l.box!.h = h;
      }
      reflowCards(s, d.height);
    }
    syncConnectors(d);
  });
  if (next !== st.deck) useStore.setState({ deck: next });
}

export const isContent = (l: Layer | null) => !!l && !!kind(l.kind).content;

// Dev-only handle for debugging in the console.
if (import.meta.env.DEV) (window as unknown as { __sf: typeof useStore }).__sf = useStore;

// Keep the open deck across hot reloads. Every engine module this one imports (raster, registry,
// defaults) re-runs it when edited, and a fresh store starts from the demo deck — which autosave
// then wrote over the saved deck. Only data carries over; the actions belong to the new module.
if (import.meta.hot) {
  const kept = import.meta.hot.data.state as Partial<State> | undefined;
  if (kept?.deck) useStore.setState(kept);
  import.meta.hot.dispose((data) => {
    const st = useStore.getState() as unknown as Record<string, unknown>;
    data.state = Object.fromEntries(Object.entries(st).filter(([, v]) => typeof v !== 'function'));
  });
}

/** Which studio the lab is (js/lab-engine.js: the shell's Lesson studio, Quiz studio, Activities). The
 *  slide on screen stays when it is in the view; otherwise the view's first slide is shown. The right
 *  pane stays on the tab it was on: games and activities are chosen in Browse, on the left, and set in
 *  Design, so no studio needs Engage opened for it — and a page reload restoring the studio must not
 *  move the panel either. */
export function enterView(view: LabView) {
  const st = useStore.getState();
  // The shell draws its studio again after most things done in it (js/shell.js); only a change of
  // studio moves the slide.
  if (st.view === view) return;
  const cur = st.deck.slides.find((s) => s.id === st.slideId);
  const first = st.deck.slides.find((s) => inView(s, view));
  useStore.setState({ view, ...(cur && inView(cur, view) ? {} : first ? { slideId: first.id, selectedId: null } : {}) });
}
