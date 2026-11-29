# Week 11 · Is it fair, and does it work? Ethics and evaluation: lesson plan

A plan for the Week 11 lecture and lab of LDSCI6253 Advanced Information Presentation & Visualisation, written before anything is built. You chose **ethics and evaluation** (26 Nov 2026). Storytelling is not a part of its own here, because Week 9 already taught who drives the story. It comes back only where ethics needs it (framing, the honest headline).

It draws on four sources:

- **Dimitris Mylonas's LDSCI5209 lecture** (`Story telling/Data Vis Stories/12_Lecture_IPDV_Evaluation_Storytelling.pdf`, 43 slides). Its first half is the strongest evaluation material we have:
  - why we evaluate;
  - Munzner's nested model, top-down and bottom-up;
  - the four threats to validity;
  - Sedlmair et al.'s validation process;
  - five criteria (functionality, effectiveness, efficiency, usability, usefulness);
  - quantitative and qualitative studies, and a usability test of the student's own project.

  Its second half (story genres, Freytag, TED's ten commandments) is storytelling and talks. It is left out.
- **The 2025 Week 11 deck** (`01_Lecture_IPDV_11.pdf`, 30 slides, "Art of Story Telling"). It is mostly a heavy menstrual bleeding (HMB) infographic brief. Two pieces fit this week:
  - the **FACT** trust checklist (Factual, Accessible, Consistent, Timely);
  - the **glance, scan, study** test (3 s, 10 s, 30 s or more).

  Its "Colour psychology" slide makes claims with no source ("purple: dignity"). It is not carried over.
- **The AE2 brief for 2026–27** (green jobs and skills in London). Three of its parts ask for this week's ideas:
  - §4 asks for trust, source attribution, uncertainty and small samples, and a **peer review** of one another's charts for **credibility, clarity and honesty**;
  - §5 asks for ethical responsibilities, countering misleading narratives ("overstating job growth, cherry-picking favourable regions or time periods") and **ethical frameworks**;
  - the brief names "evaluation and storytelling" as Week 11.
- **Weeks 2, 9 and 10, so we don't repeat them** (§2).

The proposed key is `ipdv-ethics-w11`, built by `tools/build-ipdv-week11.js` with its slides in `tools/ipdv-week11/`, in the `northeastern` theme. It reuses the Week 5, 8, 9 and 10 helpers: the route drawing, `reveal`, `panels`, `codeSvg` and the Build-it steps from a `steps.py`.

**Status:** built (27 Nov 2026), reviewed and revised (29 Nov 2026): 55 slides, about 76 minutes by the notes, all in the student copy too, from `node tools/build-ipdv-week11.js`, key `ipdv-ethics-w11`; the lab tutorial, challenge and solutions in `lessons/11_*`. §10 says what was built and where it differs from this plan. Not committed yet.

---

## 1. The journey in one line

> Students walk in thinking **a chart is honest if every number on it is true**. They walk out knowing that a chart built only from true numbers can still mislead, leave people out, or hide how unsure it is. They can **check a chart before they publish it**: is it fair to the data, to the people in it and to the reader, and does it actually work for that reader? They can build the fixes in Altair and run a short test with real people.

Two questions carry the lecture: **Is it fair?** (ethics) and **Does it work?** (evaluation). The bridge between them is that you only find out whether a chart misleads by watching someone read it.

## 2. What carries over, so we don't repeat it

- **Lie factor, truncated axes, 3D and Tufte's six principles:** Week 2. Here they get one recall slide. The new idea is the *subtle* kind: every number is true, but the choices around them mislead.
- **Honest context, the headline title, author against reader:** Week 9. The headline returns as "can the headline be checked against the chart?".
- **The label is someone's choice (the playlist's genre), accuracy hides who is wrong:** Week 10. This returns as "who chose the categories?" and as the bridge from models to people.
- **Munzner's nested model:** Week 3, reused in Week 9. Stop 4 recalls it in one slide and adds the threats.
- **Colour-blind-safe palettes:** Week 4. They return as accessibility being an ethical duty, not a style.

## 3. The student journey

### 3.0 Support, not answers: worked on air, pointed at green jobs

AE2 asks students to analyse green-jobs charts, find what misleads, show uncertainty and apply an ethical framework. If the lecture does that on green-jobs data, it hands them the answers. So the line is:

