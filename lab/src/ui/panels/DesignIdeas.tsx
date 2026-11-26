// The slide panel's Design ideas: this slide, in its own words, drawn in the layouts that fit it (slideIdeas.ts).
// A click puts in the slide its thumbnail shows, in one undo step.
import { Sparkles, X } from 'lucide-react';
import { useMemo } from 'react';
import { DEFAULT_THEME, relayoutBlocked, syncHeaderFooter, themeOf } from '../../layouts';
import { addCommands } from '../../shell';
import { slideOf, useStore } from '../../store';
import { designIdeas, type DesignIdea } from './slideIdeas';
import { useThumbs } from './Gallery';

/** Opens the ideas for the slide on the canvas (the slide panel's button, the slide menu, ⌘K). */
export function openDesignIdeas(slideId?: string) {
  const st = useStore.getState();
  st.set({ slideId: slideId ?? st.slideId, selectedId: null, designIdeas: true, inspectorTab: 'design' });
}

/** The slide on the canvas replaced by the idea, as drawn in its thumbnail. */
function applyIdea(idea: DesignIdea) {
  const st = useStore.getState();
  st.mutate((d) => {
    const i = d.slides.findIndex((x) => x.id === idea.slide.id);
    if (i < 0) return;
    d.slides[i] = structuredClone(idea.slide);
    if (d.headerFooter?.enabled || idea.slide.headerFooter) syncHeaderFooter(d);
  });
  st.showToast(`Now a “${idea.layout.name}” slide. Undo puts the old one back.`);
}

export function DesignIdeasButton() {
  const open = useStore((s) => s.designIdeas);
  if (open) return null;
  return (
    <button className="btn-soft tidy" onClick={() => openDesignIdeas()} title="This slide's own words and pictures, shown in the layouts that fit them. Pick one to use it.">
      <Sparkles size={13} />Design ideas
    </button>
  );
}

export function DesignIdeas() {
  const open = useStore((s) => s.designIdeas);
  const slide = useStore(slideOf);
  const themeId = useStore((s) => s.deck.theme);
  const guide = useStore((s) => s.deck.styleGuide);
  const width = useStore((s) => s.deck.width);
  const height = useStore((s) => s.deck.height);
  const set = useStore((s) => s.set);
  const ideas = useMemo(() => {
    if (!open) return [];
    const deck = useStore.getState().deck;
    return designIdeas(slide, themeOf(deck) ?? DEFAULT_THEME, deck);
  }, [open, slide, themeId, guide, width, height]);
  const entries = useMemo(() => ideas.map((i) => ({ id: i.layout.id, slide: i.slide })), [ideas]);
  const thumbs = useThumbs(entries);
  if (!open) return null;
  const blocked = relayoutBlocked(slide);
  return (
    <section className="section ideas">
      <header>
        <Sparkles size={12} />
        <span>Design ideas</span>
        <div className="section-right"><button className="ideas-close" aria-label="Close design ideas" onClick={() => set({ designIdeas: false })}><X size={13} /></button></div>
      </header>
      <div className="section-body">
        {blocked ? <p className="hint">{blocked}</p>
          : !ideas.length ? <p className="hint">Nothing else fits these words without leaving some out. Write a title, or add points, and the ideas follow.</p>
          : (
            <>
              <p className="hint">This slide’s own words in other layouts. Pick one to use it; Undo puts it back.</p>
              <div className="ideas-grid">
                {ideas.map((i) => (
                  <button key={i.layout.id} className="ideas-card" title={i.layout.blurb} onClick={() => applyIdea(i)}>
                    <span className="ideas-thumb">{thumbs[i.layout.id] && <img src={thumbs[i.layout.id]} alt="" />}</span>
                    <span className="ideas-name">{i.layout.name}</span>
                  </button>
                ))}
              </div>
            </>
          )}
      </div>
    </section>
  );
}

addCommands([{ id: 'slide.designIdeas', label: 'Design ideas for this slide', group: 'Slides', keys: '', words: 'designer suggest layout ideas redesign', run: () => openDesignIdeas() }]);
