# Backlog

The one list of what is open, what is done and why, for people and for AI
agents. It merges the two backlogs that used to sit side by side: the 13
September learner and live-room review (items #1–20) and the 22 September UX
review and code audit (UX-, CA-). It also carries the 23 September games build
list (GA-, RP-, TPS-) and the activities build list (AC-).

**For agents:**
- Read **Open now** first. It is the whole of the remaining work.
- When you finish an item, change its row in **Open now** *and* in its
  series table below, then add a dated entry to the change log.
- Open a new item with the next free ID in its series.
- The *why* behind an item lives in its analysis doc, linked from the row:
  - [games-premium-audit.md](games-premium-audit.md)
  - [activities-premium-audit.md](activities-premium-audit.md)
  - [room-pane-redesign.md](room-pane-redesign.md)
  - [game-activity-redesign.md](game-activity-redesign.md)
  - [ux-deep-dive.md](ux-deep-dive.md)
  - [lab-engine-plan.md](lab-engine-plan.md)
  - [story-designs-plan.md](story-designs-plan.md)
  - [claude-slides-lessons.md](claude-slides-lessons.md)

**Effort:** S = under half a day · M = one or two days · L = most of a week or more
**Priority:** P0 fix now · P1 next · P2 worth doing · P3 when there is room
**Series:**
- **#1–20** · the 13 Sep review
- **UX-** · the UX review
- **CA-** · the code audit
- **GA-** · games to a premium standard
- **AC-** · activities to a premium standard
- **RP-** · the room pane
- **TPS-** · Think-Pair-Share
- **ENG-** · the lab as the engine
- **SD-** · story designs: editorial slides anyone can build
- **CS-** · what SlideForge can take from Claude Slides

---

## Open now

Everything not done, across every series. Games first, in the audit's build
order.

| ID | Item | Size | Status |
|---|---|---|---|
| GA-15 – GA-28 | **Games to a premium standard**: waves 0–7 are done (GA-01–27, 29, 30). GA-15–17 (the no-device work skipped alongside wave 3) and GA-28 solo practice are done. **Every planned wave is now built or mostly built;** what remains is the open list below. **Open:** GA-19's drawn bridges (Connection Maker). None of the waves since GA-29 has been viewed on screen except Fill, Beat the Clock and Compare. Full table under [the games build list](#23-september-2026-games-to-a-premium-standard-the-build-list). | S–L | In progress |
| AC-13 – AC-17 | **Activities to a premium standard**: waves 0–3 (AC-01–12, AC-16) are done, and so are the Question Cube and Card Sort hand-overs (parts of AC-14 and AC-15). The Battle stays a slide (Mark, 23 Sep). Deferred: tally entry for polls and scales (AC-13, Mark's decision; the reasoning is in the audit's section 6). Open: Stations need a rotation-aware clock; Word Splash needs custom sort columns; Connect Four as a board. Full table under [the activities build list](#23-september-2026-activities-to-a-premium-standard-the-build-list). | S–L | To do |
| RP-04 | The desk's "need a hand" chip, seen drawn | S | To check |
| TPS-03 | Smoke-test and view Think-Pair-Share on the wall and a phone | S | To check · not seen drawn |
| #8 | Learner theming: the deck theme has no route to the phone | M | Deferred · shared files |
| #10 | Lesson-level standings, teacher-controlled | M | Deferred · shared files |
| #11 | Coda: exit ticket penultimate, wrap last | M–L | Deferred · needs a privacy decision |
| UX-63 | Lobby with optional generated nicknames | M | Needs a decision · P3 |
| UX-64 | Student-paced mode with its own code (see also GA-28, solo practice) | L | Needs a decision · P2 |
| UX-65 | Per-student takeaway | M–L | Needs a decision · P3 |
| UX-72 | Keyboard-only pass through every modal and panel | M | Partly done · a hands-on pass needs a person |
| CA-05 | First click after typing on the slide is swallowed | S–M | Not reproduced |
| CA-21 | Composition and regions measure in different frames | M–L | Not reproduced · measured |
| ENG-01 | [The lab becomes the engine the shell drives, with games, activities and live rooms native to it](lab-engine-plan.md). M5 is done early: the lab is the Lesson studio, and a temporary bridge runs Host live, Teacher Presenter, Rehearse, Share and the handout on the classic player. Next: what M5 still owes, then the lesson features the feature map still marks Missing (feedback settings and the phone preview first). Games and activities, from M0, come after | L · months | In progress · M14 deletion done 13 Oct: the classic room, player, desk and bridge are gone ([m14-deletions.md](games/m14-deletions.md) section 6); M15 (the classic Lesson studio) has its own plan |
| FR-07 – FR-11 | [First visit to a great deck](first-run-review.md), Waves 2–4. Waves 1–3 are mostly done (FR-01–06, FR-08, FR-10, FR-11). **Next:** FR-07, a unified catalogue of about 24 layouts with variants; builds, charts and diagrams in the lesson file; quiz answers revealed on the question's slide; overflow offered as a choice | M–L | To do |
| SD-01 | [Story designs, quick wins](story-designs-plan.md): Frontiers palette, Fade for text on pictures, Angle help done; one gradient convention (needs a migration) and header-and-footer in the worked example open | S | In progress · 10 Oct 2026 |
| SD-02 | [The Story design set](story-designs-plan.md): twelve editorial designs from the Air Pollution deck, theme-aware and rebuilt from `slide.recipe`. All twelve done | M–L | Done · 10 Oct 2026 |
| SD-03 | [Media library, featured decks and Publish](story-designs-plan.md) | L | To do · needs a hosting decision |
| SD-04 | [AI story builder over the Story designs](story-designs-plan.md) | M | To do · after SD-02 |
| CS-01 | [A lesson written as text](lesson-format.md): one JSON file whose slides name a studio layout and fill its words; Import builds it in the theme, or lists every problem by slide. Version 1: fourteen layouts and a multiple-choice quiz. Open: charts, diagrams, live figures and the other games, so a whole IPDV week can be written this way; writing a deck back out | L | In progress · v1 done 10 Nov 2026 · `770dca4a` |
| CS-02 | [Design rules the editor checks](claude-slides-lessons.md): text under 24px, contrast under 4.5:1 (3:1 at 44px+), text shrunk to fit (split the slide), and more than six type sizes in a lesson, said in the Slide panel's Design check | M | Done · 10 Nov 2026 · `a78cdd3a` |
| CS-03 | [Never invent facts](claude-slides-lessons.md): one placeholder convention, a per-slide "unchecked" mark, and a warning before presenting. Open: the lab's AI writers are not yet told to leave placeholders | S–M | Done · 9 Nov 2026 · `b0fa402b` |
| CS-04 | [Themes kept in the deck](claude-slides-lessons.md): a lesson keeps a copy of its built-in theme, so a change to the studio's theme leaves it as it was; the theme picker offers Use the new look | M | Done · 10 Nov 2026 · `a328676e` |
| CS-05 | [An outline before any slides](claude-slides-lessons.md) for AI-built lessons: start from a brief (topic, length, audience), then sections, timings, live moments; build with SD-04 | M | To do · P2 |
| CS-06 | [Links to a slide, and private shares kept online](claude-slides-lessons.md): `#slide-N` links and a Link button; a signed-in teacher's share goes to their account and can be for teachers only. Comments dropped (10 Nov). Migration run and tried by Mark, 10 Nov: works | S–M | Done · 10 Nov 2026 · `fb01269d` `55dd800b` |
| CS-07 | [Send to…](claude-slides-lessons.md): a PowerPoint or a PDF handed to the device's share menu (Drive, Teams, Mail), a download where there is none. Direct Drive and Canva uploads not built | S | Done · 10 Nov 2026 · `fb01269d` |
| CS-09 | [A gentler first ten minutes](claude-slides-lessons.md): a guided first lesson, or a simple mode that hides the advanced panels until asked for | M | To do · P2 |
| CS-10 | [The interface in more languages](claude-slides-lessons.md): Claude Slides comes in eleven, SlideForge in English only | L | Needs a decision · P3 |
| CS-11 | [Say when a slide is too heavy](claude-slides-lessons.md): over 200 layers, an SVG over 150 KB, media over 2 MB, or 5 MB in all; ⚠ on the thumbnail and a note in the Slide panel | S | Done · 10 Nov 2026 · `58f6657e` |
| CS-12 | [A version stamp on every lesson](claude-slides-lessons.md): `DECK_VERSION` 2, an upgrade step from each older version, and a warning above the inspector when a lesson was saved by a newer studio | M | Done · 10 Nov 2026 · `f409fbb0` |
| CS-13 | [What a lesson needs](claude-slides-lessons.md), worked out from its content: a room for games, activities and feedback, the internet for YouTube, Vimeo and web pictures; the show's opening notice says when one is not met | S–M | Done · 10 Nov 2026 · `f409fbb0` |
| CS-14 | [Pictures out of the deck file](claude-slides-lessons.md): step 1, each picture stored once in this browser (`95ef1a5a`); step 2, a share's pictures sent apart from its lesson, so the limit is 7.5 MB for the words and each picture and 100 MB in all (`c5549eb2`). Open: run `0003_share_pictures.sql` for signed-in shares | L | Done · 10 Nov 2026 · needs the migration |
| CR-01 – CR-82 | [Fixing what the CS review found](cs-review-fixes.md): twenty reviewers checked the CS work against the official docs. All eight batches are done: 79 items fixed, 2 needed no change, and 1 was decided. Open: run `supabase/migrations/0004_share_limits.sql`, then `supabase/tests/shares.sql`, and restart the relay | L | Done · 11 Nov 2026 · needs the migration |
| CS-15 | [A small live widget on a slide](claude-slides-lessons.md): one web page of up to 16 KB that runs in the show and Preview. It is sandboxed to scripts only and loads nothing itself, though it can open a page in its own frame, so one from someone else's lesson asks first (CR-25); Add → Widget, a live preview in its tab, and a `widget` layout in the lesson file. Open: shared links and exported HTML show its card, not the live page | M | Done · 10 Nov 2026 · `832a055b` |
| CS-16 | [Photo search that keeps the credit](claude-slides-lessons.md), so a picture slot can be filled with its licence and photographer | M | To do · P3 · needs a provider |
| CS-17 | [Icons and connectors as layers](claude-slides-lessons.md): 117 Lucide icons drawn on the canvas, a connector that joins two layers and follows them, and an `icons` layout in the lesson file | M | Done · 10 Nov 2026 · `461863db` |
| CS-18 | [Web layers](claude-slides-lessons.md): a layer kind declares live web content (a framed address or a sandboxed page) and the show lays it over the canvas; video links and widgets use it | S–M | Done · 10 Nov 2026 · `dedd1306` |
| CS-19 | [Drawings that read their slide](claude-slides-lessons.md): a kind may read the rest of its slide, and the renderer redraws it when the slide changes; connectors use it | S–M | Done · 10 Nov 2026 · `dedd1306` |
| CS-08 | [Ask for a change in the studio](claude-slides-lessons.md): "turn slide 7 into a quiz", "split this slide", answered by an edit you can undo; after CS-01 | M–L | To do · P2 |
| LAB-01 | Lab bullet controls, cards and three-column header | S | Done · 24 Sep 2026 |
| LAB-02 | Flagship frame as the lab default for new slides | S | Done · 24 Sep 2026 |
| LAB-03 | Default text and image layout from the flagship | S | Done · 24 Sep 2026 |
| LAB-04 | Reusable flagship choice boxes in a two-column grid | S | Done · 24 Sep 2026 |
| LAB-05 | One to six snapping numbered points from the flagship | S | Done · 24 Sep 2026 |
| LAB-06 | The Layout bank's 93 slides built natively, and a Slide designs panel | L | Done · 24 Sep 2026 |
| LAB-07 | Motion lab slides 15–59 built natively, with chart and motion experiments | L | Done · 25 Sep 2026 |
| LAB-08 | Video tab: YouTube and Vimeo links, full screen or framed, Add → Video | M | Done · 25 Sep 2026 |
| LAB-09 | Game clock timer beside the heading, and a Timed task layout | S | Done · 25 Sep 2026 |
| LAB-10 | Bespoke inspectors for special layers; slide designs edited and rebuilt | M | Done · 25 Sep 2026 |
| LAB-11 | Theme palette in every colour picker | S | Done · 25 Sep 2026 |
| LAB-12 | The lab's seven originals as Slide designs | S | Done · 25 Sep 2026 |
| LAB-13 | Alpha Lyrae draws its notched letters | S | Done · 25 Sep 2026 |
| LAB-14 | Hands-on check of the new lab interactions | S | To check · not tried live |
| LAB-15 | Exported HTML decks frame the YouTube player | S | To do |

| LAB-19 | Nodes Evidence talk: revise all 45 native slides against the current research and chain pages, export HTML, and verify local Studio save | S | Done · 10 Oct 2026 |
| LAB-20 | Remotion-Studio-style timing in the Lesson studio: a timeline under the canvas (each layer's entrance, line steps, loop and exit as bars, click markers, a frame-accurate playhead) and Export → Video (.mp4, 30 fps, builds clicked on a hold, H.264 encoded in the browser). Open: 1:1 and 9:16 (typed layouts do not reflow), video clips in the video, audio | Done · 25 Oct 2026 · `d6214894` |
| LAB-21 | Motion clips (`tools/motion/`) take three habits from the Remotion motion studio: named cues for every start time, 1:1 and 9:16 as their own compositions (`--format`), and a critic in a fresh context reviewing the sheet | S | Done · 25 Oct 2026 · `c0dbb33b` |

## Open decisions

| # | Question |
|---|----------|
| #11, UX-63 | Real names in the room: is that ever a problem? The Coda and nicknames hang on the same answer. |
| #14 | Click-to-go-back? Right-click or shift-click for `prev`. |
| #15 | Quiz timer: 20s runs on the learner's device; a slow look-up loses the question. |
| #16 | Keywords dim fades term and definition together; term-stays-bright is a different rule. |
| #17 | Anscombe plot styling: plain, or matched to a textbook's rendering? |
| UX-64 | Student-paced (homework) mode at all? It depends on sessions surviving a deploy. GA-28 (solo practice on the share link) is the smaller version that needs no sessions. |
| UX-65 | Takeaways store one student's answers: where, and for how long? |
| CA-21 | One owner per slide for placement. It was not reproduced in measurement; revisit only if a composition is seen to jump. |

Decided (kept for the record):
- **UX-04** · slide numbering is the room's count (`js/render.js`).
- **Games** · spoken formats score by team and count in individual play; the
  wall names a student only for a success they stepped forward for
  ([games audit §6](games-premium-audit.md)).

---

## Status by series

### UX-01 – UX-72 · the UX review

| ID | Item | Pri | Effort | Status |
|----|------|-----|--------|--------|
| **Phase 1 — bugs** |||||
| UX-01 | Escape discards text typed on the slide | P0 | S | **Done** 23 Sep |
| UX-02 | Modals ignore Escape, have no focus trap and no dialog role | P0 | S–M | **Done** 23 Sep · `.modal` sheets only; the `<dialog>` half was a false positive |
| UX-03 | Editor hint "Add points in the inspector" reaches the projector | P0 | S | **Done** 23 Sep · with CA-30 |
| UX-04 | Rail and show number slides differently (98 vs 110) | P1 | S–M | **Done** 23 Sep · the room's number, per the existing rule in render.js |
| UX-05 | Empty edit + Escape adds an Undo step that does nothing | P1 | S | **Done** 23 Sep · cause found: cancel created an empty `formatting` table |
| UX-06 | Clicking the fading HUD advances the slide | P1 | S | **Done** 23 Sep · a 250ms race, see notes |
| **Phase 2 — finding commands** |||||
| UX-10 | Command palette (⌘K) | P1 | M | **Done** 23 Sep |
| UX-11 | `?` shortcut sheet in the editor and the show | P1 | S | **Done** 23 Sep · `?` already worked in the show; the editor now has it, with its own keys |
| UX-12 | Use one word for the right-hand panel everywhere | P2 | S | **Done** 23 Sep · interface text; lesson notes in `lessons.js` still say inspector |
| **Phase 3 — fewer controls** |||||
| UX-20 | Move the panel's 6 slide actions into a right-click menu | P1 | M | **Done** 23 Sep · 4 moved; Undo/Redo stay |
| UX-21 | One **Present ▾** split button instead of four | P1 | S | **Done** 23 Sep · Host live stays separate |
| UX-22 | One route to deck settings, not three | P2 | S | **Done** 23 Sep · rail ⚙ removed; header Settings and panel Theme stay |
| UX-23 | One route to insert things, not four | P2 | M | **Done** 23 Sep · the rail has one + Slide; activities are its first card |
| UX-24 | Say where the work is saved in words, not with a dot | P1 | S | **Done** 23 Sep · words down to 1080px (measured), a labelled dot below |
| **Phase 4 — editing on the slide** |||||
| UX-30 | Outline editable blocks on hover | P2 | S | **Withdrawn** · it exists: `.canvas-editable:hover` draws a dashed outline |
| UX-31 | Make it clear the panel field and the slide are one text | P3 | S | **Done** 23 Sep · the panel field is outlined while its words are typed on the slide; not run in a browser |
| **Phase 5 — deck structure** |||||
| UX-40 | Sections in the rail and the sorter | P2 | M–L | **Done** 23 Sep · from section slides, no new field |
| **Phase 6 — presenting** |||||
| UX-50 | Type a number and press Enter to jump | P2 | S | **Done** 23 Sep |
| UX-51 | `O` overview grid while presenting | P2 | M | **Done** 23 Sep |
| UX-52 | Pacing timer in the presenter view | P2 | S–M | **Done** 23 Sep · planned length + pace colour on the existing clock |
| UX-53 | `W` for a white screen | P3 | S | **Done** 23 Sep · comma, as in PowerPoint; a White button on the desk |
| **Phase 7 — the room** |||||
| UX-60 | Hide the answer bars until the reveal | P1 | M | **Done** 23 Sep · a game setting; one line in live.js |
| UX-61 | Lock all phones, now or on a countdown | P2 | M | **Done** 23 Sep · now already existed (Blank phones); the countdown is new |
| UX-62 | Show the teacher who has left the tab | P2 | M | **Done** 23 Sep · presenter view only, never the wall |
| UX-63 | Lobby before the start, with optional generated nicknames | P3 | M | Needs a decision |
| UX-64 | Student-paced mode with its own code | P2 | L | Needs a decision |
| UX-65 | Per-student takeaway: the slides plus that student's answers | P3 | M–L | Needs a decision |
| **Phase 8 — accessibility** |||||
| UX-70 | Give icon-only controls an `aria-label`, not just a `title` | P1 | S–M | **Done** 23 Sep |
| UX-71 | Raise type under 12px in the editor | P2 | S–M | **Done** 23 Sep · reading text to 12px, labels to a 10px floor |
| UX-72 | Keyboard-only pass through every modal and panel | P2 | M | Partly done · scripted audit clean; a hands-on pass still needs a person |

### #1–20 · the 13 September review

| # | Item | Effort | Status |
|---|------|--------|--------|
| 1 | Present button clipped 17px at 375px | S | **Done** — `18899f7` |
| 2 | HUD tap targets | S | **Done** — but the finding was mostly wrong |
| 3 | Before/after drag posts full presenter state per pointermove | S | **Done** — 60 commands → 1 sync |
| 4 | Inspector mutates the slide mid-render | M | **Done** — smaller than graded |
| 5 | `explorationValue` re-normalises per call, 101× per graph | S | **Done** — 1.8× on the curve |
| 6 | Blank the phones from the HUD | S–M | **Done** — `Shift+B` / room menu |
| 7 | Gate ✋ and ? to junction points | S | **Done** — the room's floor (13 Sep); the row was stale. `server.js` refuses a question on a shut floor; Got it and ? follow it; `tests/qa.test.js` |
| 8 | Learner theming — deck theme has no route to the phone | M | Deferred · shared files |
| 9 | Progress + tally on the phone | S | **Done** — "Question 3 of 4", "2 / 3" |
| 10 | Lesson-level standings, teacher-controlled | M | Deferred · shared files |
| 11 | Coda — exit ticket penultimate, wrap last | M–L | Deferred · needs a privacy decision |
| 12 | Visual baselines for slide layouts | M | **Done** — 45 added, 213 total |
| 13 | No git remote — commits are local only | S | **Done** — `origin` exists; deploy-render is pushed |
| 18 | ~~"Add image detail" does nothing~~ | — | **Retracted** · it works; my probe clicked the wrong button |
| 19 | **A host refresh destroyed the live room** | M | **Done** — 90s grace + reconnect |
| 20 | Refresh loses the presentation, the student's seat, the selected slide | M | **Done** — B, C and D fixed (see note 20) |

### Code audit — 22 September 2026

Three read-only reviews, running in parallel, covered:
- the canvas editing layer (arrange, artwork, inline edit)
- the canvas rendering core (lattice, regions, compositions, render.js)
- the rail, storage and undo

`npm test` passed: 457 of 457. **None of the findings below is covered by a test.**

- **Confirmed:** traced through the code end to end.
- **Plausible:** likely, but depends on how a browser behaves at runtime.
- ✓ marks the items I re-read in the code myself after the reviews.

#### Status

| ID | Item | Area | Pri | Effort | Confidence |
|----|------|------|-----|--------|-----------|
| **Losing work** ||||||
| CA-01 | Storage quota errors are swallowed while the header says "Saved" | storage | P0 | S | **Done** 23 Sep |
| CA-02 | Two tabs on one deck overwrite each other; nothing listens for `storage` events | storage | P0 | M | **Done** 23 Sep · one unexplained failure, see notes |
| CA-03 | Drag-selecting text in an added block moves the block, and the edit is lost | canvas edit | P0 | S | **Done** 23 Sep · not browser-tested |
| CA-04 | Text typed on the slide is not saved until the edit ends; closing the tab loses it | canvas edit | P0 | S | **Done** 23 Sep |
| CA-05 | The first click after typing on the slide is swallowed by the redraw | canvas edit | P1 | S–M | **Not reproduced** in Chrome, left alone |
| CA-06 | Deleting the open deck in File → Open: the next keystroke writes it back | storage | P1 | S | **Done** 23 Sep |
| CA-07 | Copying a slide leaves the whole slide, images included, in localStorage for good, which feeds CA-01 | storage | P1 | S | **Done** 23 Sep |
| CA-08 | Undo stores a full copy of the deck for every keystroke (60 max): one sentence pushes a deletion out of reach, and a 5 MB deck uses about 300 MB | history | P1 | M | **Done** 23 Sep |
| **Wrong slide or answer** ||||||
| CA-10 | Present, Rehearse and Presenter start on the wrong slide when a hidden slide is above the selection | run index | P0 | S | **Done** 23 Sep · `tests/run-index.test.js` |
| CA-11 | The same game embedded twice (⌘D or re-insert) arrives already answered and revealed, and the reports merge the two runs | live | P1 | S–M | **Done** 23 Sep · slide ids; reports still group by game |
| **The canvas core** ||||||
| CA-20 | Regions are never bounds-checked; blocks past row 16 or col 12 go off the slide or collapse to one cell | lattice | P1 | S | **Done** 23 Sep · invalid values only; past row 16 is by design |
| CA-21 | Composition and regions measure in different frames, so blocks jump when Layout opens on a composed slide | lattice × compositions | P1 | M–L | **Not reproduced** · measured on six composed slides, see notes |
| CA-22 | `layout-slots.js` resolves the composition differently from the renderer, which leaves slots that are never drawn but still block placement | lattice × compositions | P1 | S | **Done** 23 Sep |
| CA-23 | The composition slot tables use keys that never match a block (`cp-heading`, `cp-prompt` and others) | lattice × compositions | P2 | S | **Done** 23 Sep · phantom slots dropped at seed |
| CA-24 | Regions bring back the accent bar that compositions hide (`.pad >` selector) | lattice × CSS | P2 | S | **Done** 23 Sep |
| CA-25 | Artwork drags at the wrong speed on 4:3 and 16:10 decks (scale is taken from the box, not `.slide`) | artwork | P1 | S | **Done** 23 Sep · measured: 0.75× on 4:3 |
| CA-26 | Undo or redo closes Layout and Artwork (slides are compared by object, not by id) | arrange | P2 | S | **Done** 23 Sep |
| CA-27 | A resize drag can be left running (no blur or cancel handling, unlike move) | arrange | P2 | S | **Done** 23 Sep |
| CA-28 | Fit badges and the text-size fitter measure before web fonts load | fit-check | P2 | S | **Done** 23 Sep · picker badges; the size fitter not yet |
| CA-56 | **New:** a compare grid taller than its room centred out of both ends, over its heading and past its takeaway, and the fit check passed it | render × fit-check | P1 | S | **Done** 27 Sep · compare steps down; stats, claim rows and funnel only stop at the top |
| **Editor text on the projector** (widens UX-03) ||||||
| CA-30 | `infoEmpty` shows "Add … in the inspector" on 8 layouts; there are also image, video and URL prompts, the "needs http(s)" warning, and empty free-block labels | render | P0 | S | **Done** 23 Sep |
| **Keyboard** ||||||
| CA-40 | ⌘B, ⌘I and ⌘U do nothing when typing on the slide (the key is blocked and nothing is applied) | inline edit | P1 | S | **Done** 23 Sep |
| CA-41 | Enter that confirms an IME candidate ends the edit (no `isComposing` check) | inline edit | P1 | S | **Done** 23 Sep · not browser-tested |
| CA-42 | In the sorter, Alt+→ moves a multi-slide group only once | rail | P2 | S | **Done** 23 Sep |
| CA-43 | The Undo button still works while a slide is being carried; placing then uses an out-of-date index | rail | P3 | S | **Done** 23 Sep · the carried slide is held by id |
| CA-55 | **New:** one keystroke on the canvas flattened a multi-line heading to one line | inline edit | P1 | S | **Done** 23 Sep |
| **Smaller** ||||||
| CA-50 | Opening a deck that another tab has just deleted crashes (`setDoc(null)`) | shell | P2 | S | **Done** 23 Sep · with CA-06 |
| CA-51 | Resizing the window (including the Android keyboard opening) redraws mid-edit and loses panel fields that save on `onchange` | shell | P2 | S | **Done** 23 Sep |
| CA-52 | The fallback edit panel writes into the slide with no history and survives slide changes and undo | inline edit | P2 | M | **Done** 23 Sep |
| CA-53 | `wordSpeed: "constructor"` writes `undefinedms` into CSS (the lookup doesn't use `hasOwnProperty`) | words | P3 | S | **Done** 23 Sep · own keys only, the word arcs too |
| CA-54 | `pic.src`, `deck.logo` and CSS `url()` values skip `safeMedia` (hygiene, not an exploit) | render | P3 | S | **Done** 23 Sep · one `SF.cssUrl`; it also fixes `&quot;`, which CSS never read |

**Checked and clean:**
- No XSS: `safeHref` blocks `javascript:`, text goes in through `textContent`, and `innerHTML` only ever writes static strings.
- No listener or `ResizeObserver` leaks from rendering.
- Malformed clipboard pastes are guarded.
- A deck can never become empty.
- Undo clamps the selection.
- `SF.jumpToSlide` finds slides by id, so the numbering mismatch in UX-04 does not affect it.

---

## Item notes

### UX-01 – UX-72

#### Phase 1 — bugs

##### UX-01. Escape discards text typed on the slide — P0 · S

Click a heading on the canvas, type, press Escape: the heading reverts.
Reproduced in the browser. In `src/editor/customize.js:578`, Escape calls
`endInlineEdit('cancel')`, and `cancel` writes back `open.was`.

Google Slides, Figma, Keynote and PowerPoint all keep the edit and leave the
box selected, so anyone coming from those tools loses their work.

- **Change:** Escape ends the edit with `'save'`. Cmd+Z undoes it, like any
  other edit. If a real cancel is still wanted, it gets its own control, not
  Escape.
- **Done when:** you type, press Escape, and the text stays; Cmd+Z then
  restores the original text; a unit test covers both.

##### UX-02. Modals ignore Escape, have no focus trap and no dialog role — P0 · S–M

`openModal` in `js/shell.js:342` only adds `.on` to a `<div class="modal">`,
wires the close button and handles clicks on the backdrop. Nothing listens
for Escape. Reproduced with the Slide starters modal: after Escape the modal
was still open, and the next click inserted a slide. Same with the Library
(`lessonModal`).

Other parts of the app already close on Escape: the sorter
(`src/editor/rail.js:708`), header and footer
(`src/editor/header-footer.js:226`), artwork (`src/editor/artwork.js:527`)
and arrange mode.

- **Change:** add to `openModal` in one place:
  - Escape closes the modal.
  - The modal gets `role="dialog"`, `aria-modal="true"`, and `aria-labelledby`
    pointing at its heading.
  - Focus moves into the modal when it opens and goes back to the button that
    opened it when it closes.
  - Tab stays inside the modal.

  Everything opened through `openModal` gets this at once: settings, quiz
  generation, quick poll, the picker, starters and the Library. Also check
  modals that toggle `.on` themselves; there are 17 `classList.add('on')`
  call sites outside `model.js`.
- **Done when:** every `.modal` closes on Escape and gives focus back to the
  button that opened it, and a Playwright smoke test covers it.

##### UX-03. The editor hint reaches the projector — P0 · S

An empty bullets slide shows *"Add points in the inspector"* full-screen when
presenting. The hint is added in `js/render.js:527` and `js/render.js:1393`. The
comment at `:524` fixed this for slides that carry blocks, but not for a slide
that is simply empty.

- **Change:** render the hint only in the editor. Use whatever marks editor
  rendering today (the preview box or the thumbnails), or hide `li.dim` under
  `#player`. Rendering it only in the editor is better, because then the hint
  never reaches the HTML sent to phones.
  Also change the word "inspector"; the panel is called *Design & content*
  (see UX-12).
- **Also check:** the other layouts that show a faded prompt when empty:
  keywords, italics, links and statement (`css/app.css:1290–6567`).
- **Done when:** a new, empty bullets slide presents blank, and a visual
  baseline captures that.

##### UX-04. Rail and show number slides differently — P1 · S–M

In the demo deck, the rail says `2 / 98`, but the show and the slide footer say
`2 / 110`. The four games (slides 78, 88, 89, 90) expand into extra steps in the
show, so from slide 79 on the two numbers disagree. "Go to slide 85" then means
different slides in the editor and on the wall.

- **Options** (see Open decisions):
  - **A.** The show numbers authored slides, and game steps show as `78.3`
    or as a sub-counter.
  - **B.** The rail shows the show's number next to its own.
  - **C.** The footer number follows the authored slide; only the HUD shows the
    step count.

  Recommendation: **A**. People talk about slides, not steps.
- **Done when:** the rail, the footer, the HUD and the "go to slide" box agree
  for every slide in the demo deck.

##### UX-05. Empty edit + Escape adds an Undo step that does nothing — P1 · S · to confirm

After clicking into a heading and pressing Escape without changing anything,
Undo lit up. Suspected cause: `onCancel: function () { touched(); repaint(); }`
in `js/editor.js:439`. Not traced yet.

- **Change:** `touched()` runs only when the text actually changed. With UX-01
  this becomes: save only if the text is different.
- **Done when:** clicking into a block and out again with no change leaves the
  Undo stack as it was.

##### UX-06. Clicking the fading HUD advances the slide — P1 · S · to confirm

I clicked **⋯** on the HUD as it faded; the slide advanced instead of the menu
opening. Probably the HUD became `pointer-events: none` before its opacity
reached zero, so the click went to the slide.

- **Change:** the HUD keeps taking clicks until it has fully faded, or clicks
  on the HUD's area never count as "next".
- **Done when:** a Playwright test clicks ⋯ at several points in the fade and
  never advances the slide.

#### Phase 2 — finding commands

##### UX-10. Command palette (⌘K) — P1 · M

The app has more shortcuts than Figma Slides (⌘G, ⌘F, ⌘E, ⌘\\, ⌘⌥=, J/K, H,
Alt+↑↓, ⌘X cut-and-place), but new users have no way to find them. Google has
`⌥/` Tool finder and Figma has `⌘/` quick actions.

- **Change:** ⌘K (and ⌘/) opens a search box that lists every action, with its
  shortcut next to it. The actions are:
  - insert a starter or an activity
  - change layout or theme
  - present, rehearse or host live
  - go to a slide by number or title (reuse the ⌘F search)
  - export, history, share
  - toggle the panel

  Each action comes from one registry that the buttons also use, so the
  palette cannot drift from them.
- **Done when:** every visible toolbar action can be reached from the palette,
  and a test checks that the registry and the buttons match.

##### UX-11. `?` shortcut sheet — P1 · S

Pressing `?` in the show does nothing; shortcuts appear only in tooltips
(S, V, Z, I, B, D, Esc, Shift+B).

- **Change:** `?` opens a sheet with every shortcut, in the editor and in the
  show, built from the same registry as UX-10.
- **Done when:** the sheet lists every shortcut the key handlers actually bind.
  A test compares the sheet against the handlers.

##### UX-12. Use one word for the right-hand panel — P2 · S

The UI calls it *Design & content*; the render hint and some tooltips call it
*the inspector*. Pick one word and use it everywhere.

#### Phase 3 — fewer controls

About 30 controls sit around the slide before you touch it. Google and Figma
show a third as many. Start this phase only after UX-10.

##### UX-20. Move the panel's 6 slide actions into a right-click menu — P1 · M

Undo, Redo, Copy, Paste, Duplicate and Delete sit at the top of the right
panel. They already have shortcuts, and they act on the whole slide, not on
the content being edited.

- **Change:** a right-click menu on rail thumbnails and on the canvas, plus the
  palette. The panel keeps Theme, Review, Artwork, Arrange and Header & footer,
  or moves those into the Look sub-tab.
- **Done when:** the panel's top row is gone, and every one of its actions can
  still be reached by right-click, by shortcut and from the palette.

##### UX-21. One Present ▾ split button — P1 · S

The header has four ways to start a show: Teacher Presenter, Rehearse, Host live
and Present.

- **Change:** Present is the main button; the arrow opens Presenter view,
  Rehearse with a sample class and Host live. Host live may deserve to stay
  its own button, because the room is the product. Decide when building it.

##### UX-22. One route to deck settings — P2 · S

The header's Settings, the rail's ⚙ and the panel's Theme all open the same
settings. Keep one button (the header) and one palette entry.

##### UX-23. One route to insert things — P2 · M

There are four insert buttons in two places, and each opens a modal:
`+ Slide`, `+ Activity`, `+ Add activity` and `+ Item`.

- **Change:** one **Insert** control per place, following Google's March 2025
  insert sidebar and Figma's bottom toolbar. It could be a panel that stays
  open, with tabs for Slides, Activities and Items.

##### UX-24. Say where the work is saved — P1 · S

The README says the header should read **Saved in this browser**. On screen it
is a small dot next to the Library chip. Show the words, and link them to
Export as the README describes.

#### Phase 4 — editing on the slide

##### UX-30. Outline editable blocks on hover — P2 · S

`.canvas-editable` has a `title` tooltip but nothing visible, so you can't see
that a block can be edited until you click it. Draw a thin outline on hover, as
Google and Figma do.

##### UX-31. One text, two places to edit it — P3 · S

The words can be edited on the slide or in the panel field. Keep both, but make
it clear they are the same text, for example by highlighting the panel field
while the slide is being edited.

#### Phase 5 — deck structure

##### UX-40. Sections in the rail and the sorter — P2 · M–L

The demo deck has 97 slides, and lectures run to 70. Figma's grid rows,
Keynote and PowerPoint all offer sections. Section-break slides already exist;
the rail could group and fold slides under them.

- **Needs:** a model field (possibly none: sections could be derived from
  section-break slides), folding in the rail, section headers in the sorter,
  and moving a whole section at once.

#### Phase 6 — presenting

- **UX-50. Number + Enter to jump — P2 · S.** Google and reveal.js both do
  this. Depends on UX-04.
- **UX-51. `O` overview grid while presenting — P2 · M.** reveal.js and Slidev.
  Reuse the sorter's grid, read-only, and click a slide to jump to it.
- **UX-52. Pacing timer — P2 · S–M.** In the presenter pop-out: time elapsed
  and time left, and optionally a colour for whether you are ahead or behind
  (reveal.js).
- **UX-53. `W` for a white screen — P3 · S.** Google has it. `B` already blanks
  the screen to black.

#### Phase 7 — the room

Items UX-60 to UX-62 touch `js/live.js` and `server/server.js`. Coordinate them
with whoever is working there, as
[improvements-backlog](#status-by-series) items 8, 10 and 11 already do.

- **UX-60. Hide the answer bars until the reveal — P1 · M.** `Live.revealed`
  already controls whether the correct answer is marked. Add a setting for each
  question, *results: live / on reveal*, so the room doesn't just follow the
  majority. Figma's alignment scale and Mentimeter's "responses on click" do
  this.
- **UX-61. Lock all phones — P2 · M.** Lock now, or lock on a countdown (Pear
  Deck). Builds on Shift+B blank phones
  ([improvements-backlog #6](#status-by-series)).
- **UX-62. Show who has left the tab — P2 · M.** Nearpod's red dot. Phones
  report a `visibilitychange` event, and the teacher's room view shows it.
- **UX-63. Lobby and nicknames — P3 · M.** Needs a decision.
- **UX-64. Student-paced mode — P2 · L.** Needs a decision.
- **UX-65. Per-student takeaway — P3 · M–L.** Needs a decision. "My saved
  slides" on the join page is halfway there.

#### Phase 8 — accessibility

- **UX-70. Labels for icon-only controls — P1 · S–M.** `index.html` has 92
  buttons and only 35 `aria-label`s, and 80 elements rely on `title` alone.
  The show's icon-only HUD matters most here.
- **UX-71. Type under 12px — P2 · S–M.** 56 CSS rules set type at 9–11px, or
  around 0.6–0.72rem. Rail labels and panel captions are hard to read at 100%
  zoom. Raise the minimum to 12px, and check the result against the visual
  baselines.
- **UX-72. Keyboard-only pass — P2 · M.** Go through every modal, the panel
  tabs and the slide editor without a mouse. Do it after UX-02.

---

### Not doing

These conflict with the README's rule, "typed layouts, not a freeform canvas",
or are a product in their own right:

- A Figma-style freeform design mode
- `.pptx` import and export in both directions
- Gamma-style cards whose layout reflows to fit the screen
- Several people editing the same deck at once

### Code audit (CA-)

- **CA-01.** `Store.save()` returns `false` (`src/storage.js:182-185`), but
  `touched()` and `flush()` (`js/editor.js:98-114`) call `SF.Shell.stored()`
  whatever the result. When a save fails, the header should say so loudly and
  offer Export. CA-07 and CA-08 make a full storage much more likely.
- **CA-02.** At minimum, listen for `storage` events, and when the deck you
  have open is changed in another tab, show "This deck changed in another
  tab — reload?". Also stop `openDeck` from saving a deck that has no edits
  pending.
- **CA-03.** `src/editor/arrange.js:428-472`: `beginDrag` must bail out when
  `e.target.isContentEditable`, or when an inline edit is open on that block.
- **CA-04.** Call a debounced `touched()` on `input` during an inline edit, or
  have the `beforeunload` flush end any open inline edit first.
- **CA-10.** `runIndexFor` in `js/editor.js:2189` must skip `s.hidden`, just
  as `buildRunDeck` does (`src/model.js:1222`). This is a one-line fix plus a
  test.
- **CA-11.** Duplicating or re-inserting a game should clone it (the way paste
  already does), or compiled ids should include the embedding slide's id.
- **CA-20.** Clamp to `LATTICE.rows` and `LATTICE.cols` in `applyRegions`
  (`src/render/lattice.js:311`), and check `design.regions` in
  `normalizeSlide`. The `cards-rows` template already declares rows 5–19.
- **CA-21 to CA-24 are the three-arrangement-systems problem from
  [canvas-as-nucleus.md](canvas-as-nucleus.md), now visible as bugs.** The lab
  lattice now lives only in `modular-canvas/preview.html`. The two systems that
  still run on slides are compositions and regions, and they act on the same
  slide one after the other. No slide gets exactly one owner for where its
  blocks go. The fix is structural: either a region map turns off the
  composition's body CSS, or compositions declare their slots in lattice
  coordinates using the real block keys. Decide this before adding any more
  compositions.
- **CA-25.** `src/editor/artwork.js:190`, `:328`: measure scale from `.slide`,
  as Arrange does at `arrange.js:452`.
- **CA-30.** Fix this with UX-03 in one place: an editor-mode flag on render,
  and every "Add …" prompt checks it. Add a visual baseline of an empty slide
  under `#player`.
- **CA-40, CA-41.** `src/editor/customize.js:577-579`: actually apply the
  format (reuse `bind`'s handler, line 157), and add `if (e.isComposing) return;`
  before the Enter check.

### The 13 September review (#1–20)

#### 1. Present button clipped — **done, `18899f7`**

`.topbar` already wrapped; `.header-actions` in `studio.css` did not. At 375px
that row wanted 383px in 357px of space and ran off the edge, taking Present
with it. Now wraps rather than shrinks, because the labels are translatable.

Verifying it turned up the same defect one element over: the File menu is 205px
anchored left of a button two thirds across, so it ran to 400px and clipped
every item. Anchored right below 800px.

Costs 375px a taller topbar — five rows, 218px, Present alone on the last. Not
clipped, but tall. Tightening it means shrinking buttons, which trades against
item 2, so it waits on that decision.

#### 2. HUD tap targets — **the finding was mostly wrong**

Reported as "27 buttons at 36×36 against a 44px floor". Two errors in that.

`customize.css` already sizes them **42×42**; the `.hud button` rule in
`app.css` is overridden. The 36×36 I measured only applies below 380px, where
`@media(max-width:380px)` shrinks them on purpose — and it has to, because nine
buttons at 44px need 444px of pill and a 375px phone has nowhere to put it.
Someone had already worked that out. I measured at 375px and read a deliberate
trade-off as neglect.

It also does not interact with item 1: the HUD is the presentation pill, not the
studio topbar. Two different elements.

What was actually left: 42px is two short of the floor on a touchscreen. Fixed
for coarse pointers above 380px only. A cursor keeps the tighter bar, and the
narrow-screen shrink is untouched.

#### 3–5. Exploration code, from the review of `84d7527`

- **3** `js/explore.js` — the drag handler calls `command()` per pointermove,
  which calls `syncPresenter()`. That builds a full state payload and posts it.
  A drag fires at display rate. It early-returns with no presenter window open,
  so it is invisible in testing and bites in the one configuration a lecturer
  actually uses.
- **4** `js/explore.js` — `slide.exploration = config(slide)` runs as a side
  effect of drawing the inspector, replacing the object every repaint without
  calling `changed()`. Line 125 at `84d7527`; line 134 in the working tree after
  the `onerror` fix shifted it. Pin by commit, not by line.
- **5** `src/deck/exploration.js` — `explorationValue()` normalises its config on
  entry, so plotting a 101-point curve normalises 101 times.

#### 6. Blank the phones

`toggleBlank` only toggles a class on the projector root. `join.html` has no
concept of blank or frozen — the only "blank" in it is the *Fill the blanks*
game label. Freeze is the same story: it stops wall navigation, not phones.

Under-scoped at first as "a broadcast flag and an overlay". A phone rejoining
mid-blank has to arrive blanked, so it is **room state on the server**, the same
shape as `room.reactions`. Name it **Blank phones** in the HUD: `B` already
means blank and teachers will assume it covers both.

#### 7. Gate ✋ and ?

Corrected during the discussion: these are **not** ungated. `server.js` caps
each player at five open questions, and dismissed ones are not counted against
them. Pace signals have their own handling. What is missing is *junction*
gating — open the channel when the deck is at a check-in, not continuously
through explanation. Reactions already have both a host toggle (`room.reactions`)
and a per-slide `acknowledged` guard; that is the pattern to copy.

If the rule is "only when invited", **Got it** should be gated the same way.
The ♡ bookmark can stay always-on unless it turns into fidget chrome.

#### 9. Progress and score on the phone

Corrected during the discussion. The header score is **already hidden** outside
question and result screens, by `css/learner.css:29`:

```css
body:not([data-screen=scQuestion]):not([data-screen=scResult]) #hdrScore{display:none}
```

An earlier claim that students stare at a phantom "0" through the word cloud was
wrong — it came from misreading `join.html:29` as `learner.css:29`. Two files,
same line number.

So there are two separate asks, and only the first is small:
- **progress** `3 / 4` during a check, where scoring is already the subject
- **persistent current + total** while listening, which is the bigger change and
  the one that needs a teacher control

#### 11. Coda

Not a missing feature — a **wrong sequence**. `finalScores` appends a results
slide *after* the last authored slide. The intended shape is exit ticket
penultimate, personal wrap last.

Open design question, unresolved: the wrap on the final slide competes with the
teacher's closing words, and twenty-four phones lighting up at once is a social
event whether or not that was intended. The alternative is to let the wall carry
the ending and have the personal wrap waiting in **My saved slides**, which
already persists under `slideforge.saved.*`. Blocked on a privacy decision:
names, anonymised, or place-only.

#### 12. Visual baselines for slide layouts

All 168 baselines are game boards — 24 styles × 7 themes. **No slide layout is
covered**: not chart, gallery, before/after, explore, simulation, cards,
keywords or split.

Precision, corrected during the discussion: the layouts are not untested. There
are logic tests in `charts.test.js` and `exploration.test.js`. What is missing is
**pixel and layout** coverage. Every layout bug found this session — the clipped
fourth card, the clipped caption, the clipped line label, the clipped gallery
credit — was caught by eye, and none would be caught if reintroduced.

The runner's header comment said 144 while it ran 168; corrected.

---

#### 18. "Add image detail" — **retracted, there was no bug**

Reported as: clicking **Add image detail** on an Explore slide adds nothing.
That was wrong. It works — add, edit, add again, remove, all persist, and an
earlier detail survives removing a later one.

The cause was my probe, not the app. I selected the button with
`find(b => /Add image detail/.test(b.textContent))`, and **two** buttons match
that text: the real one in the inspector, and a card in the "Try another
layout" grid whose handler is `SF.prepareLayout(s, type)`. `find` returned the
layout card every time, so I was clicking "switch this slide to the Explore
layout" and then asking why no hotspot appeared.

What makes this worth writing down is that every check I ran **corroborated**
the wrong conclusion:

- the handler ran and did not throw — true, it was the layout-switcher's
- the model preserved a pushed spot — true and irrelevant
- the slide object was stable across redraws — true and irrelevant
- reverting to `HEAD:js/explore.js` reproduced it — of course; the same probe
  clicked the same wrong button

Four pieces of consistent evidence and a reproduction against a known-good
build, all of it downstream of a premise nobody checked. The check that would
have caught it in the first minute was counting the matches:
`document.querySelectorAll` for that label returns two.

- **13 Sep** — Item 9 done, with one substitution worth flagging.

  **Progress** was the straightforward half: the phone said "Question 3" with no
  denominator because only the host has the deck and nobody was sending the
  count. It now travels with the question, and the phone says "Question 3 of 4"
  — or falls back to "Question 3" when the host did not send one, rather than
  inventing a total.

  **The score chip shows a tally, not points.** The ask was "current score and
  total score"; points have no honest denominator to a learner mid-lesson, and a
  raw points figure only means something held against somebody else's. The
  server already keeps `correctCount` and `askedCount` per player for the
  report, so the chip is now **"1 / 2"** — their own, readable about themselves,
  and the denominator grows as questions are asked whether or not they answered.
  Points are still on the result screen, where the standing lives.

  Checked first that a denominator would even be honest: a correct answer gains
  at most `question.points` (the speed multiplier tops out at 1.0), so nothing
  can exceed its own total.

  Verified live: "Question 1 of 4" with an empty chip before anything is asked,
  "1 / 1" after a correct answer, "1 / 2" after a missed one.

#### 19. A host refresh destroyed the live room — **done**

Reproduced before touching anything: the teacher refreshes mid-lesson and every
phone in the room gets *"The host disconnected"* and a **"You won!"** screen,
because closing the room runs the end-of-game path. The PIN dies with it.

The asymmetry is what showed it was never a decision. A **player** who drops
keeps their seat — socket set to null, `resumeToken` lets them back in, the room
carries on. A **host** who dropped hit `closeRoom` on the next line. The
machinery to survive a disconnect already existed; the teacher just never got
it.

Now: the server holds the room for 90 seconds, issues the host a token like it
already issues players one, and accepts a `rehost` that proves it. The host
client keeps `{pin, token}` in sessionStorage — per tab, so a reload walks back
in and a fresh tab cannot quietly take over someone's room — and tries to
resume at boot. Phones say nothing for the first six seconds, because a banner
that flashes up and vanishes is worse than the pause it describes.

Three of my own bugs on the way, all found by testing rather than reading:

1. **The deck-id guard.** I stored the deck id and refused to resume unless it
   matched the deck open at boot. `Live.host` is handed a *compiled run deck*,
   whose id is not the authored deck's, so it never matched — and the guard
   deleted the very token it was meant to protect. Removed: the server's token
   check is the real gate.
2. **`forgetRoom()` in a shared case body.** `case 'sessionReport':` and
   `case 'sessionClosed':` fall through to one body. Dropping the call in
   unguarded meant every routine session report wiped the token, so the room
   was held open and the only key to it was thrown away a second after the
   lesson started.
3. **Coming back dead.** `rehosted` restored the pin but not the running state,
   because `Live.active` is set by `begin()`, which also tells the server to
   start. Split the local half out so returning can use it without starting the
   lesson twice.

Server log from the passing run: `host away — holding for 90s` then `host back`
in the same second; a separate abandoned room closed when its 90s expired.

#### 20. Refresh recovery — B, C and D fixed

- **Presenting** — the tab keeps the compiled run and current slide in
  `sessionStorage`, so a refresh reopens the presentation at the same position,
  including inside an embedded game. Explicit exit clears it. Rehearsals are
  not restored. Browser fullscreen still needs a user gesture after reload.
- **A student's phone** — a saved identity now rejoins automatically on load.
  Typed-PIN joins also remember the PIN; an explicit URL PIN takes precedence.
  Ended and removed seats lose their token as before, and a fresh tab has no
  identity to reuse.
- **The editor** — selection is stored per deck by slide id, so reorder does
  not change the selected slide. A deleted selection falls back to slide 1.

The restored presentation renders before host recovery wires slide events, so
reloading does not resend the current question or start a new round. Rehosting
restores the live controls and quiz navigation gate.

Verified with `node tools/smoke/refresh.mjs`: editor reload/reorder; compiled
presentation position and explicit exit; typed-PIN and QR learner rejoin; host
reload with the same PIN and slide; reload during a question with an answer
already submitted, followed by teacher reveal; fresh tabs and ended rooms.
All 311 unit tests pass. `npm test` remains blocked by the two existing nullable
`pill` errors in the separate spontaneous-activity work in `js/player.js`.

---

## Lab improvements

| ID | Item | Status |
|---|---|---|
| LAB-01 | Visible bullet controls, one-to-four-card chooser, themed three-column slide header | Done · 24 Sep 2026 |
| LAB-02 | New slides inherit the AI Awareness flagship frame; Header inserts it on other slides | Done · 24 Sep 2026 |
| LAB-03 | New flagship slides start with editable text at left and an image at right | Done · 24 Sep 2026 |
| LAB-04 | Add one to four A–D choice boxes at the flagship’s fixed grid positions | Done · 24 Sep 2026 |
| LAB-05 | Add one to six numbered rows that fit the flagship list area | Done · 24 Sep 2026 |
| LAB-06 | The Layout bank built from lab builders (`fromSlideForge.ts`, `tools/lab-layout-bank.mjs`): every SlideForge chart idiom (`engine/chartKinds.ts`), Explore zooming per hotspot, Flip to facts, the gallery pile, a Before / after wipe and a Simulation dragged in Preview, video slides that play; Slide designs in the left panel | Done · 24 Sep 2026 · `5354e29` |
| LAB-16 | Text effects and a text block: outline, outline only, gradient fill, shadows, glow, highlighter, word spacing; Scramble and Count up entrances, a typewriter cursor, random order; Safari draws the blur and white logos | Done · 26 Sep 2026 · `2885d4f` |
| LAB-17 | Default slides move plainly: no blurred word motion or Blur in across the layouts, designs and the lab's originals; bullet lists build a point per click with the earlier points dimmed | Done · 26 Sep 2026 · `d8b981e` |
| LAB-18 | Week 3 · Data Abstraction as a lesson, and ten chart-experiment kinds written once for both engines: a table melted wide to long, grouped and stacked bars into sorted totals, lines with a gap that drops into a derived balance, a 3D default to rescue, the pie's variants, unit charts counted into frequency | Done · 27 Sep 2026 · `39d9e95` `5a7167d` |
| LAB-20 | Remotion-Studio-style timing in the Lesson studio: a timeline under the canvas (each layer's entrance, line steps, loop and exit as bars, click markers, a frame-accurate playhead) and Export → Video (.mp4, 30 fps, builds clicked on a hold, H.264 encoded in the browser). Open: 1:1 and 9:16 (typed layouts do not reflow), video clips in the video, audio | Done · 25 Oct 2026 · `d6214894` |
| LAB-21 | Motion clips (`tools/motion/`) take three habits from the Remotion motion studio: named cues for every start time, 1:1 and 9:16 as their own compositions (`--format`), and a critic in a fresh context reviewing the sheet | S | Done · 25 Oct 2026 · `c0dbb33b` |

## Story designs

The plan is [story-designs-plan.md](story-designs-plan.md). The worked example is Mark Martin's Air Pollution Project deck (`assets/air-pollution/`, `?lesson=air-pollution-story`): 27 editorial slides in the lab's format, built by script, that nobody could yet build in the studio.

| ID | Item | Status |
|---|---|---|
| SD-01 | Quick wins: Frontiers Series palette; Fade for text (Left, Right, Bottom, All over) on a picture's Design tab; the shape gradient Angle says which way it runs. Open: one gradient convention for shapes and text (migration), the worked example on the deck's header and footer | In progress · 10 Oct 2026 |
| SD-02 | The Story design set: cover, photo hero, big-number row, number and why card, comparison bars, photo mosaic, steps and picture, logo wall, app showcase, two routes, wall of phrases, closing question. All twelve in Slide designs → Story designs, edited in the Slide panel | Done · 10 Oct 2026 |
| SD-03 | Pictures stored on the server, featured lab decks in the Library, a Publish action | To do |
| SD-04 | An AI story builder that fills the Story designs from a brief and photos, sources kept in the notes | To do |

## The lab as the engine

The plan is [lab-engine-plan.md](lab-engine-plan.md): one shell driving one engine, with one deck format, one player, one live host and one registry. It runs from M0 (discovery) to M14 (deleting the classic game, activity and live code). M15, removing the classic Lesson studio, needs its own plan.

| ID | Item | Status |
|---|---|---|
| ENG-01 | The lab registers as the shell's engine, and games, activities, audience feedback and live rooms run natively in it. Milestones M0–M14, with review gates after M0, M7 and before any deletion. M5 done early, in the form the plan's "M5 — status" records (`7b7a67e`) | In progress · M14 deletion done 13 Oct 2026 ([m14-deletions.md](games/m14-deletions.md) section 6) |

## From Claude Slides

The analysis is [claude-slides-lessons.md](claude-slides-lessons.md): what the slide-deck Artifact type built into claude.ai does that SlideForge could learn from, mostly how it is built for an AI to write. Order: CS-03, CS-01, then CS-02 and CS-05.

| ID | Item | Status |
|---|---|---|
| CS-01 | The lesson file ([lesson-format.md](lesson-format.md), `lab/src/decks/lessonFormat.ts`, `fromLesson.ts`): title, section, statement, bullets, cards, keyfact, keywords, stats, compare, table, quote, split, timeline and quiz, with notes, hidden, ids and factCheck. Import in SlideForge and the studio. Open: more layouts (charts, diagrams, live figures, other games) and export | In progress · v1 done |
| CS-02 | `lab/src/designs/designCheck.ts`, shown in the Slide panel. Not built: the footer band and the vertical budget as rules, and the checks inside the AI writers | Done |
| CS-03 | A placeholder convention for facts nobody supplied (`[€__]`, `[source __]`), a per-slide "not yet checked" mark, a ? on the filmstrip, and a line in the show's toast when Present or Host live opens, with the list in Status. Open: the lab's AI writers | Done · 9 Nov 2026 · `b0fa402b` |
| CS-04 | Decided: a copy in the deck (`deck.themeCopy`, `layouts/style.ts` `themeOf`, `newerTheme`, `pinTheme`), offered in the theme picker | Done |
| CS-05 | An outline step for AI-built lessons (sections, one sentence and a timing each, live moments), edited before filling; with SD-04 | To do |
| CS-06 | A shared lesson opens at `#slide-N`, its address follows the slide, and Link copies it. A signed-in teacher's studio share is kept in their account (`supabase/migrations/0002_shares.sql`), survives app updates, and can be for signed-in teachers only; the viewer reads it through `get_share()`. Comments on a slide were dropped (Mark, 10 Nov) | Done · tried by Mark |
| CS-07 | File → Export → Send to…: a PowerPoint (pictures or editable text) or a PDF of the student copy, made, then handed to the share menu on a second click. The PDF writer is `lab/src/export/pdf.ts` | Done |
| CS-09 | A gentler start: a guided first lesson, or a simple mode that hides advanced panels | To do |
| CS-10 | More interface languages | Needs a decision |
| CS-11 | Slide limits (`lab/src/core/limits.ts`): 200 layers, 150 KB per drawing, 2 MB per picture or video, 5 MB per slide; warned, never refused | Done |
| CS-12 | `lab/src/core/version.ts`: `DECK_VERSION`, `upgradeDeck` run by `loadDeck`, and the newer-studio warning | Done |
| CS-13 | `lab/src/core/needs.ts`: `lessonNeeds`, said in the show's opening notice (`app/factsWarning.ts` `showNotice`) | Done |
| CS-14 | Step 1: `lab/src/app/pictureStore.ts`. Step 2: the relay's `/api/share/<id>/picture/<n>`, `supabase/migrations/0003_share_pictures.sql`, `js/share.js` `splitPictures`, the viewer's `withPictures` | Done · needs the migration |
| CS-15 | The widget layer (`lab/src/kinds/widget/`, `lab/src/engine/widget.ts`), run by the show (`show/Show.tsx`) | Done |
| CS-16 | Photo search with the credit kept | To do |
| CS-17 | `lab/src/kinds/icon/`, `lab/src/kinds/connector/`, `lab/src/core/connectors.ts` (run by the store's `mutate`), `tools/lab-icons.mjs` | Done |
| CS-18 | `lab/src/engine/web.ts`: `LayerKind.web`, `webContent`; the show's one overlay path (`show/Show.tsx`) | Done |
| CS-19 | `LayerKind.readsSlide`, `RasterFn`'s `slide`, the renderer's cache keyed by the slide's layers | Done |
| CS-08 | A request box in the Lesson studio: the teacher asks for a change to a slide or the lesson in words, the AI edits it through CS-01's format, and the change is one undo step | To do |

## Change log

### 29 November 2026 — IPDV Week 11: Is it fair? Does it work? (ethics and evaluation)

- **The lecture.** 56 slides, built by `tools/build-ipdv-week11.js` (key `ipdv-ethics-w11`), with a tutorial and a chart-audit activity. It works on London's air, not the AE2 topic. It asks two questions: is it fair (ethics), and does it work (evaluation). It has five stops, a recap that asks before it shows at each stop, the AE2 peer review from the brief, and the course route with Week 12 (web apps and AI) as the final week. The coverage map shows its gaps in two greys and never in a colour that reads as clean air or as danger. Plan and change log: [ipdv-week11-plan.md](ipdv-week11-plan.md).
- **Shared pieces it needed.**
  - The code-and-chart demo can show a notebook cell's output beside the code, with a caption band (`chart: 'output'`, `src/figures/codechart.js`).
  - A classic deck's stats slide can ask for the Stat panels layout (`design.statStyle: 'panels'`).
  - A reveal's tag pill is sized from its letters.
  - The design check leaves the theme's brand eyebrow out of the size rule, and warns about shrinking only below 54px.
  - The slide panel's notes are keyed by place, so one slide's notes no longer stay on the next.

### 20 November 2026 — Wave 4 of the first-run review (polish)

- **Plain labels:** the editor's animation, layer and spacing labels are in plain words.
- **Warnings where you edit:** the design check shows on each thumbnail, at the top of the slide panel, and above the selected item.
- **Presenter:** the Teacher Presenter shows how many click reveals are left.
- **PowerPoint:** exports carry each Flip to facts back as its own slide.

Also:
- **Bold or accent on selected words:** `**…**` and `==…==`, with B or ⌘B and the highlighter or ⌘E.
- **Advanced fold:** expert design controls are folded away.
- **Native PowerPoint:** tables and simple charts export as PowerPoint's own.

Left: default transitions by slide type and committed studio baselines ([first-run-review.md](first-run-review.md) section 3).

### 20 November 2026 — Wave 3 of the first-run review (FR-08, FR-10, FR-11)

- **FR-08 Builds:** the lesson file's `build` reveals items a click at a time, and the `pictures` layout swaps a figure's steps in one frame.
- **FR-10 Overflow:** a slide past its layout's cap carries on over more slides, with a warning.
- **FR-11 More layouts:**
  - 13 more layouts in the lesson file, and a palette's id as `theme`;
  - the starter screen copies an AI prompt built from the format and builds the pasted reply.

Still to do:
- FR-09 (quiz answers on the question's slide), for the games session;
- FR-07, the unified catalogue;
- the Week 4, 5 and 7 builders moved onto `pictures`;
- a deck → lesson-file export.

### 20 November 2026 — Wave 2 of the first-run review (FR-05, FR-06)

- **FR-05 One floor and one scale:**
  - text no longer shrinks under 36px (18pt), where it used to go down to a quarter of its size;
  - the design check warns under 36px, and when words run past their box even at the floor;
  - `layouts/scale.ts` names the steps, and no gallery layout sets words under the floor.
- **FR-06 Readable themes:**
  - the built-in themes have quiet and loud grounds, and lesson files and starters vary them;
  - accents used as words, and every palette ground's ink and quiet text, are deepened to read at 4.5:1;
  - one test covers every theme and palette.

Still to do: FR-07, the unified catalogue. It waits for the layout work in progress in `catalogue.ts` and `system.ts`. Details are in section 3 of [first-run-review.md](first-run-review.md).

### 20 November 2026 — Wave 1 of the first-run review (FR-01 to FR-04)

[first-run-review.md](first-run-review.md) is a ten-part review of the path from a first visit to a finished deck. Wave 1 of its plan is built:
- **FR-01 Starter screen:** a new deck opens on eight starters, or a blank slide in a theme.
- **FR-02 Neutral starters:** written as lesson files on the studio's own layouts, with placeholders where facts go.
- **FR-03 Change layout:** a slide keeps its words and pictures in another layout, and the leftovers go to the notes.
- **FR-04 Teacher only:** a slide stays in the show and leaves the student copy. Teacher-copy notes are no longer clipped.

The Library calls its shipped decks Example lessons, and leaves out earlier versions and student copies.

Open: Waves 2–4 (one type scale and theme type, a unified catalogue, builds in the lesson file, quiz answers on the question's slide). Wave 1's follow-ups are listed in section 3 of the review.


### 11 November 2026 — The CS review closed: each limit said once, sizes in true bytes (CR-70 to CR-82)

- **One place for limits:** what a share may carry is said once, in the studio, and SlideForge asks it.
- **True sizes:** sizes are the bytes a picture holds, and the widget and video limits are each one constant.
- **Smaller fixes:**
  - a lesson's internet need is read from any address on another site;
  - the PDF refuses a page that isn't a JPEG and keeps any title's letters;
  - deleting a lesson sweeps its pictures;
  - Send to… says it may download.
- **Tests:** ones that could not fail were replaced.

**All eight batches are done.** Run `0004_share_limits.sql`, then `supabase/tests/shares.sql`. Commit `5ed7bf28`; details are in [cs-review-fixes.md](cs-review-fixes.md).

### 10 November 2026 — A change costs what it touches (CR-64 to CR-69, CR-74)

- The lesson's text sizes are measured again only for the slide that changed.
- A connector is drawn again only when a layer it joins moves, and connectors are synced only on the slides a change touched. A drag step went from 3.1 ms to 0.07 ms on 150 slides.
- The filmstrip's badges are memoised.
- The handout and PDF draw only their own pages.
- CR-69 needed no change. Commit `17d07e39`; details are in [cs-review-fixes.md](cs-review-fixes.md).

### 10 November 2026 — Shares that hold up, a viewer that says what is missing, tighter rules online (CR-49 to CR-63)

- **Uploads:** a share is remembered before its pictures go, and a dropped request is tried again. A failed share is taken down, or the teacher is told a copy was left.
- **The viewer:** it says which pictures are missing, follows a pasted slide link, and sends no anon Bearer token.
- **Supabase:** `supabase/migrations/0004_share_limits.sql` adds size and kind limits, reads `is_teacher()` from the confirmed account, and sets the policies as Supabase advises. Run it in the SQL editor after 0003, then `supabase/tests/shares.sql` to check the rules.

Commit `f9b4e6b6`; details are in [cs-review-fixes.md](cs-review-fixes.md).

### 10 November 2026 — Relay shares refused early and plainly, the shelf kept in bounds (CR-41 to CR-48)

- An oversized upload now gets its 413 and reason, and a stranger's upload is turned away before it is read.
- A refused share no longer pushes others off the shelf, and the shelf's pictures are capped.
- Pictures are served as themselves and cached.
- A relay share without a disk is called a quick share where its link is made. Commit `12e02e30`; details are in [cs-review-fixes.md](cs-review-fixes.md).

### 10 November 2026 — Widgets ask first, the show's frames wait, the design check reads truly (CR-25 to CR-40)

- **Widgets:** a widget from someone else's lesson asks before it runs (decision D1). A clicker's keys pressed inside a widget reach the show. Try It waits for typing to settle.
- **The show:** a frame on the back face, or waiting for its click, comes in with its still, and a rotated one turns with its box.
- **The design check:** it compares contrast unrounded and reads a note's own panel. It also checks only layers on the same face, says nothing over a blend, and reads more colour formats.
- **Facts:** the Status row clears once every fact is checked. Code isn't taken for a placeholder, and a malformed mark no longer crashes the filmstrip.

Commit `67497305`; details are in [cs-review-fixes.md](cs-review-fixes.md).

### 10 November 2026 — Lesson files and icons: safer names, older icon names, the licence shipped (CR-14 to CR-24)

- A layout or icon named `constructor` is refused instead of crashing.
- A `keywords` slide refuses a seventh term instead of dropping it.
- A quiz's own slide ids are taken.
- A file with a slightly wrong `format` gets the lesson reader's problem list.
- Lucide's older icon names work, and an unknown icon imports as a marked square.
- Icons draw polylines and filled dots.
- Lucide's and Feather's licences ship with the app. Commit `638f9f05`; details are in [cs-review-fixes.md](cs-review-fixes.md).

### 10 November 2026 — Connectors survive copies, hidden and rotated layers (CR-08 to CR-13)

- A duplicated slide, a slide inserted from the gallery, or a copied group now keeps its connectors joined to the copies.
- A connector to a hidden layer counts as lost.
- A rotated layer is joined at the edge it is drawn with.
- Double-clicking a connector no longer opens its layer ids as words.
- CR-12 needed no change. The lab's test build no longer runs some test files twice. Commit `959e80c9`; details are in [cs-review-fixes.md](cs-review-fixes.md).

### 10 November 2026 — Saving holds up when the browser says no (CR-01 to CR-07)

- A lesson with pictures now saves on a plain-http page on the school network.
- A full browser storage now fails a save with its reason, instead of holding up every save after it.
- A lesson from a newer studio opens exactly as it came and isn't saved over.
- Builders write the current deck version, and the share viewer upgrades old shares. Commit `0e0639a4`; details are in [cs-review-fixes.md](cs-review-fixes.md).

### 10 November 2026 — The CS work reviewed, and a plan to fix what was found

- Twenty reviewers each read one part of CS-01 to CS-19 against the docs for what it uses. Their findings that hold up are in [cs-review-fixes.md](cs-review-fixes.md) as CR-01 to CR-82, in eight batches with a test for each bug. Three choices wait for Mark (D1 the widget and the internet, D2 the relay's disk, D3 unknown icon names).

### 10 November 2026 — A lesson keeps its theme until you take the new look (CS-04)

The decision: a copy of the theme in the deck, rather than versioned themes in the studio, so a lesson carries its own look into exports, shares and offline, and nothing has to keep old themes (`a328676e`).
- **Kept in the deck.** A lesson on a built-in theme keeps `deck.themeCopy`, taken when the theme is applied or a lesson file is imported, and `themeOf` reads it (`lab/src/layouts/style.ts`). A change to the studio's theme, like Paper's new default on 25 October, no longer reaches into lessons already made.
- **Older lessons** are pinned to the look they have the first time they open (`pinTheme`, from `loadDeck`).
- **Offered, not applied.** When the studio's version differs from the lesson's copy, the theme picker (Layouts → Theme) says so and offers **Use the new look**, which restyles every slide and takes the new copy; undo puts the old look back.
- Style guides were the deck's own already and are unchanged.
- **Checked:** `lab/tests/theme-copy.test.ts` (3 tests; the lab's 452 pass), the root `npm test` (656 of 657, the usual `output/notebooks` failure); in the studio, applying Navy kept a copy, a changed copy brought up the offer, and Use the new look restyled the slides and cleared it.

### 10 November 2026 — A share's pictures sent apart: the 7.5 MB limit lifted (CS-14, step 2)

A Lesson-studio share now carries its pictures apart from its lesson (`c5549eb2`). The lesson goes first, holding `pictureCount` where its pictures were, then each picture in a request of its own. The limit is now 7.5 MB for the slides' words and 7.5 MB for each picture, with 100 MB for the pictures in all (`js/lab-engine.js` `studioShareDeck` says which one a lesson breaks).
- **Signed out (the relay):** `POST /api/share` takes how many pictures follow; `PUT /api/share/<id>/picture/<n>`, with the share's key, stores each in `SHARE_DIR/<id>/`; `GET` reads it back. Withdrawing a share, or the shelf pruning its oldest, takes its pictures too. Still lost at a deploy without a disk, as relay shares always were.
- **Signed in (Supabase):** `supabase/migrations/0003_share_pictures.sql` adds `share_pictures`, deleted with its share, written only by the share's owner and read through `get_share_picture()`, which hands a private share's pictures only to a signed-in teacher.
- **Safety:** if a picture cannot be sent, the half-made share is taken down again, so no link goes out with pictures missing. The viewer fetches the pictures from wherever the share came from, four at a time; a picture it cannot get is left empty and noted in the console. Shares made before this, pictures inside, read as before.
- **Checked:** `tests/share-pictures.test.js` (2 relay tests through a real server), `lab/tests/viewer-pictures.test.ts` (3 tests), the updated `tests/lab-engine-default.test.js` (each limit); the root `npm test` (the usual `output/notebooks` failure only). In the browser, signed out, a lesson with 8.5 MB of pictures (over the old limit) shared, uploaded its three pictures one by one, and opened in the viewer at slide 2 with its picture.
- **Needed:** run `supabase/migrations/0003_share_pictures.sql` once in the Supabase SQL editor. Until then a signed-in share with pictures fails with a message, and is taken down; signed-out shares already work.

### 10 November 2026 — Design rules the editor checks (CS-02)

Claude Slides' written design rules are now checks in the Slide panel's **Design check** (`lab/src/designs/designCheck.ts`, `a78cdd3a`). Each says what to do; nothing is refused or changed.
- **Size:** text drawn under 24px on a 1080-high slide, after its fit and fit group. The header and footer are left out.
- **Contrast:** text under 4.5:1 on the flat colour behind its middle (a solid ground, an opaque shape, or the slide's background), 3:1 at 44px and up. Over a picture, a video, an effect or a gradient nothing is said, since the colour behind cannot be read.
- **Shrunk to fit:** text drawn below 80% of its set size to fit its box: too much on the slide, so split it rather than shrinking the words.
- **Type scale:** said once when a lesson's text uses more than six steps of size, sizes within 15% of each other counting as one.
- **Found on the demo deck:** three labels drawn at 20–22px on slide 1, a grey subtitle at 3.3:1 on slide 3, and eight steps of type in all.
- **Checked:** `lab/tests/design-check.test.ts` (5 tests; the lab's 446 pass), the root `npm test` (652 of 653, the usual `output/notebooks` failure), and the panel in the studio.
- **Not built:** the footer band and the vertical budget as rules, and these checks inside the AI writers (`gameAI.ts`, `activityAI.ts`).

### 10 November 2026 — Two engine paths that make a new layer cheaper (CS-18, CS-19)

From comparing how the two apps add features ([claude-slides-lessons.md](claude-slides-lessons.md) section 7): Claude Slides adds an element the browser lays out, while every SlideForge feature is a layer kind drawn by hand on the canvas, and this session's features each needed extra plumbing. Two pieces of that plumbing are now shared (`dedd1306`).
- **CS-18, web layers** (`lab/src/engine/web.ts`). A kind declares `web`: a framed address (a YouTube link) or a sandboxed page of our own (a widget). The show lays any such layer over the canvas at its box, and the canvas keeps drawing the kind's still for the editor, the exports and a share. Video links and widgets now declare it, and the show lost its two special cases. A next live layer is its kind's `web` and nothing in the show.
- **CS-19, drawings that read their slide.** A kind may set `readsSlide`; its drawing is handed the slide, and the renderer draws it again whenever the slide's layers change, so a cached picture cannot go stale. Connectors now draw from where the two layers are, even when a change reached the slide without the store's sync (an imported file, an older copy); the sync still keeps their box current for selecting.
- **Checked:** `lab/tests/web-layers.test.ts` (4 tests; the lab's 441 pass), the root `npm test` (651 of 652, the usual `output/notebooks` failure), the render-surface audit. In the studio, a connector followed a card moved by a change that bypassed the store, and in the show a YouTube frame and a counting widget both ran through the one path.

### 10 November 2026 — The new sharing and slide features tried by hand

Mark tried what had not been tried by hand, and it worked: sharing while signed in and a private link opened signed out (so `0002_shares.sql` is run), the share menu from Send to…, and pressing a button inside a widget. The live site after these deploys was part of the same check. CS-06's row no longer waits on the migration.

### 10 November 2026 — Icons and connectors on slides (CS-17)

The check first: shapes (rectangle to S-curve) are drawn in fixed boxes and the diagrams (loop, flowchart, timeline) draw their own arrows, but there were no icons, and nothing joined two layers. Both are built (`461863db`).
- **Icons.** 117 icons from Lucide (ISC licence), in nine groups (ideas, people, learning, data, tech, science, time and place, money, arrows), copied by `tools/lab-icons.mjs` into `lab/src/assets/icons.json` (24 KB) rather than bundling all of Lucide. They are drawn as lines on the canvas, so a slide needs no font or picture: any colour, a line weight, and an optional disc behind. Add → Icon, and the Icon tab's picker, drawn by the same code, with a filter by name.
- **Connectors.** A line between two layers, straight, with an elbow or curved, with an arrowhead at the end or both, solid or dashed. The store keeps it on them inside every change (`lab/src/core/connectors.ts`, from `mutate` and the font refit), writing its box and ends into the connector, so the editor, the show, the exports and undo all agree. Add → Connector joins the selected layer to the nearest one not on or inside it, a layer of the same kind first (card to card), and puts the line beneath both. A connector whose layer has gone is drawn dashed in orange, and its tab says so.
- **The lesson file** gains an `icons` layout: two to six rows of icon, label and what it means, built on the keywords layout with the meaning moved over for the icon. The example lesson uses it, and an icon not in the set is reported by name.
- **Checked:** `lab/tests/connectors.test.ts` (4 tests; the lab's 437 pass), the root `npm test` (650 of 651, the usual `output/notebooks` failure), the render-surface audit; in the studio, a connector joined Card 1 to Card 2, followed Card 2 when it moved and came back with undo, a dashed elbow ran to a moved Card 3, an icon was picked from the picker and drawn on a disc, and the `icons` layout drew three rows cleanly.
- **Not yet:** connectors are not in the lesson file (its layouts do not name layers); a connector cannot be dragged to a new layer on the canvas, only chosen in its tab.

### 10 November 2026 — A live widget on a slide (CS-15)

A slide can hold a small live web page (`832a055b`): a dice roller, a slider, a toy simulation, written by a teacher or an AI.
- **The layer.** A widget holds one page of HTML with its own style and script, up to 16 KB (`lab/src/kinds/widget/`). The editor draws a card with its name in its place. Its tab has the page, how much of the 16 KB it uses, and **Try it**, the page running as the show will run it. Add → *Widget · a live web page* inserts a dice example.
- **Sandboxed.** The show and Preview run it in a frame allowed scripts and nothing else, under a content policy that loads nothing (`lab/src/engine/widget.ts`). It cannot reach the lesson, the teacher's sign-in, the browser's storage or the internet, and it works offline. Checked in the show with a page that tried each: its clock ran, and the page around it, a fetch and local storage were all blocked.
- **The same everywhere.** The page is laid out at its box's size on a 1920-wide slide and scaled to the screen, so the preview and every projector show it alike; its text starts at 36px, as a slide's body does.
- **Also:** a `widget` layout in the lesson file (`{ title, html }`, used by the example lesson), and the slide limits warn when a widget's page is over 16 KB.
- **Checked:** `lab/tests/widget.test.ts` (4 tests; the lab's 433 pass), the root `npm test` (649 of 650, the usual `output/notebooks` failure), the render-surface audit, and in the studio: insert, the preview, and the show.
- **Not yet:** a shared link's viewer and an exported HTML deck show the widget's card, not the live page. The browser tool could not click inside a scaled frame, so pressing the dice button was not tried; the self-reporting page shows its script runs.

### 10 November 2026 — Pictures kept once, apart from the lesson (CS-14, step 1)

Every autosave used to write the whole lesson twice (the last-open slot and the lesson's own record), pictures and all. Now, in this browser, each embedded picture, video or sound of 8 KB or more is stored once under its SHA-256 (`pic:<hash>`) and the lesson's records hold `sf-pic:<hash>` instead (`lab/src/app/pictureStore.ts`). An unchanged picture is neither hashed nor written again, and one used in several lessons is kept once.
- **Nothing else changes.** Every read puts the pictures back first (`readStored` in `app/embed.ts`, used by opening, the last-open slot, the address's lesson, the backup and the online sync), so the editor, the show, exports, shares and sync see whole lessons. A lesson saved before this, pictures inside, reads as before.
- **Safety.** Pictures are written before the lesson that refers to them. A picture that cannot be found keeps its reference, so the next save does not lose it, and Status says so. A minute after the studio opens, a sweep removes pictures no stored record refers to, but only ones more than a day old, so another tab mid-save cannot lose one; a page that kept a picture more than an hour ago writes it again rather than trusting it is still there.
- **Measured** on Week 5 (88 slides, 4.4 MB as a file): its record is 1.16 MB, and its 12 large pictures, used 111 times, are 793 KB stored once. After a reload all 12 came back byte for byte, no reference leaked into what the backup and sync read, and the slides drew their pictures.
- **Checked:** `lab/tests/picture-store.test.ts` (6 tests; the lab's 429 pass); the root `npm test` (648 of 649, the usual `output/notebooks` failure); the `stale-figure` smoke, three runs out of three (`95ef1a5a`).
- **Found on the way.** The first version wrote each picture in its own transaction, and Week 5's first save took about 33 seconds; now the new pictures go in one transaction and it lands in a few seconds. It is still a little later than before, because the show's pictures are drawn as a lesson opens and the save's steps wait their turn. The `stale-figure` smoke read the saved copy the instant the lesson showed, so it now waits for the save, and it presses Present without waiting for the page to settle (Playwright's click gave up while a show of 88 slides started; this happened on the previous commit too once the smoke waited).
- **Not yet (step 2):** shares still carry their pictures inside, so the 7.5 MB share limit stands. Lifting it needs the relay or Supabase to hold a share's pictures apart. The 12 MB sync limit already counts a lesson without its pictures (data-storage plan, step 5), so it was never this item's to lift.

### 10 November 2026 — A version on every lesson, and what a lesson needs (CS-12, CS-13)

- **CS-12** (`f409fbb0`): every lesson says which deck format it was saved in (`lab/src/core/version.ts`, `DECK_VERSION` 2). `loadDeck` runs an upgrade step from each older version, on a copy. A lesson saved by a newer studio and opened in an older copy of the app (a cached page, a deploy not yet finished) is left exactly as it is, and the inspector says to reload before editing, since a save there could drop what the newer studio added. Converted SlideForge lessons keep their own steps (`CARRIED`). Each lesson is saved once more the first time it opens, as its version goes from 1 to 2, so a signed-in teacher's lessons each sync once.
- **CS-13** (`f409fbb0`): what a lesson needs is worked out from what is in it, not declared, so it cannot go out of date (`lab/src/core/needs.ts`): a live room for its games, activities, feedback and Nodes slides, and the internet for YouTube, Vimeo and pictures on other sites. When a show opens, its notice says when a need is not met: game slides in a show without a room, or web content while this computer is offline. It sits before the facts still to check.
- **Checked:** `lab/tests/version.test.ts` (4 tests; the lab's 423 pass); the root `npm test` (647 of 648; the one failure is the `output/notebooks` pages that load a missing `vis.js`). In the studio, a lesson stamped version 9 showed the warning, and the open lesson was upgraded to version 2 as it loaded. The needs notice was not seen in a show.

### 10 November 2026 — From how Claude Slides is built: CS-11 to CS-17, and slide limits

Seven more items from how Claude Slides is built rather than what it shows ([claude-slides-lessons.md](claude-slides-lessons.md) section 6), worked one at a time in the order CS-11, CS-12 with CS-13, CS-14, then CS-15 to CS-17.
- **CS-11 done** (`58f6657e`): a slide with over 200 layers, an SVG drawing over 150 KB, a picture or video over 2 MB, or over 5 MB held in all gets the ⚠ on its thumbnail, beside a game's own check, and a note in the Slide panel saying what to do. Nothing is refused. Checked by `lab/tests/limits.test.ts` (the lab's 419 pass) and in the studio with a 200 KB drawing on a slide.

### 10 November 2026 — A lesson written as text: the lesson file, version 1 (CS-01)

A lesson can now be written as one JSON file, by a person, a script or an AI, and imported ([lesson-format.md](lesson-format.md), `770dca4a`). Each slide names one of the studio's layouts and fills its words: title, section, statement, bullets, cards, keyfact, keywords, stats, compare, table, quote, split, timeline, or quiz (a multiple-choice game made from the studio's own). The studio builds each slide with that layout's builder, in the lesson's theme, so a file cannot put a box in the wrong place. Notes, hidden, ids and `factCheck` carry over, and placeholders like `[__%]` are marked as CS-03 does.
- **Import:** SlideForge's File → Import (the file is recognised by its `format`) and the studio's File → Open. A file with problems imports nothing; a dialog lists every problem by slide number, with **Copy the problems** to give back to whoever wrote it.
- **Checked:** `lab/tests/lesson-format.test.ts` (6 tests: the reader's checks, every layout built, the quiz as a game, the example reading clean); the lab's 416 tests; the root runner's lab files; the render-surface audit. In the browser, the example imported as 17 slides, every one built in the theme, and a broken file was refused with both its problems named.
- **Not yet:** a whole IPDV week, which needs charts, diagrams, live figures and the other games as layouts; writing a deck back out as a lesson file (with CS-08); one-file-per-slide folders, which an agent joins into the list before importing.

### 10 November 2026 — Links to a slide, Send to…, and private shares kept online (CS-06, CS-07)

From Claude Slides' Share menu ([claude-slides-lessons.md](claude-slides-lessons.md)). Comments on a slide were planned and dropped (Mark). PowerPoint and PDF export already existed.
- **Links to a slide** (`fb01269d`): a shared lesson opens at `#slide-N`, the address follows the slide, and the viewer's **Link** button copies a link to the slide on screen. Follow mode ignores it, since the room picks the slide.
- **Send to…** (`fb01269d`): File → Export → Send to… makes a PowerPoint (pictures or editable text) or a PDF of the student copy, then hands it to the device's share menu (Drive, Teams, Mail, AirDrop). Browsers open that menu only straight after a click and a long lesson takes longer to draw, so a second click sends it. Where the browser has no share menu for files, it downloads, and says why. The PDF is written by `lab/src/export/pdf.ts`, one JPEG to a page, no library.
- **Private shares, kept online** (`55dd800b`): a Lesson-studio share made while signed in goes to the teacher's account (`supabase/migrations/0002_shares.sql`) rather than the relay's disk, so it survives a deploy, and the teacher chooses *Anyone with the link* or *Signed-in teachers only*. Shares cannot be listed: the viewer reads one by its id through `get_share()`, with the teacher's stored sign-in, and a private share asked for by anyone else answers only that it is private, so the viewer asks them to sign in. Signed out, a share goes to the relay as before; older links still open.
- **Checked:** the lab's 410 tests (new: `pdf.test.ts`, `viewer-cloud.test.ts` against a stand-in for Supabase, slide links in `viewer.test.ts`); the root `npm test` (644 of 645; the one failure is the `output/notebooks` pages that load a missing `vis.js`); in the browser on a local server, a share opened at `#slide-3` and moved on to `#slide-4`, Send to… made a PDF and offered Download (that browser has no share menu), the signed-out Share flow made and copied a link, and an unknown id reached Supabase and fell back to the relay's message.
- **Not checked, and needed:** run `supabase/migrations/0002_shares.sql` once in the Supabase SQL editor. Until then a signed-in share fails with a message and a signed-out one works as before. After it, a signed-in share, a private link opened signed out, and the share menu on a phone or Mac all need trying by hand.
- **Opened:** CS-09 (a gentler first ten minutes) and CS-10 (more languages), the UX gaps the comparison found that nothing covered.

### 9 November 2026 — The two apps' UX compared; CS-08 opened

Compared how Claude Slides and SlideForge feel to use, from a blank page to sharing ([claude-slides-lessons.md](claude-slides-lessons.md) section 5). Opened CS-08, asking for a change in the studio in words. Starting from a brief is now part of CS-05. Saving to an account is not reopened: sign-in and sync have been live since 15 October ([data-storage-plan.md](data-storage-plan.md)). What is left there is step 6, shares and reports that survive a deploy.

### 9 November 2026 — Facts to check before teaching (CS-03)

The Lesson studio now catches facts nobody has checked, the risk the Studio 90 entry (15 October) left in the open. `lab/src/core/facts.ts` finds two signs on each shown slide: a placeholder in its visible words (square brackets round two or more underscores, as `[€__]` or `[source __]`), and the author's own mark, `slide.factCheck`, ticked in the Slide panel's new **Facts to check** section with a note on what to check. A slide with either gets an orange ? on its filmstrip thumbnail. When Present, the shell's Present or Host live opens the show, the show's own toast says which slides (*Facts to check on slides 1 and 3. The list is in Status.*) and the Status tab lists what to check on each. The show is never stopped. Hidden slides and notes are not read. AGENTS.md tells builder scripts and agents to leave placeholders rather than guess.
- Checked by `lab/tests/facts.test.ts` (4 tests; the lab's 404 pass), the root `npm test` (642 of 643 pass; the one failure is two notebook pages under `output/notebooks/` that load a missing `vis.js`, not this change) and in the lab's dev server: mark, note, reload, badges, and the toast over the show. Not tried through the shell's Present on localhost:8787, where the same `presentInStudio` call carries it.
- **Open:** the lab's AI writers (`gameAI.ts`, `activityAI.ts`, `nodesAI.ts`) are not yet told to leave placeholders. Their replies are JSON a game runs, so a placeholder in an answer needs thought first.

### 9 November 2026 — What SlideForge can take from Claude Slides

Compared Claude Slides (the slide-deck Artifact type in claude.ai) with SlideForge and wrote [claude-slides-lessons.md](claude-slides-lessons.md). Opened CS-01 – CS-07, listed under *Open now* and in their own table. The doc also lists what SlideForge already has (PowerPoint, video and handout export, themes, the fit check), so nobody opens items for those, and what not to copy: free positioning, speaker notes students can read, and a .pptx round-trip. Docs only; no code changed.

### 25 October 2026 — Motion clips: cues, formats and a fresh-eyed critic

From comparing `tools/motion/` with the Remotion studio in `~/Desktop/Engineering CAD/motion-studio` (LAB-21).
- **Cues.** `window.MOTION.cues` names a clip's start times (`{ title: 0.3, exit: 4.9 }`), and `renderAt` reads them rather than bare numbers, as the studio's `src/animation/timing.ts` does. `--stills` and `--poster` take a cue (`exit+0.2`), `--sheet` labels each cell with the cues that fall in it, and `--check` fails a cue outside the clip.
- **Formats.** `--format 16x9 | 1x1 | 9x16 | all` draws the page at that size with `window.MOTION_FORMAT` set before it runs. The page must list the shape in `MOTION.formats`, because each is a composition of its own, not a crop, and `--check` fails a layout that spills past the frame. `--format all --out x.mp4` writes `x-16x9.mp4`, `x-1x1.mp4` and `x-9x16.mp4`. The example `title-reveal.html` has a layout record per shape.
- **Critic.** The `motion-clip` skill saves the brief as `<name>.brief.md` beside the clip, and the sheet is reviewed by a subagent in a fresh context that sees only the brief and the sheets, never the HTML. It scores six areas and returns at most three defects as notes.
- The tool's server answers `/favicon.ico` with 204, so full Chrome, which asks for it, no longer logs a 404 that fails `--check`. Checked with the installed Chrome (no Playwright browser is cached on this machine): the example passes in all three shapes, a page without `formats` and a page that spills are refused, a 1:1 MP4 encodes, and two `tools/ai-sme/clips/` clips still pass the plain check.


### 25 October 2026 — The Lesson studio's default look, in 2026's palette, set in one place

- **One default** (`lab/src/layouts/defaultTheme.ts`). The default theme is now set in its own file, `DEFAULT_THEME`, and leads `LAYOUT_STYLES`. The twenty places that fell back to "the first theme" or named `'paper'` (Layouts, Slide designs, Browse, games, activities, inserted blocks, the style guide) all read it. Its id stays `paper`, so decks already on it take the new look.
- **2026's look.** The year's "Future Earth" palette: Pantone's Cloud Dancer ground (`#f0eee9`), Wax Paper panels, WGSN's Transformative Teal accent (`#14706e`), Cocoa Powder as the second colour and, deepened, the text in place of cool greys. Headings in Instrument Serif over Inter; the paid faces of the year (GT America, Söhne, Graphik, Aeonik) cannot be served to a class. Every colour is AA on the ground: text 14:1, muted 6:1, teal 5:1, cocoa 6:1.
- **Slide designs in the deck's theme.** The AI Awareness Day 2027 and 2026 designs no longer keep the campaign's own look: 2027's are built as the Layouts build them (`compositionLayouts`), 2026's as the converter sets any slide, both in the deck's theme. 2027's Poster cover is left out, as it needs the campaign's poster.
- **Still open:** the 2027 group in Slide designs now repeats the nine 2027 structures in Layouts, and could be dropped from one of them.

### 25 October 2026 — The Lesson studio gets a timeline and exports video

- **Timeline** (the canvas bar's timeline button; `lab/src/ui/stage/Timeline.tsx`, `lab/src/engine/timeline.ts`). The slide's clock from its arrival to a hold after its last build. Each moving layer has a row: its entrance, any line or state steps, its loop and its exit, read from the Animate settings, which stay the only place timing is edited. Clicks are numbered markers, and a transition in is a band at the start. Drag or click to move the playhead to any frame. ← and → step a frame (Shift steps a second), space plays, Home and End jump, and Built shows the slide for editing. The canvas draws the moment under the playhead with the same renderer and schedule as the show.
- **Export → Video** (File → Export video…, or Video on the timeline; `lab/src/export/video.ts`, `mp4.ts`). Exports the deck or one slide at 30 fps, 1080p or 720p, in the deck's own shape. Each build is clicked a set *hold* after the step before has arrived, and the transitions run between slides. It is encoded with WebCodecs H.264 and written by a small MP4 writer, index first. Checked: a 7-slide demo deck (31.7 s, 951 frames) plays in QuickTime and every frame decodes. Rendering and encoding took about 14 s.
- **Not done:** square (1:1) and upright (9:16) video. The lab's typed layouts are placed at 1920 × 1080 (the lattice regions live in the classic `src/render/lattice.js`, not in the lab), so a reframed video would only be the slide with bands. Video clips are not played in the export, there is no audio, and a room's live results are not shown.
- `renderStill` keeps its signature. It now draws through `drawMoment`, which takes the slide clock and clicks as well as the loop clock. `lab/tests/timeline-video.test.ts` covers the auto-clicks, the bars, the reel and the MP4 boxes.

### 20 October 2026 — The Lesson studio draws diagrams: loop, flowchart and timeline

- **A new layer kind, Diagram** (`lab/src/kinds/diagram`, drawn by `lab/src/diagrams/`), on Add → Diagram. It lays out a structural diagram from one item a line, the way a chart reads its table, with the geometry and connector rules of diagram-design (MIT, Cathryn Lavery, github.com/cathrynlavery/diagram-design). Loop: stations on one circle round a hub, clockwise ring arcs landing on each box's edge, dashed write-back spokes. Flowchart: ovals, steps and decisions on a grid read left to right and back, straight arrows between neighbours, r=8 elbows otherwise, labelled exits on masks. Timeline: to scale when the times are numbers or dates, an even order when they are words.
- **Legible and in the slide's colours.** No text under 30px (fit-check's 20px on 720); a loop holds six stations, a flowchart nine steps, a timeline eight events, and a diagram that does not fit says so in its Diagram tab rather than shrinking. Every colour is held to WCAG against the surface it sits on, on every palette's working, quiet and loud grounds.
- **Builds step by step** through the slide clock, a station, step or event at a time; reduced motion and still slides show it finished. It renders in the studio, in PNG export and in exported HTML.
- **The NU London deck** gains the Teaching Routine: an overview loop of its eight stages in pairs round "One real lesson / Y8 micro:bit step counter", Reflect focal, then the eight in order as a flow; and a timeline of Playfair to Tufte to scale. `lab/tests/diagrams.test.ts` checks the connector rules, the floor, contrast and motion. `lab-app/` rebuilt.
- **Still open:** Quiz studio cannot write a diagram yet, and Diagram is not in the layout catalogue. Venn, quadrant and tree are the next types.

### 15 October 2026 — The Power of AI: a keynote for 400 London SMEs

- **New deck** `ai-sme-productivity` (UK Black Tech folder, 30 slides, 29 shown, about 30 minutes with a 20-minute cut on the speaker page), built by `tools/build-ai-sme-productivity.js`, which also writes `output/Power_of_AI_SMEs.sfdeck.json` for File → Import. It is for Working Smarter, Growing Together (Central District Alliance, with Metro Bank, LabTech, UK Black Tech, and Camden and Islington councils). Where small firms are with AI (ONS July 2026, BCC March 2026), four controlled studies and the jagged frontier, five case studies, seven tips, a data traffic light, a 30-day plan and one commitment each. Sources are in each slide's notes.
- **UK Black Tech theme:** no decorative object on compare slides, where every slot landed on a cell.
- **Later the same day: realism and humans in the loop.** Now about 35 minutes (25-minute cut), 36 slides, 35 shown. Added the honest counterweight (Humlum and Vestergaard, NBER 2026; METR 2025; HBR on workslop), "Fluent isn't the same as right" from BBC News (14 October 2026), and a "Humans in the loop" section: how much checking, three cases where nobody checked (Air Canada, Deloitte, the High Court's fake citations), and accountability. The North East Ambulance Service's trial (BBC, 13 October 2026) shows what a careful pilot looks like. MIT NANDA's "95% of pilots fail" is left out as too thin to quote.
- **Then: the speaker and a 7-day action plan.** About 40 minutes (30-minute cut), 45 slides, 43 shown. Mark Martin MBE CITP and his five focus areas after the title; the key message (technology alone, finance alone) before the plan; then the 7-day SME action plan, one slide per question, with a QR code to `sme-plan.html`, a phone page that keeps answers on the phone and copies, shares or saves them. The page is live only once pushed. The intro uses a split slide because the introduction layout says "Meet your lecturer".
- **16 October: animation, logos and support codes.** Five clips made with `tools/motion/` (Friday 4pm, the jagged frontier, the µg/mg check, 520 hours, one commitment) replace three static slides and add two, with their HTML in `tools/ai-sme/clips/`. Partner logos are from each partner's own site. Three "Who can help" posters and a survey poster carry SAMPLE QR codes until `SUPPORT.<key>.url` is set in the builder; their one-line descriptions are placeholders until each partner confirms. 51 slides, 49 shown.
- **16 November: tightened, and the hidden costs.** 39 slides shown, down from 49; cut slides stay hidden as backup. A new section, The hidden costs, from Anthropic's study of its own staff (December 2025) and its skill-formation trial (January 2026), Berkeley's work-intensification research (HBR, February 2026), METR, and Microsoft and Carnegie Mellon on trust and critical thinking (CHI 2025). The "false mastery" paper is conceptual, so the deck says it as an idea. Five habits replace the four rules. Three of the five case studies are shown, all composites.
- **16 November, later: The Power of AI, new edition.** A separate Lesson-studio deck (`?lesson=power-of-ai-fresh`, UK Black Tech folder), built layer by layer by `tools/power-of-ai-fresh/build.mjs` (`deck.ts`, bundled with the studio's own Vite) and shipped in `js/lab-decks.js`. Its look is fresh and young:
  - near-black, with a moving mesh glow and film grain;
  - Bricolage Grotesque headlines, Instrument Serif italic asides and JetBrains Mono tags;
  - one sticker colour per kind of AI: purple generative, blue predictive, orange automation, lime agents.

  Part 1, "What even is AI?", is 13 slides: the chat-box picture, the assumption struck through, the umbrella, one slide per kind, why the mix-up costs you, the risk scale, pick the right AI, a "Which AI is it?" round and "AI ≠ chatbot". The built-in-tools claim (Xero, Sage, HubSpot, Shopify) carries a fact check. More parts are to come from the user's content.
- **Then: Part 2, "The UK picture" (11 slides, 24 in all).** The 2026 surveys as infographics: DSIT's 32% from 16% (bars to scale); five surveys on one dot plot (32% to 55%); ONS and NatWest by size (columns); ONS by sector, 58% against 13% (circles by area); NatWest's 6% "transforming" (6 dots in 100); DSIT's uses (admin 81%, marketing 71%, IT 66%; 77% large language models); FSB's 59% and 92%, and the £42bn projection; BCC's 95% and 86%, and ONS's 62% retraining; what the numbers mean; and "Everyone's trying it. Almost nobody's transformed." Every figure was checked at source except FSB's, which come from trade-press reports and carry a fact check. Two were left off: DSIT's size bands (27%, 34%, 47%), not in its summary, and FSB's 24% revenue growth. "Shadow AI" is said as what we see, not as a DSIT finding.
- **Then: Part 3, "Over the horizon" (12 slides, 36 in all).** What happens to jobs, through Anthropic's "How employment is changing at Anthropic" (16 October 2026), checked against the report:
  - six agent hours for every human hour (pictogram);
  - about 80% of a session waiting for a person, and half a week to read it all;
  - 5× commits, with agent code undone no more often;
  - meta-work from 10% to 22%, and 8,500 standing instructions;
  - junior share of tech hires from 27% to 9%, and of tech staff from 21% to 14%, while the company tripled; AI-tool mentions in interview notes 3–4×;
  - how it feels (one short quote);
  - the authors' caveats;
  - what it means for your team;
  - "Your job doesn't disappear. It moves.";
  - and Thank you.

  Left out as not in the report: a 1.4× to 5.1× output range, "job listings", and staff "pressured to delegate the tasks they were hired to do".
- **Then: the slump, placed where the story needs it (40 slides).** After "Wide, not deep", "Learning feels like this": a learning curve drawn a stretch per click, from the user's sketch ("Looks like fun" to "I did it!"; the sketch's swear word became "I know nothing!"). Then "Four reasons the buzz wears off": the novelty cliff, the competency dip, setup feels like progress, too many settings. Before "Thank you", "Push past the slump" (four tiles) and "Ten minutes a day" (a 14-day streak). The dopamine explanation is in the notes as popular psychology, not on a slide. The label over each title is now numbered by the build, so slides can be added anywhere.
- **Then: Part 4, "Borrowed or owned?", the UKBT Institute model (51 slides).** It comes after "Your job moves":
  - the core claim ("AI productivity without independence is borrowed, not owned");
  - Wharton's study (Bastani et al., PNAS 2025): grades up 48% with plain GPT-4 and 127% with a guarded tutor; worse than never having it once AI is removed, a preprint figure that carries a fact check;
  - the productivity × independence 2×2 (Owned, the mirage, Unaided, Stuck);
  - "It feels easier. That's the trap.";
  - the eight-strand wheel and its two tables (evidence and measure for each);
  - the three pillars;
  - an honest note on early evidence.

  The pitch ("Everyone can make your team faster…") is the last slide before "Thank you". Two claims in the brief were corrected against Shen and Tamkin's paper (arXiv 2601.20245): it was the group without AI that reported learning more, and the paper does not show experienced developers resisting the deficit. So strand 1's evidence is "nobody was immune".
- **Then: the UK Black Tech logo on every slide.** It is the full-name wordmark for dark grounds (`assets/brand/ukbt-wordmark.png`): the user asked for the full name, not the UKBT short mark. Its image layer keeps the logo's own colours (`tone: 'light'`); left to the theme, a dark ground shows every logo white. It sits small at the top right of content slides, and larger at the bottom right on covers and statements, in place of the "UK Black Tech" text.
- **Then: UK Black Tech's own fonts** (from the brand guide, `~/Desktop/UKBlackTech/UKBT-Brand-Guide.md`). The one hero line on each big moment (the covers, takeaways, pitch and thanks) is in Alpha Lyrae Medium, in capitals. Everything else is Uncut Sans: Bold headings, Regular body, italic asides, and Semibold labels and stickers in capitals. Bricolage Grotesque, Instrument Serif, JetBrains Mono and Inter are gone. The background is still the deck's near-black with a mesh glow, not the guide's Dark Blue.
- **Then: one talk, not four parts (36 slides, from 51).** 25 reviewers reordered the new edition, and the result is in [power-of-ai-fresh-running-order.md](power-of-ai-fresh-running-order.md). The 51-slide version they reviewed is kept in [power-of-ai-fresh-current.md](power-of-ai-fresh-current.md).
  - **The opening.** One cover, "The Power of AI", and a new "Five questions" slide replace the four part covers. The label over each content slide now says where you are, for example "3 of 5 · What happens to my job?".
  - **Takeaways.** The "in one line" takeaways for "AI ≠ chatbot" and the UK picture are now spoken bridges in the notes. "Your job doesn't disappear. It moves." stays as the hinge.
  - **Merges:**
    - the assumption into What people picture;
    - the risk scale into Why the mix-up costs you;
    - Pick the right AI into Which AI is it?;
    - FSB's helping and worrying with BCC's not-replacing (59%, 92%, 95%);
    - waiting for you with how it feels;
    - more output with managing the agents;
    - the three pillars into the wheel.
  - **Moves.** The learning curve now opens the last question, straight before Push past the slump. The order is now Wharton, then "It feels easier", then the map.
  - **The honest note** is now the last line of the second strand table.
  - **Spoilers and order.** The agents slide no longer gives away Anthropic's numbers. The streak's notes now hand over to the Institute's line, not "thank the room".
  - **Notes.** They now carry the hands-up moments. Every fact from a cut slide is in a neighbour or its notes. Every fact check stays with its figures.
  - **Checks.** The build fails if `ORDER` leaves out or repeats a slide. All 36 slides were rendered and checked. `npm test` passes except one unrelated check, on an ignored notebook export in `output/`.
- **Then: the speaker's own edits, carried into the build (36 slides, 35 shown).** The speaker edited the deck in Chrome and saved a deck file. Its three changes are now in `deck.ts`, so a rebuild keeps them:
  - the titles of 8 slides are in Alpha Lyrae: Five questions, What people picture, AI is an umbrella, Why the mix-up costs you, Which AI is it?, Depends who you ask, Mostly admin and marketing, and It's helping. It's worrying;
  - the ChatGPT, Claude and Copilot chips on What people picture sit 20px lower;
  - Wide, not deep is hidden. Its landing line and the bridge into question 3 are now in the notes of the slide before it.

  The rebuilt deck matches the speaker's file. The only differences are the chips lined up to the same pixel and those notes.
- **Then: every title in Alpha Lyrae.** The speaker asked for the rest to match the eight. Every slide's title is now in Alpha Lyrae: 31 slides in all, counting the four kinds' names on their colour panels. Weight and case are unchanged. Five slides have no title line:
  - the three big statements, already in Alpha Lyrae capitals;
  - the core claim, Borrowed, not owned, whose statement stays in Uncut Sans Bold;
  - the productivity-and-independence map.

  All 36 slides were rendered and checked, and every title fits.
- **Then: plain words for a non-technical room (34 slides, 33 shown).** The speaker pasted a review, and its fixes are in; the [running order](power-of-ai-fresh-running-order.md) has the details.
  - **Terms explained on the slides:**
    - prompt;
    - machine learning and CRM;
    - who DSIT, ONS, NatWest, BCC and FSB are;
    - agent hours;
    - a session;
    - code changes and standing instructions;
    - GPT-4 and the AI tutor;
    - what the test in the skill trial was.
  - **One pair of words for the core idea: owned and borrowed.** On the claim, "independence" is now "your own skill"; the Institute's wording stays in the notes. On the map, the mirage is now "Borrowed", and "Unaided" is now "Not yet using AI".
  - **The method is one slide in plain words,** in place of the wheel and two strand tables. The strands get plain labels with the technical name under each. The pillars are plain promises. The honest note closes the slide. The evidence and measures are in the notes.
  - **The method moves to just before the Institute's line,** so the map runs straight into How do I make it stick?
  - **Bridges.**
    - Question 2 to 3: jobs in small firms haven't gone, but where agents arrive first their shape is changing.
    - Question 3 to 4: checking takes the skill AI can quietly erode. This one is now on screen, as the last click of "Your job moves".
    - Each Anthropic finding gets a "For you" line in its notes, for a room that works in admin and marketing.
    - "It" in question 5 is said as "AI in your routine, without borrowing your skill".
  - **Checks.** All 34 slides were rendered and checked. `npm test` is unchanged: one unrelated failure on an ignored notebook export.
- **Then: a second review, checked point by point.** The speaker pasted a second review. Each point was checked against the deck and against Shen and Tamkin's paper.
  - **Already right, and unchanged:**
    - The no-AI group did report more learning (section 5.2.2).
    - The no-AI group scored higher at every level of experience.
  - **Assumed a 25-minute slot.** The slot is 40 minutes, so no further cuts.
  - **Already done:** the strand tables are gone.
  - **Six fixes made:**
    - Day 14 is "starting to feel normal". Lally 2010, about 66 days on average, is in the notes with a fact check.
    - The learning curve's axis is Confidence, and the slide says it is an illustration, not data.
    - Most AI training is now an arrow into Borrowed.
    - Ten minutes a day is an owned routine: try it yourself first, ask the AI why, check its answer.
    - "Lower the friction" now says "Keep the thinking hard".
    - The skill trial's last line says its authors expect the loss to be greater still with agents. It paraphrases section 6.1 and carries a fact check. A notes line on "summarise" is added too.
  - **Waiting on the speaker:** the audit link or QR code and contact details, and a slide about Mark in his own words.
- **Then: a third review.**
  - **Questions before the close.** Questions now comes before the Institute's line, so the talk ends on its message.
  - **An audit card on both slides:** QR code, "Scan for the audit", link and contact. All are placeholders (`[QR code __]`, `[audit link __]`, `[contact __]`) until the speaker sends them.
  - **Who gets hired** has a key: early 2025 against the 2026 report.
  - **Plain words:**
    - "the rest" is now "the agent actually working";
    - "work people did by hand", "More output ≠ better output", "work sessions with AI";
    - Wharton's tool is "a ChatGPT-style tool", with a plain version and a hints-only tutor.
  - **The skill trial.** Its agents line keeps to the paper's words. The gloss is the speaker's own, in the notes. Both cards were checked in the paper (section 5.2.2), so that slide no longer needs a fact check.
  - **The method's colours.** The strands and pillars are in brand green, not the kinds' colours.
  - **A speaker edit carried in.** The four chips on Why look at an AI company? sit where the speaker moved them in the pane.
  - **Not taken:**
    - "Answers already showing": they appear on click.
    - "Too long for 18–20 minutes": the slot is 40 minutes.
    - "Time spent with AI" for "AI sessions": the report counts sessions, not time.
    - Weekdays only: the speaker's call.
- **Then: the core claim, reworded.** It reads "Fast with AI is borrowed. Good without it is owned." Two things were wrong before:
  - "borrowed" was attached to productivity, while the map attaches it to the skill;
  - "not owned" was in the owned green.

  Each line is now in its own word's colour: orange for borrowed, green for owned. The map and the method already use the same words. The Institute's original wording stays in the notes.
- **Then: a speaker slide (35 slides, 34 shown).** "Your speaker" comes straight after the cover, before any data.
  - Mark Martin MBE's portrait (`assets/power-of-ai-fresh/mark-portrait.jpg`, copied from the air-pollution deck), with three pills: Education, R&D and Computer Science.
  - "Founder" of AI Awareness Day. The day's 2027 lockup is set as text in its own style (docs/aiad27-style-guide.md §6) on its ink ground.
  - "Over 1 million children across the country, supported with AI literacy". The day's site says "we estimate we're already reaching over 1,000,000 students".
  - On the click, a card in the day's Future pink: next year, Thursday 29 April 2027, "we're encouraging businesses like yours to take part".

  The date carries a fact check: the day's site gives 29 April at the top of its page and 4 June 2027 in its display-board guidance.
- **Then: the UKBT Institute, pushed (36 slides, 35 shown).**
  - **Its logo.** The white-and-green Institute logo (`assets/brand/ukbt-institute.svg`) now labels the core claim, the method and the Institute's closing line.
  - **A new slide, "Who the Institute is for",** sits between the method and Questions. It is in the Institute's own words, from ukblacktech.com/ukbt-institute: academics, technologists, industry and practitioners. Each card has the page's tagline, its opening line and its call to action. Industry is marked "That's this room".
  - **The notes** give where each call goes: the contact page, or register.
- **Then: the close says what the Institute is.** The speaker pointed out that the Institute is multidisciplinary: it brings professionals together in a townhouse to take on hard problems.
  - The last slide now reads "One townhouse. Many disciplines. We bring professionals together to take on the hardest problems. Academics, technologists, industry and practitioners, under one roof."
  - It replaces "Everyone can make your team faster…", which stays in the notes as the tie back to the talk.
  - The notes quote the Institute's own line, "hard problems don't respect disciplinary boundaries".
- **Then: the QR code is real.** The audit card on Questions and the close now opens `https://ukblacktech.com/contact/`, which the speaker chose. The Institute's own page sends "De-risk your R&D" and "Partner with us" there.
  - The code is drawn when the deck is built, by SlideForge's own encoder (`js/qr.js`), into `assets/power-of-ai-fresh/qr-ukblacktech-contact.svg`. To change the link, edit `CONTACT_URL` in `deck.ts`.
  - The card reads "Scan to ask about the audit" and "ukblacktech.com/contact". The `[QR code __]`, `[audit link __]` and `[contact __]` placeholders are gone.
  - The browser's own barcode reader decodes both rendered slides, and the code at 120, 187 and 280 pixels, to that address.
- **Then: AI Awareness Day's own logo, and its website.** The speaker's slide now uses the day's 2027 logo, the chamfered "AI AWARENESS DAY 2027" tile. The file is `aiad27-mark.svg`, copied from the AI Awareness Day site's brand folder, and its words are in the brand face. The logo sits on the campaign's cream working ground.
  - "Supporting AI literacy for over 1 million children across the country." is now smaller type beside the logo, as the speaker asked. The 2027 theme is under it.
  - A QR code in the same box opens `https://aiawarenessday.co.uk/`. One helper, `qrCode()` in `deck.ts`, now makes both QR codes.
  - All three codes in the deck decode from the rendered slides.
- **Then: the date in a pill.** On the speaker's slide, "Next year · Thursday 29 April 2027" is now a pill in the day's Future pink, in place of the pink box. "We're encouraging businesses like yours to take part." sits under it on the dark ground.
- **Then: the theme line removed.** "2027 theme: Keep Humans in the Loop" is gone from the speaker's AI Awareness Day box; the speaker found it awkward there.
- **Then: the pills laid out by their measured width.** The example pills on the four kinds of AI and the speaker's three pills now start flush with the label above them, with an even 16px gap. `chipRow()` in `deck.ts` sizes each pill from Uncut Sans Semibold's letter widths, measured in the browser.
- **Still open:** four of the five case studies are composites and say so; only Vertis Media (DSIT, June 2026) is a named firm. The speaker's name, the partners' logos and any partner offers on "Grow together" need confirming with CDA. No Lesson-studio copy ships yet.

### 15 October 2026, later — Studio 90: case files from the sources, and a professional offside graphic

- **Offside poster:** redrawn as broadcast analysis draws it (the attacking third from above, numbered player markers, both lines and the margin, the 30 tracking cameras) in place of stick figures.
- **Case files:** a new poster type in `tools/football-studio/art.js`, used four times: PLAIER (Sky Sports, February 2025), the Premier League Companion (Microsoft's figures), the Klopp hire (Lichtenthaler, 2022) and Nostrada.ai's negotiation clone (OneFootball reporting the Telegraph, June 2026; reported, not confirmed). Also a slide on the companies behind the jobs, and the 90/10 debate. AI Awareness Day's Premier League page is cited for the Raya foul, the Opta simulations and the closing line.
- **Length:** 50 slides, 49 shown, about 70 minutes, with 60- and 45-minute cuts. The BBC Sport article on Reading's head of AI could not be fetched, so the deck still cites it from the AI stadium deck's notes.

### 15 October 2026 — Studio 90: a university session on AI, football and the new jobs

- **New lesson** `nul-ai-football-studio` (Northeastern folder, 44 slides, 43 shown, about 60 minutes with a 45-minute cut in the teacher page), built by `tools/build-football-studio.js`. It runs like a design studio. 01: a wall chart from 2013 to 2026 and six moments of the modern game (the sensor ball, the rendered offside line, ref cams, Spurs' dividing pitch, virtual boards, the Bernabéu's 360° screen). 02: one line from the pitch to the call (capture, engineer, model, design, decide). 03: a job atlas of five studios and their jobs. 04: a crit on authorship and data. 05: a brief where teams design a football job for 2035 on a poster template. Sources are named in each slide's notes.
- **Posters:** 21, drawn by `tools/football-studio/art.js` into `assets/football-studio/` (riso inks on ink black, halftone, grain, Impact).
- **New theme** Studio 90 · Riso ink (`src/themes.js`, `css/variant-themes.css`), with the studio palette `studio90` (`lab/src/theme/palettes.ts`, mapped in `lab/src/app/embed.ts`). Every ground is dark, so the text slides match the posters. The lab copy ships in `assets/lab-lessons/`.
- **Still open:** the studio's card slides show four cards, so the builder keeps each card slide to four. Four facts come from general knowledge rather than a checked source, and should be checked before teaching: goal-line technology from 2013–14, GPS vests allowed from 2015, Project Red Card (2021) and TacticAI's 90% figure. The classic player's view of the theme was not checked in a browser.

### 14 October 2026 — The AI stadium: a Youth Charter session on AI across a Premier League club

- **New live figure `stadium`** (`src/figures/stadium.js`): a top-down map of a ground and the club around it, with twelve zones. Each step zooms to one zone and shows what the AI does there, who still decides, the catch and a question for the room. The last step joins every zone to one data cloud. Pinned in `tests/stadium-figure.test.js`.
- **New lesson** `yc-premier-league-ai` (Youth Charter folder, Matchday theme, 32 slides, about 40 minutes with a 30-minute cut, built by `tools/build-youth-charter-ai.js`). It opens with the basics of AI: a "What is AI?" diagram and the six kinds the zones use. Then come a map slide, one slide per zone (the map zooms in on it) and the cloud. Its sources are named in the teacher page and slide notes.
- **Fix:** the Myth or fact slides in Soccerwise and Youthwise gave each compare row two cells instead of three (label, then one per column), so the facts column was empty in the Lesson studio.

### 14 October 2026 — Youth Charter gets a Library folder, its two starters ship, and the Lesson studio has its palette

- **Was:** Soccerwise and Youthwise were written only to `output/` (git ignores it) for File → Import, so no other machine had them; an imported one was filed under Other; and the studio opened it in Northeastern's colours, having no Youth Charter palette.
- **Now:** a Youth Charter folder (`src/storage.js`), which both Youth Charter themes file into; `tools/build-youth-charter-ai.js` also writes `js/lessons-youth-charter.js` (keys `yc-soccerwise-ai`, `yc-youthwise-ai`), seeded into that folder; the studio's Youth Charter palette in `lab/src/theme/palettes.ts` (Impact headlines, the logo), which both themes use; and the shipped studio copies.
- **Still open:** the studio draws neither the street-poster art (tape, stickers, halftone dots) nor Matchday's pitch stripes. Classic's `css/youth-charter.css` does, but the studio's `themeArt.ts` has no Youth Charter family yet.

### 14 October 2026 — An older Lesson-studio copy of a lesson with live figures presents again

- **Bug:** Present refused IPDV Week 5 on Render: *"Live figure · Find the United Kingdom" has a live figure the lesson does not carry*. The browser's saved copy had been carried to converter version 15 after the lesson was filed again under new slide ids, so the carry matched no figure by id and marked the copy up to date anyway.
- **Fix:** `carryDeckFigures` (`lab/src/decks/fromSlideForge.ts`) matches a stand-in by id, then title, then place among the figures left; `lab/src/app/embed.ts` mends an up-to-date copy that still lacks a figure each time it opens. Pinned in `tests/lab-convert.test.js`; `node tools/smoke/run.mjs stale-figure` breaks Week 5's saved copy that way and presents it (fails before the fix).

### 14 October 2026 — Legacy print and the classic quiz and live renderers removed; every smoke green

- **Smokes:** `lab-lesson`, `studio-room-truefalse` and `studio-room-type` left full screen before their closing Esc (headless Chrome keeps full screen on a pressed Esc); `layout-slots` and `demo-deck` skip the slide types the studio draws itself.
- **Deleted:** `js/print.js` and its CSS, the bridge's print half, `src/deck/labshow.js`, and `src/render/quiz.js` and `src/render/live.js` ([lab-engine-plan.md](lab-engine-plan.md), change log). The command-line PDFs (`tools/export-teaching-pdf.mjs`, `AiAd27-Classic/export.mjs`) save the studio's handout. The AiAd27 page numbers in `bundles/wp-instructions.json` changed with it: a poll no longer adds a page.

### 14 October 2026 — Nodes challenges in the room; resizable studio panels

- **Nodes room** ([nodes-studio-plan.md](nodes-studio-plan.md) step 4): every Nodes format plays in the room. Ranking, a three-column sort or a choice is marked and scored; the open steps take one written answer. Each challenge has its own question key: a shared key had skipped every challenge after the first. Tests: `lab/tests/nodes-room.test.ts` and the `nodes-room` smoke.
- **Nodes without phones:** Same link, new case gains a worked-answers slide. Each Framework stage shows a model answer on its last click. In a show with no room, the cue says "Hands up" or "On paper" instead of "On phones".
- **Nodes answers:** every format now shows its answers in its question's own layout, the Framework's in each stage's scaffold.
- **Studio panels:** both side columns drag (double-click resets, arrow keys too), and on a narrow window they give way to the slide. The canvas bar's add button no longer wraps.

### 13 October 2026 — The root `npm test` runs the lab's unit tests again

- `tests/lab-unit.test.js` spawned a `node --test` per lab file and passed it the root runner's `NODE_TEST_CONTEXT`. Node took the nested run for a recursive call, skipped its files and exited 0. So all 51 `lab/tests/*.test.ts` files showed as passing from `npm test` without running. That is how a deep import (`lab/src/app/showInSlideForge.ts` → `../show/state`) failed `boundaries.test.ts` under `npm --prefix lab test` but passed at the root. The lab tests' paths were not the cause: they resolve from the working directory, which the wrapper sets to `lab/`. The wrapper now drops the variable, reads the child's TAP output and fails a file that reports no tests. Checked by putting a deep import back: both runs fail on `boundaries.test.ts`, and the other 50 files pass at the root (`25ce87f`).
### 13 October 2026 — ENG-01, M14: the classic room and player deleted

- **ENG-01, M14 deletion:** phone reactions ported to the studio's wall; every fallback to the classic show, room, viewer and handout became a toast saying what cannot start and why; then the classic room (`js/live.js` and its helpers, `js/demo.js`), `presenter.html` and the classic desk, `js/lab-stage.js`, the bridge's show half and `js/player.js` were deleted (about 17,900 lines). Kept: the quiz and live renderers (classic slides still drawn for figure stills, review and print), `js/print.js` and the bridge's print half for `tools/export-teaching-pdf.mjs`. Old classic share links ask for the lesson to be shared again. [m14-deletions.md](games/m14-deletions.md) section 6 lists what went, what stayed and why.

### 10 October 2026 — Story designs: the plan, the quick wins and the design set

- **SD-02 done:** the twelve Story designs (cover with portrait, photo hero, big-number row, number and why, comparison bars, photo mosaic, steps and a picture, logo wall, app showcase, two routes, wall of phrases, closing question) are in Slide designs, built from the deck's style and edited in the Slide panel. The Air Pollution Project deck carries the Frontiers Series style guide.

- **SD-02 (part):** Slide designs has a **Story designs** group. Its first design, the **big-number row**, is built from the deck's style and kept as `slide.recipe` `story-numbers`, so the Slide panel edits its kicker, title, two to four numbers with labels, takeaway, source and arrival (one per click or with the slide), then builds it again. Checked by inserting it in the Frontiers Series theme, changing a number and its label in the Slide panel, and rebuilding.

- **SD-01 (part):** [story-designs-plan.md](story-designs-plan.md) records what the Air Pollution Project deck showed, and the plan from it. Done: a **Frontiers Series** palette under Campaigns (UKBT Black, Bright Blue leading, Green for Our Environment, the UKBT Institute and Black in Academia logos); **Fade for text** on a picture's Design tab, which lays an ordinary gradient shape over the picture in the slide's own dark ground; and the shape gradient's **Angle** help now gives its convention (0° left to right, 90° top to bottom), which differs from text gradients. Checked by building the lab (`npm --prefix lab run build:app`, typecheck clean), finding the palette in Colours & grounds, adding a Left fade to a photo slide and presenting it.

### 27 September 2026 — A compare grid can no longer cover its heading

- **CA-56:** Week 3's movie-to-music comparison had five labelled rows of two-line cells, which is more than the room left under the heading. `.compare` centred them, so the grid overflowed both ways: the column heads rode up over the title and the last row ran past the takeaway's rule. Every word was still on the slide, so `measureSlideFit` passed it. The slide was fixed by shortening its words (`a1184e1`); this fixes the engine. Five changes:
  - `.compare` is now `justify-content: safe center`, so rows that do not fit start at the top and run downward. The same holds for the other boxes in the infographic block that centre into a flex share: the stat tiles, claim rows, funnel and spectrum. The timeline and stepper use auto margins, which were safe already.
  - `fitRows` in `js/render.js` measures a compare grid once it is laid out, and tries three rungs (`data-fit` 1–3) of tighter padding and smaller type. The last rung stops at 20px, the legibility floor.
  - Compare, stats, claim rows and funnel mark their box `data-fit-box`.
  - A new `boxSpill` in `src/render/fit-check.js` measures how far a box's rows reach past its edges.
  - `measureSlideFit` reports that as `spill-top` or `spill-bottom`. Only compare steps down; the other three are only reported.

  Measured: Week 3's original wording fits on rung 1 in the Northeastern and Editorial themes and on rung 2 in Brutal. Eight rows fit on rung 3. Twelve rows spill 131px, are reported, and still sit below the heading. Checked by `npm test` (541 pass), the `fit-check` smoke (new compare assertions, and the 97-slide bank still has only its one known overflow) and `npm run visual:check`. The visual check's only new failure was `layout-compare6`, the six-row fixture held open on 18 Sep to be split by hand. It now fits, so its three baselines are re-recorded. `layout-beforeafter` and `randomchallenge` fail at `a1184e1` too, and some game-style captures differ between runs. Details in [the fit check](fit-check.md).

### 27 September 2026 — Week 3 and the new chart-experiment kinds

- **LAB-18:** Week 3 (lesson `ipdv-da`, 44 slides, 90 minutes) is built from `01_Lecture_IPDV_3.pptx` in the Northeastern theme (`5a7167d`). It has six live chart transformations, five inline checks and a group abstraction of the lyrics project. The deck's errors are fixed on the way in, and each fix is recorded in the slide's notes. The transformations needed kinds the engines lacked, so `lab/src/engine/experimentKinds.ts` now draws ten new ones, and SlideForge's SVG engine imports the same file (`39d9e95`): `grid`, `long`, `groups`, `lines`, `balance`, `oblique`, `donut`, `exploded`, `rose` and `units`. They back six presets (reshape, tasks, derive, rescue3d, pies, units), which are in the lab's Chart experiment menu. Also fixed: the converter kept only the first heading of a comparison, because SlideForge separates the two with a tab. Checked by `npm test` (565), a render of every state, and presenting the reshape experiment in the lab.

### 26 September 2026 — Plain motion on default slides

- **LAB-17:** The layouts, the design kit's headings, the rows and game headings, and the lab's seven original designs no longer use SlideForge's word motion (each word rising out of a blur) or Blur in. They rise or fade as one block; zooms no longer overshoot; the originals lose their pops, loops and shader transitions and change slides with a fade (`d8b981e`). Bullet lists, in the layouts and from Add, build a point per click with the earlier points dimmed, as the mind map does. Picking Word by word or Letter by letter in Animate now starts Plain, with no blur. The Motion lab is left as it is: it is the showcase of that motion. Checked by building every layout, original and SlideForge-derived design and listing their entrances, and by presenting a Bullets slide.

### 26 September 2026 — Text effects and the text block in the lab

- **LAB-16:** A text layer's Design tab has **Effects** (fill as one colour or a gradient, outline outside the letters, outline only, a soft, hard or long shadow, glow, highlighter) and **Block** (fill the box, hug the words, or a band behind each line, with padding, corners and a border). Word spacing sits in Spacing. Animate adds **Scramble** and **Count up**, a **Cursor** for the typewriter, and **In a random order** for the waves (`2885d4f`). The block grows outwards from the words, so turning it on never moves the text. Every effect uses canvas features Safari draws: `ctx.filter` does nothing there unless a setting is on, so the rising words' blur falls back to a shadow and a white logo is painted rather than filtered. Checked in Chrome, with the Safari fallback forced on; not yet run in Safari itself. Timings were checked against GSAP SplitText, Anime.js and Motion, and already match them.

### 25 September 2026 — Quiz studio and Activities in the Lesson studio's frame

- **ENG-01:** Quiz studio and Activities are laid out as the Lesson studio is (`a60f79e`, `d52e31e`). The same second row on all three; a strip under the canvas of the game's questions or the lesson's activities, or of the whole lesson with this game or activity outlined (`js/lesson-strip.js`); the rail to write in, in folds; the panel for settings. Activities' catalogue opens from Browse activities. Layout only: how games and activities work is unchanged. It shows a gap, recorded in the plan: an activity added in Activities does not reach the lab lesson. The plan's status and the feature map are brought up to date: the converter keeps feedback and timers (`1453965`), and "Next" is what M5 still owes.

### 25 September 2026 — Lab slides play live in SlideForge's show

- **ENG-01, the live stage:** Present, Rehearse, Host live and Teacher Presenter run SlideForge's player, with its HUD and the room's rail, and the lab draws each lab slide live inside it (`js/lab-stage.js`, `lab-app/stage.js`): builds, word timing, transitions, on-slide controls. With the rail open, the lab draws the slide's content beside it and keeps the backdrop full size. Decided: games and activities come last, after the lesson side. [lab-engine-plan.md](lab-engine-plan.md) records both.

### 25 September 2026 — The lab is the Lesson studio

- **ENG-01, M5 done early:** the lab fills SlideForge's workspace as the Lesson studio (`js/lab-engine.js`, `lab-app/`), and SlideForge's chrome takes the lab's dark look. Host live, Teacher Presenter, Rehearse, Share and the PDF handout run a lab lesson through a temporary bridge: its slides as pictures, its games back in place, on the classic player. Lab lessons have Library cards. [lab-engine-plan.md](lab-engine-plan.md) records where this differs from the plan and what M5 still owes. `?classic=1` brings the classic studio back.

### 25 September 2026 — The plan for the lab as the engine

- **ENG-01 opened:** [lab-engine-plan.md](lab-engine-plan.md) sets out how the lab becomes the engine the shell drives, and how games, activities and live rooms become native to it. It was reviewed against the site's current code and infrastructure: the Render free plan, the committed classic bundle, the localStorage library and the satellite windows. Nothing is built yet; M0 discovery comes first.

### 24 September 2026 — Flagship numbered points

- **LAB-05 done:** Layouts → Numbered points updates one to six aligned number, heading, detail and rule rows. Four to six use compact spacing, retained copy survives count changes, and the flagship slide’s theme and closing line stay in sync.

### 24 September 2026 — Flagship choice boxes

- **LAB-04 done:** Add → Choice boxes inserts one to four A–D choices in the flagship’s two-column grid. Each choice retains its editable title and detail, and changing the count updates the group in one undo step.

### 24 September 2026 — Flagship content box

- **LAB-03 done:** new slides in the flagship deck start with the cover’s left-text/right-image arrangement, editable placeholder copy and replaceable artwork. Add → Text + image inserts the arrangement on an existing slide.

### 24 September 2026 — Flagship frame

- **LAB-02 done:** a new slide in a flagship deck inherits its strand icon, top-right lockup, footer and progress strip at the campaign positions. Add → Header uses that frame on other slides in the same deck, with editable text and logo.

### 24 September 2026 — Lab slide blocks

- **LAB-01 done:** list controls stay visible; Add → Cards inserts or updates one to four editable cards; Add → Header configures logo, title/tagline and text with themes and whole-deck application. Lab build and browser insertion/undo checks passed. Root `npm test` is blocked by existing type errors in `js/live.js:2016–2022`.


### 23 September 2026: the P0 pass

**What changed, and how it was checked:**

- **CA-10.** New `SF.runIndexOf(deck, run, i)` in `src/model.js`. It finds the
  selected slide by id in the deck the show actually plays, so it can no longer
  disagree with `buildRunDeck`. A hidden selection starts at the next slide the
  room sees. Four tests in `tests/run-index.test.js`.
- **UX-01, UX-05, CA-04, CA-40, CA-41** (inline edit, `src/editor/customize.js`):
  - Escape saves. Typing is stored as you go, through a new `storeSoon()` that
    adds no Undo step and doesn't redraw. The whole edit is still one Undo step.
  - ⌘B/I/U format through the same path as the format bar's buttons.
  - An IME composition's Enter and Escape are ignored.
  - Cancelling no longer creates an empty `formatting` table.
  - Checked in the browser: Escape kept the text; one ⌘Z restored it; the
    stored copy had the text while the edit was still open; ⌘B bolded exactly
    the selected characters.
  - The `canvas-edit` smoke asserted the old Escape-cancels rule. It came from
    the same commit (`ce7b25a`) as the Done tooltip promising the opposite, so
    it was never a deliberate choice. The smoke now asserts that Escape keeps
    the text and one Undo takes the edit back.
- **CA-03** (`src/editor/arrange.js`). A press inside text being edited is never
  treated as a drag. This is traced in the code only; I haven't browser-tested it.
- **UX-02** (`js/shell.js` `openModal`). The `.modal` sheets (Settings, Write
  questions, Ask the room, Open) now:
  - have `role="dialog"`, `aria-modal` and `aria-labelledby`
  - move focus in when they open and back to the opener when they close
  - keep Tab inside
  - close on Escape

  The deck's own shortcuts and paste now stand aside while one is open.
  **That was a worse bug than B2.** With Settings open, Delete on its focused ✕
  deleted the selected slide behind it. Reproduced (97 → 96), then fixed.
  - **Retraction.** The Starters and Library windows are native `<dialog>`s and
    close on Escape normally. The browser tool's simulated Escape (and its
    clicks) never reach native modal dialogs; a bare test `<dialog>` failed the
    same way. B2 was right about the `.modal` sheets and wrong about those two.
- **UX-03 and CA-30.**
  - `renderSlide(…, { authoring: true })` stamps `data-authoring`. Every
    author prompt carries `.authoring-hint`, which is `visibility: hidden` on any
    slide not drawn for authoring.
  - The editor canvas, rail, fit trials and review tool pass `authoring`. The
    projector, share view, presenter desk and handouts pass nothing, so they
    show a clean slide.
  - Checked in the browser on empty content, image, video, table and chart
    slides: each prompt is visible in the editor and hidden in the show.
  - `visual:check`: 642/642, pixel-exact, so hiding the prompts moved nothing.
- **CA-01.** Every save now passes the store's result to `SF.Shell.stored(ok)`.
  A refused write sets the header to **Not saved** in red, shows a one-time
  toast pointing to File → Export, and stays until a write succeeds.
  - Found on the way: below 1500px the header status is a dot with
    `font-size: 0` (`css/studio.css:121`), so "Saved" has never been readable
    on a laptop. The failed state overrides that, but the saved state does not
    (that is UX-24).
  - Checked in the browser by making writes to `slideforge.decks.v1` throw.
- **CA-02** (`js/editor.js` `onOtherTab`):
  - A tab with no unsaved work quietly takes the other tab's newer copy, keeping
    its own as one Undo step.
  - A tab with unsaved work is asked **Load the other version / Keep this tab's
    version**, with its own pending save held while the question is open.
  - `SF.ask` gained an optional decline callback and a `cancel` label.
  - Checked with two real tabs.
  - **One unexplained failure.** In the first two-tab run, "keep" left the other
    tab's copy in storage. It did not happen again in three runs, including one
    that recreated the earlier conditions. The second tab in that first run had
    been through several simulated writes, so I don't know what it did. Watch
    for this, and treat it as not proven fixed.

**Suites:** `npm test` 461/461 (457 + 4 new). `visual:check` 642/642.

### 23 September 2026: the P1 pass, part one

- **CA-06 and CA-50.** File → Open deletes through `removeDocs()`: it cancels the
  pending save and moves to another document if the open one was deleted,
  matching what the Library already did. Both workspaces gained
  `cancelPendingSave`. Picking a record another tab has deleted now shows a
  toast instead of crashing.
- **CA-07.** A copied slide over 100 KB stays in this tab (in memory and
  `sessionStorage`); smaller ones still go to `localStorage`, so another tab
  can paste them. An oversized copy left by the old code is removed on load.
  Two tests.
- **CA-08.**
  - A burst of text edits less than a second apart is one Undo step. A change
    to the slide list is always its own step, and never opens a burst for what
    follows.
  - The history is capped at 40M characters as well as 60 steps.
  - Checked in the browser: five keystrokes, one Undo. A duplicate plus typing
    100ms later is two steps. My first version merged them; the check caught it.
- **CA-20.** `anchorRegion` makes spans whole cells, at least one, and no wider
  than 12 columns. The bottom edge is deliberately left alone: past row 16 is
  allowed and reported by `restackRegions`, and clamping it would hide that.
- **CA-22.** The slot functions take the resolved composition, and Arrange
  passes `SF.slideComposition(deck, slide)`. One test covers a composition set
  only by the theme and a stale key.
- **CA-25.** `scaleOf` measures `.slide`. On a 4:3 deck the box scale was 0.669
  against a real 0.5, so shapes moved at 0.748× the pointer.
- **CA-55 (new).** The inline editor replaced every newline with a space, so one
  keystroke in a two-line heading flattened it for good. Headings now keep
  their line breaks (Shift+Enter adds one); bullets stay one line. Checked in
  the browser.
- **CA-05: not reproduced.** One click on another slide while editing both
  saved the edit and selected the slide. Code left alone.
- **UX-06.** The HUD dropped `pointer-events` the moment it began a 250ms fade,
  so a click on a still-visible button fell through and advanced the slide.
  It now hides with `visibility`, which flips only once the fade is over.
  `customize.css` redefined the transition and had to carry the delay too.
  Every key in the show calls `showHud()`, so Tab still reaches the bar.
- **UX-11.**
  - `?` in the show already opened the sheet; my first test used a key
    combination the tool didn't deliver.
  - The editor now opens the same sheet with `?`, with an **Editing keys**
    section listing only keys read from the handlers. Escape or `?` closes it,
    and nothing else reaches the deck while it's open.
  - Settings' "? Shortcuts" now closes Settings through its real close button.
  - The card fits narrow windows (at 436px it had run off the right edge).
- **UX-24, partly.** The status is a button reading **Saved in this browser**,
  and clicking it exports, as the README always said it did. Below 1500px it is
  still a dot, now clickable and labelled. Words at every width need the header
  space UX-20 and UX-21 would free.

### 23 September 2026: the P1 pass, part two

- **CA-08, corrected.** The first version joined any change that kept the slide
  list into a burst, and the `chrome-regions` smoke caught it: moving the logo
  between header slots right after another edit made one Undo take back both.
  Only typing joins a burst now, meaning a change recorded while a text field's
  `input` event is being handled (noted by a capture listener). Anything else,
  and any handler that runs later than its event, is its own step, as before.
  Typing still coalesces: re-checked in the browser.
- **CA-11.** `buildRunDeck` qualifies the compiled ids of a game's second and
  later appearances with the embedding slide (`…@<slideId>`); the first keeps
  its stable ids. The only code that reads compiled ids (`demo.js`, `:howto`)
  still matches. Reports that group by `gameId` still put the two rounds
  together; that is a reporting decision, not an id collision. One test.
- **UX-70, part one.** All 13 icon-only buttons in `index.html` have an
  `aria-label`: the nine with a `title` use it, and the four ✕ on the sheets say
  "Close — Settings" and so on. Buttons built in JavaScript are not audited yet.

**Suites:** `npm test` 465/465, `visual:check` 642/642, smoke 50/50.

### 23 September 2026: P1 completed

- **UX-10: command palette, ⌘K.** `js/palette.js` owns no actions. The editor
  lists its own through `commands()`, each calling the function its button or
  shortcut calls. The shell adds header and File-menu actions by clicking the
  real button, and offers one only if that button exists, is enabled and
  belongs to the current studio. Ranked by subsequence with word starts
  weighted; a bare number offers "Go to slide N"; slides are searchable by
  title. It's a native `<dialog>`, so Escape and focus come free. Four tests on
  the ranking; checked in the browser: open, type "block", Enter opens the block
  view.
- **UX-21: Present ▾.** Present is the main button; Teacher Presenter and
  Rehearse moved into its menu with their ids kept. Host live stays its own
  button, because the room is the product. The menu closes on a choice, an
  outside click or Escape. The `rehearse` smoke now opens the menu first, as a
  person would.
- **UX-20: slide menu.** Right-click a slide in the rail or the canvas, or press
  Shift+F10 or the menu key on a focused row. Copy, Paste, Duplicate and Delete
  left the panel for it, replaced by one **⋯ Slide** button that opens the same
  menu, because a tablet has no right-click. **Undo and Redo stay** in the
  panel: Google keeps them on its toolbar, and the smokes drive them. Text being
  typed into keeps the browser's own menu.
- **UX-24.** Measured the header at 1024, 1100, 1180, 1200, 1280 and 1440px with
  a long folder chip: the words fit down to 1100 and wrap at 1024. The dot-only
  breakpoint moved from 1500px to 1080px.
- **UX-70.** The one JavaScript-built icon button without a label (a poll
  option's ×) has one; the rest already had them.
- **UX-04, decided.** `js/render.js` already said, about hidden slides, "the
  room's count is the true one, so the editor is made to agree with it". I had
  recommended the opposite without having read that. New `SF.showNumber` counts
  a game as the steps it plays as, with step counts cached per game version, so
  the editor footer and the wall agree. Checked: 82 / 109 on the editor, the wall
  and the HUD for the same slide. Rail row numbers are unchanged; `slide:12`
  links use them.
- **UX-60.** New game setting, **Hide the room's answers until the reveal**,
  stamped on each compiled question as `holdResults`. The wall keeps "N of M
  answered" and holds the bars; `Player.releaseTally()` draws them at the
  reveal. One line in `js/live.js`. Off by default, so existing games play as
  before. Checked in the browser with an in-memory game: held bars stayed off
  and appeared at the reveal, live bars behaved as before.
- **CA-21, not reproduced.** Tested on six composed slides, including the
  `ballot` the review named: on each, recorded every block's position, turned
  Arrange on, and measured the jump. The old code and a body-frame version gave
  identical numbers: 0px sideways and 0px in width on `ballot`, 18px vertically,
  which is snapping to half a row; 36–55px on the others, which is snapping to
  98px columns. The frame mismatch is real in the code but moves nothing
  measurable, so the change was reverted rather than shipped. Related and still
  open: the fit check counts 36px rows even where a composition's body has
  shorter ones.

**Suites:** `npm test` 471/471.

### 23 September 2026: P2, first batch

- **CA-26.** Arrange and Artwork compare slides by id, and refresh their
  reference after an undo, which rebuilds every slide as a new object. Checked:
  Layout stays open through Cmd+Z.
- **CA-42.** A group moves from its edge: right lands one past the slide after
  it, left one before the slide ahead. Checked in the sorter: 1,2,3 → 2,3,4 →
  3,4,5 → 4,5,6, and back. Single slides move exactly as before.
- **CA-27.** A resize registers a cancel and a window-blur handler, as a move
  does; cancelling redraws, so a half-resized slot is not left on screen.
- **CA-24.** Once the lattice re-parents the accent bar into a slot, the hide
  rule's child selector stopped matching. The slot holding it is now hidden
  (`:has()`, with a bare-selector fallback).
- **CA-23.** The slot tables name some bands by class (`cp-heading`,
  `cp-prompt`) that the renderer stamps with a content key, and only rendering
  says which. So Arrange's seed, which renders, drops any `cp-` name that no
  rendered block answers to. Those were occupied cells nobody could see or clear.
- **CA-51.** A window resize while someone is typing sizes the canvas at once
  and holds the redraw until focus leaves. On a phone the keyboard opening is a
  resize.
- **CA-52.** The fallback edit form registers itself, and the editor's `draw()`
  closes it first, keeping the words and recording the edit, as Escape and Done
  now do. Before, a redraw removed it with neither Save nor Cancel.
- **CA-28.** The layout picker's fit badges measure again once
  `document.fonts.ready` resolves, if the fonts had not loaded. The text-size
  fitter has the same timing and is not done yet.
- **UX-30, withdrawn.** The hover outline exists: `.canvas-editable:hover` in
  `css/app.css`. The deep dive's claim was wrong.

### 23 September 2026: P2, second batch

- **UX-50.** In the show, digits build a slide number ("Go to slide 12 — press
  Enter"), and Enter goes there. Escape or a 2.5-second pause clears it, and
  Backspace edits it. The number is the wall's. On an unanswered question in
  solo mode a digit still answers, unless a number is already being typed.
  The first version failed in the browser: after clicking Present the focus
  stays on that button, and Enter on a focused button is left to the button.
  A typed number now takes Enter first. Checked: 12, Enter lands on 12 / 109.
- **UX-51.** `O` opens every slide of the show as a grid, numbered as the wall
  numbers them. Arrows move, Enter or a click goes, and `O` or Escape closes.
  It closes whenever the show closes. Checked: 109 tiles, focus on the current
  slide, a pick jumps.
- **UX-52.** The presenter view's elapsed clock gains a planned length (15 min
  to 2 hours, kept per lesson). With one set it reads "12:30 / 50:00" and is
  green on pace, red when more than 8% behind and blue when more than 8% ahead,
  measured as progress through the slides against progress through the time.
- **UX-22.** The rail's bare ⚙ is gone. The header's Settings and the panel's
  Theme, beside the design tools, remain; ⌘K also finds it.
- **UX-12.** Interface text says *Design & content*. The demo lessons' own
  notes in `js/lessons.js` still say "inspector"; that is lesson content, and
  saved copies would not change anyway.
- **UX-71.** Editor chrome only, nothing inside `.slide`: reading text (field
  labels, hints, panel tabs, library rows) to 12px, and badges and tags from
  7–9px to a floor of 10px. Checked at 1440 × 900: no clipped text, nothing
  visible under 10px.
- **UX-72, scripted half.** On the editor screen all 355 visible controls have
  an accessible name, none rely on `title` alone, and no clickable element is
  out of Tab's reach. Working every sheet with only a keyboard still needs a
  person.

### 23 September 2026: UX-23 and UX-40

- **UX-23.** Of the four insert buttons, only one duplicated another: the
  rail's "+ Activity" opened the same catalogue as the canvas bar's green
  **＋ Add activity**. An existing test (`tests/add-activity.test.js`) had made
  several doors to *one* catalogue a deliberate choice, so the fix removes the
  least prominent door, not the idea. The rail now has one **+ Slide**, whose
  starters open with a **A game or activity** card leading to the same
  catalogue. The rail adds slides; the canvas bar adds activities and **＋ Item**
  to this slide; Engagement keeps its own. The test and the `add-activity`
  smoke follow the new route.
- **UX-40.** A section is a section slide and everything up to the next one,
  so no field was added to the deck. In the rail each section slide gets a
  fold toggle naming how many slides it holds, and a folded row says "N slides
  folded". Fold state is this tab's view, not part of the lesson, so it lives in
  `sessionStorage`. A selection inside a folded section opens it, so the
  arrows, find and ⌘K never land on an invisible row. The slide menu on a
  section slide offers **Fold / Show this section** and **Move this section
  up / down**, which carries the whole block past the neighbouring section.
  In the sorter a section tile carries a "Section · N slides" tag and an accent
  edge; a header row across the grid would have shifted every tile after it,
  and the sorter's arrow keys count by column.
  - Caught in the browser: the first version set `hidden` on folded rows and
    they stayed drawn, because `.thumb` has its own `display` and an author
    rule beats the `[hidden]` style. It now uses `.rail .thumb[hidden]
    { display: none }`. Checked by measuring drawn rows, not the attribute.
  - Checked: fold hides exactly its rows; ⌘K to a slide inside unfolds it; a
    three-slide section moved past a 21-slide one intact; undo restores.

### 23 September 2026: UX-61 and UX-62, the live room

- **UX-61.** Locking every phone *now* already existed as **Blank phones**
  (Shift+B, the show's ⋯ menu, the presenter view), kept as room state so a
  phone that rejoins arrives dark. What was missing was the countdown:
  - **Blank in 10s** in the presenter view and the show's ⋯ menu. The host
    sends `blankSoon` and every phone shows "Phones down in 10 — finish your
    thought", counting; when it ends the host blanks the phones.
  - Pressing it again cancels (`blankSoon` 0 clears the banner). Blanking by
    hand overtakes a running countdown.
  - The relay accepts `blankSoon` only from the host, clamped to 60 seconds.
- **UX-62.** The phone reports `away` when the page is hidden (another app,
  another tab, the screen off) and when it comes back, only on a change, and
  again on rejoin. The relay records it and puts it in the roster, which only
  the host receives. The presenter view shows "2 away", with the names on
  hover. **The wall's lobby does not show it**: naming who has looked away in
  front of the class is a different thing from telling the teacher.
- **Tests.** `tests/away-and-countdown.test.js` runs the real relay with a host
  and two phones: away reaches the host and no other phone; the countdown
  reaches every phone, 0 cancels, 600 is clamped to 60, and a phone cannot
  start one.
- **Not checked in the browser.** Starting the room from the lobby opens the
  presenter view, which the browser tool used here can only do by replacing the
  host's tab, which ends the room. The protocol is proven by the relay test; the
  banner and the "away" chip were not seen drawn.
- **Shared files.** `js/live.js`, `join.html` and `server/server.js` are also
  worked on by the other agent. The changes are additive: new message types
  and one new roster field.

### 23 September 2026: the room pane, for a real class

Drawn with 32 students, the pane beside the slide judged people on the
projector ("needs support" under their names), cut rows and poll options in
half, signed brainstorm ideas, printed the PIN twice, and took a third of the
wall beside slides that asked nothing. The findings and the rules it follows
now are in [room-pane-redesign.md](room-pane-redesign.md). In short:

- **Accuracy and "needs a hand" move to the desk** ("3 need a hand" beside the
  away chip). Ideas are anonymous on the wall.
- **Above 8, the top five and the pack**: "+ 27 more · Your place is on your
  phone", and the pack's biggest climb named after a reveal. The full-screen
  standings use the whole width and carry the same line.
- **Fitted by measurement**, so nothing is drawn cut in half. One PIN. Long
  full names become "Tom O.".
- **A 232px strip beside slides that ask nothing.** The pane is full width
  beside questions, results and prompts.
- **The answered count leads** the feedback pane.
- **Open:** rehearsing a class of 30, lecture-scale defaults, and a packed word
  cloud.

### 23 September 2026: Think-Pair-Share as timed stages

A new `stages` presentation for activity slides. Think-Pair-Share now has a
stage track, a clock per stage and a job for the phones: a private note for
Think, the note back for Pair, an anonymous idea for Share and "phones down"
for Connect. It also has +30s on the wall and the desk. The details are in
[game-activity-redesign.md](game-activity-redesign.md#built--23-september-2026).
It is covered by unit and relay tests. It was **not** smoke-tested or viewed
in the browser.

### 23 September 2026: games to a premium standard, the build list

From [games-premium-audit.md](games-premium-audit.md): all 27 formats graded
against a nine-point bar (P1–P9). Today there is 1 premium, 10 solid, 9 thin,
6 broken and 1 disabled. The audit also lists the shared kit to rebuild
from (K1–K17). Items are in build order; the wave is the audit's.

| ID | Wave | Item | Size | Status |
|---|---|---|---|---|
| GA-01 | 0 | Word Reveal scores each answer by the letters showing when *it* arrived, not at the reveal | S | **Done** 23 Sep · relay timestamp |
| GA-02 | 0 | Quiz Bowl stores the target in game settings, while each cell keeps its own point value | S | **Done** 23 Sep · old saves migrate |
| GA-03 | 0 | Delete the second copy of the game presets in `js/studio.js` | S | **Done** 23 Sep |
| GA-04 | 0 | Teacher entry records a Ranking order (key sequence) and a Spot the Error tap (click the word) (E1) | S | **Done** 23 Sep · relay tested |
| GA-05 | 0 | A refused teacher entry says so (`manualError`), instead of being dropped (E2) | S | **Done** 23 Sep · row-level error |
| GA-06 | 1 | **Verdict recipient (N1)** in teacher entry, fed by the name picker (E4). Spoken formats score the speaker's team, and count in individual play (audit §6) | M | **Done** 23 Sep · selected speaker/team and relay tested |
| GA-07 | 1 | Spoken-format phones get a "Listen and watch" job card, not verdict pads | S | **Done** 23 Sep |
| GA-08 | 1 | Each style declares its rooms, `plays: {phones, teams, entry, solo}`; library badges; the contract test enforces it (E7) | S | **Done** 23 Sep · 25 styles covered |
| GA-09 | 2 | **The draw (N2)**: a random unused pick from a pool, animated, "N left" | M | **Done** 23 Sep · `DRAW_STYLES`, `drawNo`/`drawTotal` |
| GA-10 | 2 | **Round clock (N4)**: one clock for a run of items, on the stages clock | S | **Done** 23 Sep for Heads Up (`js/rounds.js`); Beat the Clock's use is GA-27 |
| GA-11 | 3 | Fill in the Blanks → *Fill the gaps*: a word bank tapped into slots, heat per gap | M | **Done** 23 Sep · new `fill` style and input, relay tested, not viewed |
| GA-12 | 3 | Odd One Out → *Vote, then defend*: tap the odd one, write the rule, vote heat on the reveal | M | **Done** 23 Sep · vote, held heat, defend line, unmarked; the written rule is open |
| GA-13 | 3 | Predict the Outcome → *Commit, then watch*: on stages, private prediction, confidence-weighted | M | **Done** 23 Sep · lock, watch, confidence-weighted; the written prediction is open |
| GA-14 | 3 | True/False → *Hold or fold*: split shown half-way, one switch | S–M | **Done** 23 Sep · relay tested, not viewed |
| GA-15 | 3 | **Tally entry** for paper and hands up: counts per option feed the heat reveal; nobody scored (E3) | M | **Done** 23 Sep · `manualTally`, relay tested |
| GA-16 | 3 | One-click team rows for teams without devices (E5) | S | **Done** 23 Sep |
| GA-17 | 3 | Saved class lists for teacher entry, kept on this computer only (E6) | S | **Done** 23 Sep · this computer only |
| GA-18 | 4 | **Proposal queue (N3)**, generalised from Q&A moderation | M | **Done** 23 Sep · brainstorm prompt + desk list + Use this; relay tested |
| GA-19 | 4 | Concept Chain as a branching map of phone proposals; Connection Maker as its two-ended preset | M | Mostly done · phone proposals for both; Concept Chain is a branching map with a credit per link. Connection Maker's drawn bridges are open |
| GA-20 | 5 | **Line reveal (N5)**; Time Traveler → *Place it in time* on a growing timeline | M | **Done** 23 Sep · on the slider engine, growing timeline, legacy heal |
| GA-21 | 6 | Desk parity: Horse Race lanes, Boss Hit/Miss, Definition Ask, every board control on the desk | S each | **Done** 23 Sep · generic `data-desk` mirror |
| GA-22 | 6 | Emoji hint released as a step, costing points; Definition rebuilt on stages | S | Done · the hint is a released step, and answers after it score half; Definition is Read → Recall with +30s on the desk |
| GA-23 | 6 | Ranking reveal as a heat per slot | S | **Done** 23 Sep · with the live reveal-order bug fixed |
| GA-24 | 6 | Horse Race and Boss use the room pane's top-five layout; Boss gets a reveal per hit | S | Done · the leading five and the pack, each phone's own lane; Boss's reveal is a moment. Not tested or viewed |
| GA-29 | 1 | UX pass on spoken verdicts: one path from wall and desk, a held verdict until the speaker is chosen, the speaker cleared per item, a speaker picker (teams, recent, type-ahead, Pick for me), the credit shown on the wall and phones; one shared passage for Spot entry | M | **Done** 23 Sep · relay tested, not viewed |
| GA-30 | 1 | Spoken team credit on the game's points scale, so it registers in a lesson that mixes quiz and spoken games | S | **Done** 23 Sep · 1,000 per accept, half with a hint |
| GA-25 | 2–6 | On the draw and round clock: Spin & Explain spinner, Random Challenge deck, Question Cube roll plus stages, Heads Up 60-second round | S–M each | **Done** 23 Sep · Heads Up round, deck, cube roll, the wheel lands |
| GA-26 | 7 | **Sort input (N6)**; Compare & Contrast → *Sort it* | L | **Done** 23 Sep · `sort` input, relay tested, seen on screen |
| GA-27 | 7 | Beat the Clock → self-paced *Against the clock* (relay self-paced mode) | L | Done · live, each phone runs its own stream against one clock, marked by the relay; the wall shows progress and the hardest question. Wall-paced with no-device rows. Not tested or viewed |
| GA-28 | after 7 | **Solo practice** on the share link (E8) | M | **Done** 23 Sep · Share → Practice; solo-playable games only |

**Carried from today's other work:**

| ID | Item | From | Size | Status |
|---|---|---|---|---|
| RP-01 | Rehearse with a class of 30 (and 120): a class-size choice on the rehearsal | [room-pane-redesign.md](room-pane-redesign.md) | S | **Done** 23 Sep · Present ▾ → Class of 8 / 30 / 120; not run in a browser |
| RP-02 | Lecture-scale defaults (100+): standings off, distribution on | room pane | S | **Done** 23 Sep · above 60 (not teams), standings off until S; not run in a browser |
| RP-03 | A packed, centred word cloud with stable positions | room pane | M | **Done** 23 Sep · first-seen order, centred, colour per word; not a spiral packing; not run in a browser |
| RP-04 | The desk's "need a hand" chip, seen drawn | room pane | S | To check |
| TPS-01 | Spotlight one idea during Share | [game-activity-redesign.md](game-activity-redesign.md) | S | **Done** 23 Sep as AC-06, for every idea box |
| TPS-02 | "19 of 26 have written something" during Think (a count only; the note stays private) | TPS | S | **Done** 23 Sep as AC-07 |
| TPS-03 | Smoke-test and view Think-Pair-Share on the wall and a phone | TPS | S | To check · not seen drawn |
| TPS-04 | Existing lessons' staged routines offered the stages view (ten routines since AC-05) | TPS | S | **Done** 23 Sep · offered in the inspector, never switched |

### 23 September 2026: activities to a premium standard, the build list

From [activities-premium-audit.md](activities-premium-audit.md): the 44
activities that are not games, graded against a nine-point bar (A1–A9). At
the audit there were 0 premium (Think-Pair-Share near), 17 solid, 17 thin and
9 broken: every timed moment not on stages drew two clocks. After waves 0 and
1, 0 are broken and 25 solid. The kit continues the games' numbering (N7–N14).

| ID | Wave | Item | Size | Status |
|---|---|---|---|---|
| AC-01 | 0 | **One clock (N7)**: a timed moment's ring follows the desk's Pause, +1 min and Clear; the banner stands aside | S | **Done** 23 Sep · smoke-tested |
| AC-02 | 0 | **The desk shows the live stage (N8)**, not the full list | S | **Done** 23 Sep · `SF.lightStages`; the desk not opened |
| AC-03 | 1 | **Pinned brief (N9)**: a leading untimed row stays up on wall and phone through every stage | S | **Done** 23 Sep · seen on the wall |
| AC-04 | 1 | **Work job (N10)** with Need help on the phone; **group talk (N11)**; "every 4 min" parses | S | **Done** 23 Sep · relay tested |
| AC-05 | 1 | Stages by default for Square, both Jigsaws, Carousel, Socratic, Teach Someone, Whiteboards, I Do/We Do/You Do, Design and Create | S | **Done** 23 Sep · fit measured in 23 themes |
| AC-06 | 2 | **Spotlight and hide on any idea box (N12)**, from the desk; absorbs TPS-01 | S–M | **Done** 23 Sep · browser smoke with two phones |
| AC-07 | 2 | **The written count (N13)** during a note stage, never the text; absorbs TPS-02 | S | **Done** 23 Sep · relay tested; the host never holds the words |
| AC-08 | 2 | **Prompt controls on the desk (N14)**: close an authored prompt; self-assessment held, then revealed (audit §6) | M | **Done** 23 Sep · `feedback.hold`; the rehearsal still shows sample bars |
| AC-09 | 3 | Hook and Predict on stages: a private prediction, the image pinned | S | **Done** 23 Sep, differently · keeps its split slide (the picture is the hook) and collects "What do you wonder?" to spotlight |
| AC-10 | 3 | Real-World Connection Hunt as three send stages (room, home, community) | S | **Done** 23 Sep · now a moment; a box and a spotlight per place |
| AC-11 | 3 | Plus / Minus / Interesting as three send stages filling its columns | S | **Done** 23 Sep · three spotlights side by side at the look back; browser smoke |
| AC-12 | 3 | Learning Log as private note stages; Visual Summary, Ground Rules, Preview and Scenario Analysis on the kit | S each | **Done** 23 Sep · a note per note stage on the phone; declared jobs (`[send]`) in labels |
| AC-13 | with GA-15 | Tally entry for polls and scales, and a typed idea from teacher entry (A9) | M | **Deferred** 23 Sep (Mark) · two activities would use it; nothing breaks without it; a show of hands undoes the self-assessments' hold. Built for quiz questions only (GA-15). Reasoning in [the audit's section 6](activities-premium-audit.md#tally-entry-for-polls-and-scales-is-deferred) |
| AC-14 | 4 | Benefits vs Limitations with team credit (games N1); Stations on a round clock; the Question Cube activity points to the game | S–M | Partly done 23 Sep · the Question Cube activity inserts the Question Cube game. The Battle stays a slide (Mark's decision). Stations: blocked on a rotation-aware clock |
| AC-15 | after GA-26 | Concept Card Sort and Word Splash confidence on the sort input | L | Partly done 23 Sep · the Card Sort is a Compare sort, three rounds of four plus one for Both. Word Splash: blocked on custom sort columns |
| AC-16 | 3 | Each activity declares its rooms (`plays`), shown in the library, with a catalogue test | S | **Done** 23 Sep · derived from shape (`activities/rooms.js`); one `SF.roomBadges` for both libraries |
| AC-17 | later | Connect Four as a board | L | To do |

## Log

### 13–22 September · the learner and live-room review

**22 Sep 2026.** Added 59 rows from the UX review against Google Slides, Figma and the GitHub tools, and from a three-part read-only code audit (canvas editing, canvas rendering, rail/storage/undo). The detail lives in [BACKLOG.md](#open-now). `npm test` passes 457/457, and none of the new items is under test.

- **13 Sep** — Item 1 done, `18899f7`. Fixed `.header-actions` wrapping and the
  File menu anchor. 310 tests, 168 baselines, desktop unchanged.
- **13 Sep** — Item 6 done. `room.phonesBlank` on the server, mirrored into all
  three ways a phone becomes a player; `#blankVeil` over the learner app;
  `blankPhones` control on `Shift+B` and in the room menu. Verified live against
  the LDSCI6253 deck with a real phone-sized client:
  - veil covers 375×812 fully, `body.phones-blank` applied
  - **a phone joining an already-blanked room arrives blank** — the case that
    made this room state rather than a broadcast
  - a half-typed word-cloud answer survives blank → unblank, so the veil's
    promise that nothing is lost is true rather than aspirational
  First reload test was inconclusive: the phone dropped to the PIN screen
  instead of resuming, so the late-joiner path had to be tested by blanking
  first and joining second.

- **13 Sep** — Item 12 done. 15 layout fixtures × 3 themes = 45 new baselines,
  213 total. Fixtures are written out in the runner rather than borrowed from a
  lesson, so a baseline never moves because somebody edited the lecture, and
  each is sized to the failure it holds open — four cards, a chart with long
  series names, a gallery layer with a source line.

  Layouts run against northeastern, studio and midnight rather than all seven:
  the first two carry the per-layout overrides, the third is the plain case, and
  every layout bug found this session would have been caught by any one of them.
  The full matrix would have added ~22MB to a directory already at 40MB. Widen
  `LAYOUT_THEMES` if that trade stops holding.

  **The new baselines immediately caught a bug.** A gallery rendered without a
  running build stacked every figure's caption on top of the others — the only
  rule hiding them was `.fig.step-past .fig-cap`, and `step-past` is applied by
  the reveal driver, so it never fires in a static render. That covers a gallery
  with Build on Next switched off, the editor preview, rail thumbnails and the
  presenter's next-slide pane. Now stated as "a figure is covered when a later
  one is not still hidden", which holds in both cases; re-verified that a live
  build still shows exactly one caption per press.

- **13 Sep** — Items 3 and 5 done.

  **3** The presenter sync is coalesced to one an animation frame. Measured in
  the browser: 60 `position` commands now produce **1** sync instead of 60, with
  the final state intact. The local view still updates synchronously, which is
  what makes a drag feel attached to the finger. Where there are no animation
  frames — a test vm, a headless render — it syncs straight away rather than
  inventing a timer; the first attempt used a `setTimeout` fallback and broke
  three exploration tests, because that vm has no timers either.

  **5** Added `explorationCurve(config, steps)`, which normalises once and
  samples the curve, and pointed the what-if graph at it. `explorationValue`
  stays defensive for callers handing it whatever is on a slide.

  Worth recording honestly: the payoff is **1.8×** (5.6ms vs 9.8ms for 200
  curves), not the order of magnitude "101 normalisations" implied. The finding
  was real; the cost of it was modest.

  Two measurements had to be thrown away before these. A spy on
  `SF.normalizeExploration` reported zero calls because `explorationCurve` calls
  the module-local binding, not the one hung off `SF`; and a sync count of zero
  turned out to be an instrumentation artefact rather than perfect coalescing.
  Timing the two paths, and checking `document.visibilityState` first, gave
  numbers worth quoting.

- **13 Sep** — Item 7 done, as a **floor** the room either has or has not.

  The deck already knows where its junctions are: `room.at.activity` is
  `content` while the host explains and `question` / `feedback` / `moment` at a
  check. So `room.floor` defaults to `auto` and follows it, with `open` and
  `shut` for when the teacher disagrees. `Shift+H` cycles; the room menu says
  which it is on.

  The buttons **leave** rather than grey out. A hand that is only there when
  the floor is open means something; one that is always there is wallpaper.
  Enforced on the server too, not only hidden: a hand-crafted client that
  joined and sent an `ask` on a content slide came back with *"Questions open
  at the next check-in."*

  **Corrected mid-build: pace signals are outside the floor.** Gating them
  broke two tests, and the tests were right — `kind: 'lost'` means "I am lost",
  which is only any use while somebody is explaining, i.e. exactly when the
  floor is shut. A pace signal is also anonymous, aggregated and expires on its
  own, so it is not the channel anyone can flood. Questions are. This differs
  from the original instruction, which included the hand; worth revisiting if
  the room turns out to abuse it.

  Verified live across all three modes: auto on content (ask and Got it gone,
  hand stays), auto at a junction (all three), host-forced open on content, and
  host-forced shut at a junction.

- **13 Sep** — Item 2 done, and mostly retracted. The buttons were 42×42, not
  36×36; the 36px only happens below 380px and is load-bearing — 9 × 44px + gaps
  is 444px against a 375px screen. The real gap was two pixels on touch, now
  closed with `@media(pointer:coarse) and (min-width:381px)`. Verified 44×44 at
  500px coarse with the pill still fitting (480 of 500), 42×42 unchanged on a
  fine pointer, 36×36 unchanged below 380px.

  My first attempt put the rule in `app.css`, where it never applied at all:
  `customize.css` loads later and sets the same selector. It looked right in the
  file and did nothing in the browser.

- **13 Sep** — Item 4 done, and graded too high. The inspector no longer writes
  to the slide while drawing it: `config(slide)` goes into a local and reaches
  `slide.exploration` only through `commit()`, from an actual edit.

  Half the original finding does not survive. It claimed edits went unmarked,
  but `editor.js` passes `touched()` in **both** callbacks, so every edit path
  already marked the document dirty. And after item 1 gated `exploration` to
  the types that read it, the render-time write was writing what `normalizeSlide`
  would write on save anyway. What was left is a render function mutating the
  document, which is worth not doing, but it was not the data-loss risk I wrote
  up. Verified: selecting a slide no longer changes it; a text edit still
  persists.

### 22 September onwards · the UX review, code audit and games

- **23 Sep 2026.** Deployed `6888921` to `deploy-render`: the small
  backlog items, RP-01–03 and UX-31. `npm test` passed 529/529 on that commit
  in a clean worktree. None of RP-01–03, UX-31 or TPS-04 has been seen in a
  browser.
- **23 Sep 2026.** RP-01, RP-02, RP-03 and UX-31 built. Rehearse with a
  class of 8, 30 or 120; a lecture (over 60) keeps the standings off the
  wall until S; the word cloud keeps its words where they are; the panel
  field lights while its words are typed on the slide. Not seen in a
  browser; `npm test` passed once deployed (next entry up).
- **23 Sep 2026.** Small items from the backlog. TPS-04: older staged-
  routine slides are offered stages in the inspector. CA-43: a carried
  slide is held by id. CA-53: own-key lookups. CA-54: one `SF.cssUrl`.
  UX-53: comma is the white screen. #7 was already done; its row was
  stale. 528/528 before the last merge.
- **23 Sep 2026.** Docs only: the games audit's kit gains K25–K29 from
  GA-19–27, and AGENTS.md notes the relay-marking exception and the render
  surface probe.
- **23 Sep 2026.** GA-27 is done. Live Beat the Clock is a sprint: each
  phone runs its own stream against one clock, marked by the relay as it
  taps (the one place the relay marks; games audit, section 6). The wall
  shows the clock and the room's progress, then the hardest question. Not
  tested or viewed, at Mark's request.
- **23 Sep 2026.** GA-24 is done. A race past eight lanes shows the
  leading five and the pack, and each phone its own lane and place (a new
  `raceLanes` message). Each Boss reveal is a moment: the damage, the
  chunk off the bar, and the room's accuracy as the attack. Not tested or
  viewed, at Mark's request.
- **23 Sep 2026.** GA-22 is done. Emoji Guess: an answer given after the
  teacher released the hint scores half (decision in the games audit,
  section 6). Definition Challenge: a Read → Recall track, and +30s for the
  reading from + or the desk. `npm test` 528/528 from a clean worktree.
  Not viewed.
- **23 Sep 2026.** GA-19: Concept Chain is a branching map. Each Accept adds
  a branch off the term and is credited as it lands (a new `oralCredit`
  message); the term stays open until Next or the clock. This also fixed a
  lost credit: the relay had no question for a chain, so an Accept's points
  never reached the scores. Two relay tests; `npm test` 527/527. Not viewed.
- **23 Sep 2026.** AC-13 deferred by Mark: tally entry stays for quiz
  questions only. Reasoning in the activities audit, section 6.
- **23 Sep 2026.** AC-14 and AC-15 in part. The Question Cube activity
  inserts the Question Cube game, and the Card Sort is a Compare sort, both
  redone after `de69598`. The Battle stays a slide, by Mark's decision.
  525/525.
- **23 Sep 2026.** The game AI now writes Compare's sort statements and
  Question Cube's six faces, which unblocks activities AC-14 and AC-15 on the
  activities side. The starter's statements no longer leak into AI
  comparisons. 523/523.
- **23 Sep 2026.** GA-28: Share → Practice carries the solo-playable games
  for one learner. Games that need a room become a card that says so. The
  share smoke scenario passes. 521/521.
- **23 Sep 2026.** GA-15–17, skipped alongside wave 3, are done: tally entry
  (counts per option join the wall's bars, with no names and no scores),
  one-click team rows, and saved class lists kept on this computer. 520/520.
- **23 Sep 2026.** Activities wave 3 (AC-09–12, AC-16).
  - A stage label may declare its job (`[send]`). Each send stage has its
    own idea box, and up to three spotlights stand on a slide, each named
    for its stage.
  - A phone keeps a private note per note stage.
  - Seven activities moved onto the kit: Ground Rules, the Connection Hunt,
    Scenario Analysis, the Learning Log, PMI, Visual Summary, and Preview
    (a prediction box). Hook & Predict keeps its picture and collects
    wonders.
  - Every activity declares its rooms, shown as badges.
  - 519/519; `room-output` smoke adds PMI.
- **23 Sep 2026.** Six square pegs fixed, where games were fitted into
  generic pieces:
  - Question Cube's verdict words;
  - Heads Up clue-givers see the term (the guesser never does);
  - Predict's bet is placed with the pick, plus a private why;
  - Odd One Out's phones defend a pick;
  - Chain and Connection proposals are shaped like links and grow on the
    slide;
  - Time Traveler's phone draws the timeline.

  518/518. Not viewed.
- **23 Sep 2026.** Activities wave 2 (AC-06–08, closing TPS-01 and TPS-02).
  A desk block beside the notes spotlights or hides any idea. The
  spotlight goes on the wall without a name and stays for the slide. A
  note stage's phones report only that they have written ("1 of 2 have
  written something"). The desk closes an authored prompt, and the two
  self-assessments are held until Show results. 513/513; a new
  `room-output` smoke drives a host and two phones.
- **23 Sep 2026.** GA-26: Compare & Contrast is a sort (a new `sort` input).
  Statements go into A only, Both or B only; the reveal names the one most
  misfiled. Seen on screen. 513/513.
- **23 Sep 2026.** The activities audit is written
  ([activities-premium-audit.md](activities-premium-audit.md)) and waves 0–1
  are done (AC-01–05). Timed moments keep one clock that the desk drives.
  The desk shows the live stage. Ten routines run as stages, with a pinned
  brief, a work job and group talk. 508/508; activity smoke passes.
- **23 Sep 2026.** GA-27 (most of it): Beat the Clock is one round. The
  questions flow as the room answers, speed is scored per question, and
  "Time!" shows the room's total. Stale playbook overrides removed. 503/503.
- **23 Sep 2026.** GA-25 is done: Spin & Explain's wheel spins and lands
  before the concept. Compare & Contrast phones send points through the idea
  box (an interim for GA-26). Entrance animations run in the show only.
  501/501.
- **23 Sep 2026.** Question Cube is a real roll: six faces on the Random
  Challenge engine, with face colours and "N faces left". Nine stale setup
  lines are refreshed. 501/501.
- **23 Sep 2026.** GA-21: every wall game control is on the desk through
  `data-desk` (Boss, race lanes, Definition Ask). GA-22 in part: Emoji's
  hint is the last released step, not the heading. 500/500.
- **23 Sep 2026.** GA-23: Ranking's reveal orders the rows (they used to
  stay shuffled and muted), shows the slot heat and names the commonest
  swap. 500/500.
- **23 Sep 2026.** GA-20: Time Traveler places events on one growing
  timeline (the slider engine on a year scale). Old typed games heal.
  500/500.
- **23 Sep 2026.** GA-18: the proposal queue. Concept Chain and Connection
  Maker take proposals from phones (anonymous on the wall, named on the
  desk). Use this credits the author. GA-19 is partly done. 499/499.
- **23 Sep 2026.** GA-11: Fill the gaps. There is a new `fill` style and
  input: passage [gaps], a word bank with lures, a per-gap reveal and
  partial marks. Teacher entry works by key. A rejoining Ranking answer is
  echoed correctly now. 498/498.
- **23 Sep 2026.** GA-13: Predict the Outcome commits, locks (with the
  room's split showing), watches, then reveals; confidence weighs the score.
  493/493.
- **23 Sep 2026.** GA-14: True/False Showdown is hold-or-fold. The room's
  split shows on Next (or half-time); each phone may switch once; the reveal
  shows before against after and the switch count. 492/492.
- **23 Sep 2026.** GA-12: Odd One Out is a vote. Phones tap their pick; the
  split is held, then drawn as heat on the tiles with a line inviting the
  next pick to defend its rule. Votes are `unmarked`, so they never touch
  accuracy. 490/490.
- **23 Sep 2026.** Wave 2: GA-09 (the draw) and GA-10 (the round clock) are
  done, and GA-25 in part. Random Challenge is a deck; Heads Up is a timed
  round that auto-advances and ends on "Time!". The audit's claim that Spin &
  Explain played in authored order is corrected. 489/489.
- **23 Sep 2026.** GA-30: an accepted spoken answer is worth one quiz
  question to the speaker's team (`SPOKEN_POINTS` 1,000; with a hint, 500),
  so it registers beside quiz averages in one lesson's standings. The +1/+2
  copy is updated in the catalogue, the editor and the playbook. 488/488.
- **23 Sep 2026.** GA-29: a UX pass on wave 1. There is one verdict path
  (wall pads included). A scoring verdict is held until the speaker is
  chosen. The speaker is cleared per item, except in Heads Up. The dropdown
  is replaced by team buttons, recent-speaker chips, type-ahead and Pick for
  me. The credit shows on the wall and phones without naming other students.
  Spot entry uses one shared passage. `npm test` 488/488. GA-30 opened (spoken
  points scale).
- **23 Sep 2026.** GA-06–08 (wave 1) completed. Spoken verdicts now
  credit a selected team only; individual play counts accepted explanations
  unless the teacher explicitly enables scoring. Spoken phones receive a
  listen/watch card, and every game style declares phone, team, teacher-entry
  and solo support shown in the format library. The room contract has a test.
  `npm test`: 487/487 passing; the live server was restarted.
- **23 Sep 2026.** GA-01–05 (wave 0) completed. Word Reveal scores each
  answer at its relay timestamp; Bowl's target is a game setting with legacy
  saves migrated; Studio reads the model's single preset bank. Teacher entry
  now records Ranking permutations and Spot word taps, and rejected entries
  show a row-level reason. `npm test`: 484/484 passing. The local server was
  restarted after its relay changed.
- **22 Sep 2026.** Backlog created from the [UX deep dive](ux-deep-dive.md).
  UX-01 to UX-04 were reproduced in the browser. UX-05 and UX-06 were seen
  once and not traced.
- **22 Sep 2026.** Code audit added (CA-01 to CA-54): three parallel read-only
  reviews. I re-checked CA-01, CA-10, CA-20, CA-30, CA-40 and CA-41 in the
  code myself. `npm test` 457/457 passes; none of these is under test.