- **Every worked example is on London air (NO₂), never on green jobs.** It is the Week 9 file students already know (`assets/lesson/ipdv/week9/no2_london.csv`: London Air Quality Network annual means, 2010–2025, monitors with at least 75% data capture, already sourced in the Week 9 plan). It has every problem this week needs:
  - a window you can cherry-pick (start in 2010 or in 2020);
  - sites you can cherry-pick (Marylebone Road or a suburban monitor);
  - monitors that open and close, so some years have fewer of them;
  - places with no monitor at all, so whole areas are left out.
- **Green jobs appear only as questions to take away**, one at the end of each stop, under the heading "In your AE2 data". For example: *"Which years does your source start and end on? What would the line look like from a different start?"*, or *"Does your source say how big its sample is?"* The lecture does not answer them.
- **The lecture does not show, critique or redraw any chart from the GLA blog, the ONS release or the Nesta review**, and does not say which framework fits green jobs. That is AE2 §2 and §5.
- **The method is taught in full; applying it is theirs.** The Build-it code is general. It works on any table with a year, a place and a value, so students can reuse it, but the chart they make and what they say about it is their own work.
- **The lab challenge is on air too.** The only green-jobs work in the lab is the peer review of students' own AE2 charts. That review gives feedback on credibility, clarity and honesty, not fixes. Tutors don't redraw a student's AE2 chart.
- **No invented facts.** Every NO₂ figure on a slide is computed from the file by `steps.py`, as in Week 10.

### 3.1 Five stops, one question each

**Part 1. Is it fair?**

1. **True numbers, false picture.** *Can a chart mislead when every number is right?*
   - One recall slide of Week 2's tricks.
   - Then the subtle ones, each as a pair built from the same table: a cherry-picked time window, a cherry-picked site, an average whose monitors change from year to year, a dual axis, and a headline the chart doesn't support.
   - **Build-it:** one Altair chart, two framings, by changing only the filter and the title.
2. **How sure are we?** *What does the chart owe the reader about doubt?*
   - How many monitors stand behind each yearly number, and what a 75% data capture means.
   - Showing the interval, not just the point (error bars, a band, faded marks for low-confidence rows), and saying "estimate" in the title.
   - **Build-it:** `mark_errorbar` from the spread of the monitors, and an opacity rule for years with few monitors.
3. **Who is in the data, and who is left out?** *Who could this chart hurt, or leave out?*
   - Categories someone chose ("roadside" or "suburban"), places with no monitor, so the people living there are not in the data, and small counts that could identify a person.
   - Accessibility as fairness: alt text, colour-blind safety, plain words.
   - Three frameworks, one line each:
     - the UK Statistics Authority's **Code of Practice for Statistics** (trustworthiness, quality, value);
     - D'Ignazio and Klein's **Data Feminism** (who is counted, who decides);
     - the ODI **Data Ethics Canvas**.
   - **Build-it:** mark the boroughs with no monitor instead of leaving them blank, suppress values resting on too few monitors and say so on the chart, and write alt text with Altair's `description`.

**Part 2. Does it work?**

4. **Where can a chart go wrong?** *At which level did it fail?* Week 3 taught the four levels and Week 9 reused them, so this is one recall slide. The new idea is the **threats** and how you check each one.
   - Munzner's nested model (the existing `nested-model-four-levels.png` and `nested-model-threats.png`), with the four threats:
     - the wrong problem;
     - the wrong data or task;
     - the wrong picture;
     - the wrong build.
   - The point: each level has its own check, and a beautiful chart can fail at the top level.
5. **Watch someone read it.** *How do you find out whether it works, this week, with no budget?*
   - The glance, scan, study test (3 s, 10 s, 30 s).
   - A five-person think-aloud ("say what you see"). Nielsen's argument that five users find most problems is cited, with a `factCheck` on the figure.
   - The five criteria, cut to the three a student can test: clarity, honesty, usefulness.
   - A peer-review card that matches AE2's three words: **credibility, clarity, honesty**.

**Arriving:** a one-page **before-you-publish checklist** that joins both halves (fair to the data, fair to the people, fair to the reader, tested with a reader). It leads into the lab.

### 3.2 Words arrive after the experience

Each stop opens with a picture or a vote, and the term comes after: *cherry-picking*, *denominator*, *uncertainty*, *disclosure*, *nested model*, *threat to validity*, *think-aloud*. A "six words" slide comes early, as in Week 10.

### 3.3 Learning outcomes

By the end, students can:
1. explain how a chart built from true numbers can still mislead, and name the choice that does it;
2. show uncertainty and small-sample warnings on a chart in Altair;
3. judge who a chart could leave out or harm, and apply one named framework;
4. place a chart's failure at a level of Munzner's nested model;
5. run a short reader test and a peer review, and change the chart because of what they find.

## 4. Running order (90 minutes)

| Min | Part | What happens |
|---|---|---|
| 0–8 | Opening | Recall Week 10, the route with Week 11 marked, today's data, the hook (two true charts with opposite headlines: hands-up vote "which is honest?"), the statement, outcomes, six words |
| 8–28 | Stop 1 | Week 2 recall, the six subtle framings as pairs, the Build-it |
| 28–40 | Stop 2 | Small samples, intervals, the Build-it |
| 40–55 | Stop 3 | Categories, disclosure, accessibility, three frameworks, the Build-it |
| 55–58 | Bridge | "You only find out by watching someone read it" |
| 58–70 | Stop 4 | Nested model, threats, a "which level failed?" quiz on three real cases |
| 70–84 | Stop 5 | Glance, scan, study done live on one chart; think-aloud; the peer-review card |
| 84–90 | Arriving | The checklist, the lab bridge, the closing line |

## 5. Set pieces

- **The hook:** the same NO₂ file drawn twice, both true. One says London's air is barely better, the other that it is transformed. The room votes, then the reveal shows the one filter that differs.
- **The glance test, live:** a chart is shown for 3 seconds, then hidden. The room says what it said. Then 10 seconds, then 30. What people remember is the evaluation.
- **"Which level failed?":** three short cases, each placed on the nested model by a vote.

## 6. The lab (one hour)

Three notebooks, as in Week 10: a tutorial, a challenge and its solutions.

- **The tutorial** walks every Build-it on the NO₂ data:
  - two framings;
  - intervals;
  - suppression;
  - alt text;
  - a lie-factor check written as a function.
- **The challenge, "Audit this chart":** a misleading NO₂ chart is given to students. They:
  - find what misleads (graded with `check` cells);
  - fix it;
  - add uncertainty and a source line;
  - write alt text;
  - run the glance test on a neighbour.
- **Peer review:** pairs swap one AE2 chart and fill the credibility, clarity and honesty card. AE2 §4 asks them to reflect on the feedback they gave and got, so the lab is when that happens, before the 4 December hand-in.

## 7. The 2025 decks: what to keep and what to fix

| From | Keep | Fix or drop |
|---|---|---|
| Mylonas, why evaluate (p5) | The four reasons | Fold into stop 4's opening |
| Mylonas, nested model (p5–8) | All of it, with our existing pictures | One idea per slide |
| Mylonas, Sedlmair's process (p9) | One line in the notes | Too much for 90 minutes |
| Mylonas, five criteria (p10) | Cut to the three students can test | |
| Mylonas, quantitative and qualitative (p11) | One slide | |
| Mylonas, usability study (p12) | It becomes the lab's peer review | |
| Mylonas, storytelling and talks (p13–41) | Drop | Week 9 covered it |
| 2025 W11, FACT (p16) | Keep as a trust check in stop 3 | Tie each letter to a chart fix |
| 2025 W11, glance, scan, study (p17) | Keep as stop 5's live test | |
| 2025 W11, colour psychology (p19) | Drop | No source |
| 2025 W11, HMB infographic brief | Drop | Not this week's topic. The figures had no sources |

## 8. Cautions

- **AE2 is now due by 13:00 on Friday 4 December 2026**, a week's extension from 27 November. Week 11 comes before the hand-in, so every Build-it and the peer review are framed as AE2 work (§4 and §5 of the brief). The slides give the new date.
- **AI is prohibited on AE2.** The lecture doesn't suggest AI tools for writing alt text or captions.
- **No invented facts**, especially here: a lecture on honest charts can't carry an unsourced number. Every figure is fetched and cited, or shown as a placeholder.
- **Ethics without preaching.** Each ethical point is shown as a chart choice a student can change, not as a rule.

## 9. Decisions before building

| # | Decision | Recommendation |
|---|---|---|
| D1 | When is Week 11 taught, before or after the AE2 hand-in? | **Settled: before.** AE2 was extended to 13:00 on Friday 4 December 2026, so Week 11 feeds it |
| D2 | The lecture dataset | **Settled: London NO₂ (Week 9's file) for every worked example.** Green jobs appears only as questions to take away (§3.0), so the lecture supports AE2 without answering it |
| D3 | The three frameworks | **UKSA Code of Practice, Data Feminism, ODI Data Ethics Canvas**, one line each |
| D4 | A live room activity | **A hands-up vote** for the hook and "which level failed?", as in Weeks 9 and 10 |
| D5 | Lab peer review | **A printed or Canvas card** (credibility, clarity, honesty), done in pairs |

## 10. What was built

- **Files:**
  - `tools/build-ipdv-week11.js` writes `lessons/11_Lecture_IPDV_Ethics_Evaluation.sfbundle.json`, its `_STUDENT` copy and `js/lessons-ipdv-week11.js`, loaded by `index.html`;
  - the slides are in `tools/ipdv-week11/lesson.js` and the drawings in `drawings.js`;
  - `tools/ipdv-week11/code/steps.py` runs the five Build-its, draws their pictures, writes `data/facts.json` (every number a slide says) and `assets/lesson/ipdv/week11/week11_build_its.py`;
  - `tests/week11.test.js` (6 tests).
- **Data:**
  - Week 9's file, rewritten to `assets/lesson/ipdv/week11/no2_london.csv`, with each borough named as the borough map names it. Renamed: the Crown Estate monitors go to Westminster, Heathrow to Hillingdon, the National Physical Laboratory to Richmond upon Thames, and Gunnersbury Avenue (HS8, filed as "Hounslow and Ealing") to Hounslow, after its code.
  - The map is Week 5's `london-boroughs.geojson`, copied beside it.
- **Build-its (5):** set up (monitors per year), one road two framings, two axes or one, show how sure you are (kerbside, the 95% range and the count), and say where there is no data (the 2025 borough map, with alt text).
- **Each Build-it is typed live, on Week 5's code ↔ chart slide** (the `codechart` figure, in its notebook-cell mode, `chart: 'output'`). Each click types the next part of the code on the left, with a red bar beside the new lines; the earlier lines stay, lightly dimmed. While it types, the right says *Running…*. Then it shows what the cell prints so far: a table (`air.head(3)`, the kerbside counts, the borough counts), the chart as built so far, or a note that nothing prints yet. The caption band under both says what that part does and why, and the last click keeps the chart and says what it shows and why it matters. Every output is the real output of the lines on screen: `steps.py` runs them (`DEMO`, written into `steps.json` as `demo`). The words are the steps' captions, editable in the studio's Figure tab, and they live in `BUILDS` in `lesson.js`, one per part. The map's code is too long for one page, so the cell above scrolls away into a comment after its first part. To do this, `src/figures/codechart.js` gained the output mode (outputs, `out` and `outNote` per step, a caption band, and `codeSize`/`codeLh`/`codeY`). The charts are inlined as small PNGs (`out-<id>-<k>.png`, 48 colours, octree so the small red counts survive). Earlier lines are dimmed to 0.72, readable from the back. Every finished chart names its source; the two-axes chart names each line in a key by colour and by dash; the map's gaps have their own key. The built-in file is 545 KB.
- **Ethics and evaluation, shown:**
  - *What makes a chart ethical?* (after the hook's verdict) defines it on screen: fair to the data, to the people counted, and to the reader, and who is harmed when it isn't. The close comes back to the same three. The map of the day names the two halves *ethics* and *evaluation*.
  - One framework is applied to the borough map (a column on the frameworks table), then a worked paragraph on air shows the move AE2 section 5 asks for: the framework's question, what the data shows, what changed on the chart.
  - Stop 5 evaluates one chart end to end: the glance test (the chart, then a hidden slide where everyone writes a sentence), the think-aloud task, *Two reviews of the three-second chart* (a weak review beside a strong one, made up and labelled so), and *One change, then the next reader*: Week 9's headline chart, then the same chart with its last point labelled ("31 in 2025: under the limit since 2024") and its source named (`eval-before.png`, `eval-after.png`, drawn by `steps.py`).
  - The peer review follows the AE2 brief (section 4, "Peer Review"): *The peer review in AE2: what counts* (the feedback a student gives is not marked and is outside the 600 words; the reflection on what they gave and got, and what it changed, is inside section 4's 600 and marked; with no feedback, they say so and reflect on their own review), *The peer review, step by step* (swap, read with a task, write the card, get yours back, reflect), and *A reflection, worked on air* (what the reader saw, the word it hit, what changed). The section 4 rubric asks for before/after examples and critical reflection; the one-change slide is that. The lab activity's part F says the same, and its teacher note quotes the brief.
  - Stop 4 now has its own take-away questions, and *Carry it over to your own data* sets each move on air beside the same move on any table, with nothing about green jobs in it. Each take-away slide names its AE2 section.
- **The numbers it rests on:**
  - Marylebone Road: 98 in 2010 to 31 in 2025 (−68%), and 44 to 42 from 2020 to 2023.
  - Slade Green, Bexley: 31 to 16 (−48%).
  - Monitors in the file: 87 in 2010 and 59 in 2025.
  - In 2025, 12 of London's 33 areas (32 boroughs and the City, which is one of them) have no monitor in this file and 6 have one.
  - Kerbside has 5 to 12 monitors a year: few, but not the fewest kind (industrial has 2 to 6).
- **Differences from §3:**
  - Stop 1's five choices are years, place, unit, axes and headline. "An average whose monitors change" moved to stop 2, where it is the opening slide.
  - The glance test uses Week 9's headline chart.
  - The frameworks are a three-row table.
  - FACT is kept and labelled as a classroom checklist, not a published framework.
- **Facts to check:** six slides carry a `factCheck` note:
  - the 40 µg/m³ limit (Air Quality Standards Regulations 2010);
  - the ULEZ and lockdown dates;
  - the kerbside and roadside distances (Defra LAQM guidance);
  - the framework wordings (UKSA Code, ODI canvas, D'Ignazio and Klein);
  - Munzner's names for checking before and after;
  - Nielsen's five-user claim.
  - The brief answered the two notes that asked for it (how the feedback counts, and what a student does with no feedback); they now say what the brief says. The brief still gives the original hand-in date (27 November); the lecture uses the extended 4 December.
- **The lab:** built by `tools/ipdv-week11/code/notebook.py` and `activity.py`, each run end to end.
  - `11_Notebook_IPDV_Ethics_Evaluation.ipynb`: the tutorial, every Build-it with a Try-it, plus a Try-it for a source that publishes a range (`mark_errorbar` with `y` and `y2`), indexing to 100 and the lie factor as a function.
  - `11_Activity_IPDV_Chart_Audit.ipynb` and its `_Solutions`: the challenge. It audits "London's kerbs are getting dirtier" (+16% from 2011 to 2014, inside a −65% fall from 2010 to 2025), with 12 blanks, checks, plan-B pictures and a 6-mark guide. Part F starts with the student's own AE2 chart (F1: the take-away questions, answered by the student, with no model answer), then the peer review as questions, with a place to note what came back. The hand-in date is a blank to fill, so it can't fall on the AE2 deadline.
  - The notebooks read their files from their own folder only.

## Change log

- **26 Nov 2026:** first plan, written from the Mylonas evaluation lecture, the 2025 Week 11 deck and the AE2 brief. Ethics and evaluation, as the user chose.
- **27 Nov 2026:** D1 settled. AE2 was extended by a week to 13:00 on Friday 4 December, so Week 11 is taught before the hand-in and feeds it.
- **27 Nov 2026:** support, not answers (§3.0). Every worked example moved to London NO₂. Green jobs is left as questions to take away, and no GLA, ONS or Nesta chart is critiqued, so the lecture doesn't do AE2 for the students. The nested model is a recall, since Week 3 taught it.
- **27 Nov 2026:** built: 55 slides, five Build-its on London's air, the three lab notebooks and `tests/week11.test.js` (§10).
- **27 Nov 2026:** the explanation and reasoning were thin. First tried a "Build it, explained" slide after each Build-it; undone. Each Build-it now shows its code in phases on one slide, with a caption box that explains each part and the reasoning, then the chart (55 slides, back within 90 minutes).
- **27 Nov 2026:** the phased slides felt static: the code faded in and its output couldn't be seen. Rebuilt on Week 5's code ↔ chart demo: the code types itself in, part by part, and the real output of the lines on screen (a table, the chart so far) appears beside it, with a caption band saying what is happening. `codechart` gained a notebook-cell output mode; the `panels` options added for the phased version were taken out again.
- **27 Nov 2026:** 25 of the 55 slides were the same label-and-sentence list. Each now takes the layout its words argue for: the deadline as a key fact, the data and the doubt as number panels, the six words as a mind map, the loud and quiet tricks and the two kinds of evidence as compares, the ULEZ headline as a claim check, the categories on a spectrum, the boroughs with no monitor as a key fact, the left-out readers as an iceberg, FACT as four big letters, the glance test as a timeline, the think-aloud and the lab as journeys, the outcomes and the peer review as side-heading lists. The two that recur keep one shape each: every recap is three numbered columns, every AE2 take-away four question cards. Same facts and notes; `tests/week11.test.js` reads the 12 of 33 from the key fact.
- **29 Nov 2026:** reviewed by 15 inspectors, one lens each (ethics defined, bad against good evaluation, the charts, AE2 readiness, plain words, accessibility, back-of-room clarity, flow, the Build-its, facts, support not answers, engagement, notes, frameworks, a student reading the copy alone). Their three key findings: ethics was never defined on screen; evaluation was described, never shown on a chart; several charts broke the rules the lecture teaches (no source line, colour alone, gaps that merge on a projector). All five batches of fixes made (§10): the ethics slide, the evaluation run on one chart (two reviews, before and after one change), a framework applied on air, stop 4's questions and the carry-over slide; the facts (kerbside is not the fewest kind, "nearly halved", the City is not a borough, Pale/Pink); the charts (source lines, a key by colour and dash, a stronger map key, darker counts, alt text on every picture); plain words (ULEZ, µg/m³, the four levels, "the count", index to 100); and the notes (a predict-then-reveal prompt at six moments, a glance-test routine, every recap and mapping corrected). 62 slides, about 80 minutes by the notes.
- **29 Nov 2026:** the peer review, from the AE2 brief: three slides (what counts, step by step, a reflection worked on air) and the lab's part F, all from the brief's section 4 "Peer Review". 64 slides. The studio's design check was then run on every slide: once its panel stopped carrying notes over from the slide before (a repeated key, `inspectorSlide.tsx`), 15 slides had real warnings and all are fixed; the check now leaves out the theme's brand eyebrow, warns about shrinking only when what is left is under 54px (a 150px figure drawn at 60px still reads), and a reveal's tag pill is sized from its letters at 18 units each (13 left long tags spilling out). No slide in Week 11 has a design-check warning.
- **29 Nov 2026:** restructured for repetition and scaffolding, 64 slides to 55 (about 76 minutes). The opening had four slides that only oriented: the course route and the outcomes went (the map of the day carries each stop's question), and the six words are now defined where each is used (stop 1's list, the stop 2, 3 and 4 section lines, the think-aloud). The hook comes sooner, and the data slide follows the definition of ethics. Each stop had ended with two slides (AE2 cards, then a recap read out); it now ends with one recap asked before it is shown (the title is the question, three cards the answers, a click each), and the AE2 questions for every stop are gathered in two *Carry it over* slides at the close. FACT went (its source line joined the first of the five questions), *Why evaluate* joined the nested-model slide, and the peer review's steps joined the lab journey. *Which level failed?* gained case E, the hook's chart B, so Part 2 looks back at Part 1.
- **29 Nov 2026:** the two blanks that waited for a live room result went (the after-caption on *One change*, and the reflection's "answered in [__] seconds"), with the notes that asked for them. The course route came back as slide 4, *Eleven weeks in, one to go*: Week 12, the final week, is web apps and AI (last year's title, "Web App & Ai"), and the closing note points to it instead of the infographic. 56 slides.
- **29 Nov 2026:** the coverage map misled the way the lecture warns against: its grey sat beside the palest blue and read as clean air, and its pink (one monitor) read as the worst air. Both gaps are now grey, light for no monitor and dark for one, and the averages use only the darker part of the blues (`extent: [0.4, 1]`), so no blue passes for grey. The subtitle says "Grey is no data, not clean air". Changed in the Build-it, its captions and notes, the tutorial and the activity's part D.
