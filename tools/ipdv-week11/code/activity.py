"""Week 11's lab challenge (LDSCI6253, ethics and evaluation): "Audit this chart".

One hour. A chart is handed out with a true title and true numbers that still mislead: "London's kerbs are getting
dirtier", from four cherry-picked years on a zoomed axis, with no count, no range and no source. Students find what
misleads (with checks), fix it with the lecture's Build-its, name the gaps on a map, write the alt text, run a glance
test on a neighbour, and then peer-review one AE2 chart with the card. Every worked example is on air, never on the
AE2 green-jobs data (docs/ipdv-week11-plan.md, section 3.0). One source, two notebooks:

    lessons/11_Activity_IPDV_Chart_Audit.ipynb             the student copy: tasks, with blanks (___) to fill
    lessons/11_Activity_IPDV_Chart_Audit_Solutions.ipynb   the teacher copy: every blank filled and run, what each cell
                                                           should show, timings, an error guide, a picture of every
                                                           chart (plan B), sample answers, a marking guide

In the code below, ⟦…⟧ marks what the student writes: the student copy shows ___ there, the teacher copy what is
inside, so the two copies can never disagree. Every number in a check or a heading is worked out from the data here.

    uv run --with nbformat --with nbclient --with ipykernel --with altair --with pandas \\
        --with vl-convert-python python tools/ipdv-week11/code/activity.py
"""
import ast
import base64
import os
import pathlib
import re

import nbformat as nbf
import pandas as pd
from nbclient import NotebookClient

ROOT = pathlib.Path(__file__).resolve().parents[3]
DATA = ROOT / "assets/lesson/ipdv/week11"
STUDENT = ROOT / "lessons/11_Activity_IPDV_Chart_Audit.ipynb"
TEACHER = ROOT / "lessons/11_Activity_IPDV_Chart_Audit_Solutions.ipynb"

# ------------------------------------------------------------------ the facts, from the data
air = pd.read_csv(DATA / "no2_london.csv")
kerb = air[air["type"] == "Kerbside"]
km = kerb.groupby("year")["no2"].mean()
kc = kerb.groupby("year")["no2"].count()
F = dict(a=round(km[2011], 1), b=round(km[2014], 1), first=round(km[2010], 1), last=round(km[2025], 1))
F["rise"] = round((km[2014] - km[2011]) / km[2011] * 100)
F["fall"] = round((km[2010] - km[2025]) / km[2010] * 100)
F["nmin"], F["nmax"] = int(kc.min()), int(kc.max())
y10 = air[air["year"] == 2010].groupby("borough")["no2"].count()
F["none10"], F["one10"] = 33 - len(y10), int((y10 == 1).sum())
assert F["rise"] > 10 and F["fall"] > 60, F   # the story this challenge tells: a true rise, inside a big fall

parts = []   # (kind, text, who); kind is 'md', 'code' or 'planb'; who is 'both', 'student' or 'teacher'


def md(text, who="both"):
    parts.append(("md", text.strip(), who))


def code(text, who="both"):
    parts.append(("code", text.strip(), who))


def teacher(text):
    md("> **Teacher:** " + text.strip().replace("\n", "\n> "), "teacher")


def see(text):
    md("> 👀 **You should see:** " + text.strip().replace("\n", "\n> "), "teacher")


def planb(label):
    parts.append(("planb", label, "teacher"))


def write_here(prompt):
    md("✏️ *" + prompt + "*", "student")


def hint(text):
    md("<details><summary>💡 <b>Hint</b></summary>\n\n" + text.strip() + "\n</details>")


# ------------------------------------------------------------------ opening
md(f"""
# Week 11 lab · Audit this chart

**LDSCI6253 Advanced Information Presentation & Visualisation** · Northeastern University London

A campaign group posts this headline: **"London's kerbs are getting dirtier"**. Every number on its chart is true:
London's kerbside monitors averaged {F['a']} µg/m³ of NO₂ in 2011 and {F['b']} in 2014, a rise of {F['rise']}%.
Your job is to **audit** it: find what misleads, then fix it with the moves from the lecture.

| Part | You will… | Lecture stop | Time |
|---|---|---|---|
| **A** | find what misleads, with numbers | 1 · true numbers, false picture | 10 min |
| **B** | fix the window and the axis | 1 · framing | 8 min |
| **C** | show how sure the average is | 2 · doubt | 10 min |
| **D** | name the gaps on a map, and write the alt text | 3 · who is left out | 12 min |
| **E** | a glance test on your neighbour | 5 · watch someone read it | 5 min |
| **F** | peer-review one AE2 chart with the card | 5 · the peer review | 12 min |
| **G** | hand in | | 3 min |

**How to work, in pairs.** One types, the other checks; swap at each letter. The code from the lecture is in
`week11_build_its.py`: every part says which Build-it to look at.

- Where you see `___`, replace it with code, then run the cell (Shift + Enter). Run cells **in order**.
- A ✅ or ❌ line after a cell says whether you are on track.
- Stuck? Open the 💡 **Hint**, then the Build-it named.

**If you get an error**
- `NameError`: a cell above was not run (run the cells above, in order).
- A `TypeError` or an error that mentions **`BLANK`** or a `str`: a blank (`___`) is still empty. Fill that first.
- `SchemaValidationError`: a column name is misspelt, or missing its type (`'year:O'`).
- `FileNotFoundError`: put `no2_london.csv` and `london-boroughs.geojson` in the same folder as this notebook.
""")

md(f"""
# Teacher copy: solutions, timings and marking

The student activity with every blank filled in and run. Under each code cell, 👀 says what students should see; each
chart has a picture after it (plan B: if Python will not run, put the pictures on screen and run the audit as a
discussion). The student copy is `11_Activity_IPDV_Chart_Audit.ipynb`; both come from
`tools/ipdv-week11/code/activity.py`, so they always match.

| Part | Time | The point |
|---|---|---|
| Set up | 2 min | One cell; the files must sit beside the notebook |
| A | 10 min | Up {F['rise']}% from 2011 to 2014, but down {F['fall']}% from 2010 to 2025; {F['nmin']} to {F['nmax']} monitors a year |
| B | 8 min | All the years, the axis from zero, a title that says the whole run |
| C | 10 min | The 95% range and the count: an average of few is an estimate |
| D | 12 min | 2010's map: {F['none10']} boroughs with no monitor and {F['one10']} with one, named not blank; alt text |
| E | 5 min | Three seconds: does the neighbour read the title you meant? |
| F | 12 min | The AE2 peer review: questions, not fixes |
| G | 3 min | Hand-in |

**Support, not answers.** Part F is the only green-jobs work today. Students give each other feedback on credibility,
clarity and honesty, as questions. Don't redraw a student's AE2 chart or tell them what their data shows: that is
AE2 work, and AI is not allowed on it either.

**When a student is stuck**

| They see | It means | Say |
|---|---|---|
| `TypeError: only list-like objects…` or a `str` error | A blank is still empty | "Which `___` is left? Open the hint." |
| `AttributeError: module 'altair' has no attribute 'when'` | Altair older than 5.4 | "`pip install -U altair`, then restart the kernel." |
| `FileNotFoundError` | The CSV or the map isn't beside the notebook | "Download both from Canvas into the notebook's folder." |
| An empty chart | A filter keeps nothing | "Print `air['type'].unique()`: is `'Kerbside'` spelt the same?" |
""", "teacher")

# ------------------------------------------------------------------ 0
md("""
## 0 · Set up

Run this cell first. It loads the lecture's file, one row per monitor per year, and draws the chart you are auditing.
""")
code("""
import json
import altair as alt
import pandas as pd
from pathlib import Path

def load(name):
    \"\"\"Read name.csv from the folder this notebook is in.\"\"\"
    here = Path(name + ".csv")
    if not here.exists():
        raise FileNotFoundError("Put " + name + ".csv in the same folder as this notebook (it is on Canvas), then run this cell again.")
    return pd.read_csv(here)

def check(ok, good, hint):
    \"\"\"Print ✅ and what you found, or ❌ and what to look at.\"\"\"
    print('✅ ' + good if ok else '❌ Not yet: ' + hint)

___ = 'BLANK: replace ___ with your code'   # an empty blank names itself in the error

air = load('no2_london')                    # code, site, borough, type, year, no2
kerb = air[air['type'] == 'Kerbside']       # monitors within about a metre of the kerb
red, navy, grey = '#c8102e', '#0c3354', '#a6a6a6'

# The chart you are auditing. Every number on it is true.
posted = kerb[kerb['year'].between(2011, 2014)]
alt.Chart(posted).mark_line(point=True, color=red, strokeWidth=4).encode(
    x=alt.X('year:O', title=None),
    y=alt.Y('mean(no2):Q', title=None, scale=alt.Scale(zero=False)),
).properties(width=520, height=280, title="London's kerbs are getting dirtier")
""")
planb("posted")
see(f"a steep red line climbing from about {F['a']:.0f} to about {F['b']:.0f}, on an axis that starts near 80, with no units, no count and no source.")

# ------------------------------------------------------------------ A
md("""
## A · Find what misleads (10 min · lecture stop 1, *Five choices that bend a true story*)

An audit starts with numbers, not opinions.

**A1.** The chart's own claim. Work out the kerbside average in 2011 and 2014, and the rise between them.
""")
code("""
by_year = kerb.groupby('year')['no2'].mean()     # the kerbside average, each year
rise = round((by_year[2014] - by_year[⟦2011⟧]) / by_year[2011] * 100)
print('2011 to 2014:', round(by_year[2011], 1), 'to', round(by_year[2014], 1), f'(+{rise}%)')
""")
code(f"""
check(rise == {F['rise']}, 'Up {F["rise"]}%: the chart is right about its four years.', 'the rise is (2014 − 2011) / 2011 × 100.')
""")

md("""
**A2.** The whole run. Do the same from the first year in the file to the last.
""")
code("""
first, last = by_year.index.min(), by_year.index.max()
fall = round((by_year[first] - by_year[⟦last⟧]) / by_year[first] * 100)
print(f'{first} to {last}:', round(by_year[first], 1), 'to', round(by_year[last], 1), f'(−{fall}%)')
""")
code(f"""
check(fall == {F['fall']}, 'Down {F["fall"]}% over the whole run: the posted years are the one rise inside a big fall.',
      'the fall is (first − last) / first × 100, from 2010 to 2025.')
""")

md("""
**A3.** How many monitors stand behind each yearly average?
""")
code("""
monitors = kerb.groupby('year')['no2'].⟦count⟧()
print(monitors.to_dict())
""")
code(f"""
check(monitors.min() == {F['nmin']} and monitors.max() == {F['nmax']}, 'Between {F["nmin"]} and {F["nmax"]} monitors a year: every point is an average of few.',
      'count the rows in each year.')
""")
hint("`.groupby('year')['no2']` then `.count()` counts the monitors in each year; `.mean()` averages them.")

write_here("List every choice that makes the posted chart mislead. Use the lecture's five (years, place, unit, axes, headline) and stop 2's doubt: …")
teacher(f"""
**Expected, at least four:** the years (2011–2014 only; the whole run fell {F['fall']}%); the axis (it starts near
80, so a {F['rise']}% rise fills the height); no units on the axis; no count or range ({F['nmin']} to {F['nmax']}
monitors a year); no source; the headline claims a trend ("getting dirtier") that the full data contradicts. Ask a
pair who says "the numbers are wrong": which number? None is.
""")

# ------------------------------------------------------------------ B
md("""
## B · Fix the window and the axis (8 min · Build-it *One road, two framings*)

**B1.** Draw every year, on an axis that starts at zero, with units, and a title that says what the whole run shows.
""")
code("""
fixed = alt.Chart(⟦kerb⟧).mark_line(point=True, color=red, strokeWidth=3).encode(
    x=alt.X('year:O', title=None),
    y=alt.Y('mean(no2):Q', title='NO₂ (µg/m³)', scale=alt.Scale(zero=⟦True⟧)),
).properties(width=520, height=280,
    title=alt.Title(⟦'Kerbside NO₂ has fallen by two-thirds since 2010'⟧,
        subtitle='Average of London’s kerbside monitors. Source: London Air Quality Network'))
fixed
""")
planb("B1")
see("the full line from about 90 down to about 31, a bump in 2011–2014, the axis from 0, units and a source line.")
code("""
check(len(fixed.data) == len(kerb), 'Every year is in.', 'chart all of `kerb`, not `posted`.')
""")
hint("The posted chart used `posted` (four years). Use `kerb`. `zero=True` starts the axis at 0.")
write_here("When would the posted 2011–2014 chart be honest? …")
teacher("""
**Expected:** "If the question is what happened between 2011 and 2014, and the title says so ('Kerbside NO₂ rose
between 2011 and 2014, before falling'), with the whole run shown faintly behind." Framing is honest when it is
declared.
""")

# ------------------------------------------------------------------ C
md("""
## C · Show how sure the average is (10 min · Build-it *Show how sure you are*)

**C1.** Add the 95% range round each year's average, and the count along the top, red when fewer than 7.
""")
code("""
few = alt.datum.n < 7
base = alt.Chart(kerb).transform_joinaggregate(
    n=⟦'count()'⟧, groupby=['year'],
).encode(x=alt.X('year:O', title=None))
spread = base.mark_⟦errorbar⟧(extent='ci', color=navy).encode(
    y=alt.Y('no2:Q', title='NO₂ (µg/m³)'))
mean = base.mark_line(color=red, point=alt.OverlayMarkDef(color=red)).encode(y='mean(no2):Q')
count = base.mark_text(dy=-6).encode(
    y=alt.value(0), text='n:Q',
    color=alt.when(few).then(alt.value(red)).otherwise(alt.value(grey)))

(spread + mean + count).properties(width=520, height=280,
    title=alt.Title('Kerbside NO₂: an estimate from few monitors',
        subtitle='Line: average. Bar: its 95% range. Top: monitors that year, red if under 7'))
""")
planb("C1")
see("navy bars round every point, long in the early years; the counts along the top, three of them red (2022 to 2024).")
hint("`mark_errorbar(extent='ci')` draws the 95% range. `transform_joinaggregate(n='count()', …)` adds each year's count to every row.")
write_here("Is the 2011 to 2014 rise bigger than the bars? What does that tell a reader about the posted headline? …")
teacher(f"""
**Expected:** "No: the 2011 and 2014 bars overlap a lot, so the rise could be which monitors reported, not the air."
That is the deeper audit: the posted rise is inside the doubt. (The bars are bootstrapped, so their ends shift a
little each run.)
""")

# ------------------------------------------------------------------ D
md(f"""
## D · Name the gaps, and write the alt text (12 min · Build-it *Say where there is no data*)

The lecture's map was 2025. Draw **2010**, the year the posted chart's story starts from.

**D1.** Change the year, keep both gaps grey (light for none, dark for one), and write alt text that says what the map
**means**, not just what it is.
""")
code("""
geo = json.load(open('london-boroughs.geojson'))['features']
then = air[air['year'] == ⟦2010⟧]
per = then.groupby('borough')['no2'].agg(no2='mean', monitors='count').reset_index()
per['shown'] = per['no2'].where(per['monitors'] >= ⟦2⟧)

says = ⟦'Map of London boroughs, NO₂ in 2010. Central boroughs are worst. Grey boroughs had no monitor.'⟧
shape = alt.Chart(alt.Data(values=geo)).mark_geoshape(stroke='white').transform_lookup(
    lookup='properties.name', from_=alt.LookupData(per, 'borough', ['shown', 'monitors']),
).project('mercator')
gaps = shape.encode(color=alt.when('datum.monitors == 1').then(alt.value('#a39e94'))
                              .otherwise(alt.value('#e3ded6')))
avg = shape.encode(color=alt.Color('shown:Q', title='NO₂ (µg/m³)', scale=alt.Scale(scheme={'name': 'blues', 'extent': [0.4, 1]})),
                   tooltip=['properties.name:N', 'monitors:Q', 'shown:Q']).transform_filter('datum.shown > 0')
(gaps + avg).properties(width=480, height=360, description=says,
    title=alt.Title('NO₂ by borough, 2010', subtitle='Grey is no data, not clean air. Dark grey: one monitor'))
""")
planb("D1")
code(f"""
check((per['monitors'] == 1).sum() == {F['one10']} and len(per) == {33 - F['none10']} and 'NO₂' in says and len(says) > 40,
      '{F["none10"]} boroughs with no monitor and {F["one10"]} with one, and alt text that says something.',
      'filter to 2010, keep averages from 2 or more monitors, and write a full sentence of alt text.')
""")
see(f"a map with {F['none10']} light grey boroughs and {F['one10']} dark grey one; the rest in blues, darkest in the centre.")
write_here("Read your alt text aloud to your partner with their eyes shut. Could they say what the map shows? …")

# ------------------------------------------------------------------ E
md("""
## E · A glance test (5 min · lecture stop 5)

**E1.** Show your neighbour your chart from **B1** for **three seconds**, then hide it. Ask: *"What did it say?"*
Then ten seconds: *"What supports that?"*
""")
write_here("They said: … Was it what your title meant? One thing you would change: …")
teacher("""
**Listen for:** a neighbour who repeats the title has read it; one who says "a line going down" missed it, and the
title needs to be shorter or bigger. One change, then test again: that is the evaluation loop.
""")

# ------------------------------------------------------------------ F
md("""
## F · Peer review for AE2 (12 min · lecture stop 5, *The peer-review card*)

**F1 · Your own chart first.** Before you swap, ask the lecture's take-away questions of one of your own AE2
charts. Write your own answers: tutors won't fill these in, and there is no model answer.

| The question | Your answer, from your own source |
|---|---|
| Which years does it start and end on, and who chose them? | |
| What stands behind each number, and where is your smallest group? | |
| Who or where does your data leave out? Who drew its categories? | |
| Who is the chart for, and what will they decide with it? | |
""")
write_here("The one question I can't answer yet: …")
md("""
**F2 · Swap.** Swap **one** of your AE2 charts with a classmate. Review theirs with the card. **Write questions and
what you saw, not fixes**: the redesign is theirs. AE2 asks you to reflect on the feedback you gave and got (section 4).

| AE2’s word | Ask of your classmate’s chart | What you saw |
|---|---|---|
| **Credibility** | Is the source on the chart? Would a sceptic believe it? | |
| **Clarity** | What does it say in three seconds? Is that what they meant? | |
| **Honesty** | Would other years, places or axes tell another story? Is the doubt shown? | |
""")
write_here("Your three questions for your classmate, one per row: …")
write_here("What I got back, which of the three words it hit, and what I'll change (or why not): …")
md("""*For your report:* the feedback you wrote above is not marked and doesn't count towards the 600 words. Your
reflection on it goes in **section 4** and is marked: what they saw, which word it hit, what you changed (or why not).
No feedback back? Say so, and reflect on your own review instead.""")
teacher("""
Walk round and listen; don't review the AE2 charts yourself, and don't suggest a redesign. If a pair is writing
fixes ("change the colour to blue"), turn them back to questions ("could a reader tell the two lines apart without
colour?"). From the AE2 brief (section 4, Peer Review): the feedback students write is not marked and doesn't count
towards the 600 words; their reflection on what they gave and got, and how it changed their charts, sits inside the
600 and is marked. A student who gets no feedback says so and reflects on their own review instead.
""")

# ------------------------------------------------------------------ G
md("""
## G · Hand in (3 min)

Save the notebook. On Canvas, by [date __] (not the AE2 deadline day), hand in:

1. your fixed chart (**B1**) and your doubt chart (**C1**);
2. your map with alt text (**D1**);
3. one sentence: **what the posted chart got wrong, and how your charts fix it**.
""")
write_here("The posted chart … My charts fix it by …")
teacher(f"""
**Marking (6 marks):** one each for
1. the audit in A names at least four misleading choices;
2. B1 shows every year from a zero axis, with units and a source;
3. C1 shows the range and the count;
4. D1 names the gaps (two greys, never a colour that reads as clean or as danger) instead of leaving them blank;
5. D1's alt text says what the map means;
6. the sentence names a choice and its fix.

**Sample sentence (excellent):** "The posted chart picked the one rise ({F['rise']}%, 2011 to 2014) inside a
{F['fall']}% fall and zoomed its axis; mine shows every year from zero, the range round each average, and says the
rise is within the doubt."
""")

md("""
**Stretch (if you finish).** The lecture's dual-axis chart made a suburb look as dirty as Marylebone Road. Fix it a
second way: **index both to 100** in 2010, so each line shows its own change on one honest axis.
""")
code("""
pair = air[air['code'].isin(['MY1', 'BX1'])].copy()
pair['index'] = pair['no2'] / pair.groupby('code')['no2'].transform('⟦first⟧') * 100
alt.Chart(pair).mark_line(strokeWidth=3).encode(
    x=alt.X('year:O', title=None),
    y=alt.Y('index:Q', title='2010 = 100'),
    color=alt.Color('site:N', scale=alt.Scale(range=[red, navy]), title=None),
).properties(width=520, height=280, title='Both fell; the road fell further')
""")
planb("stretch")
see("two lines starting at 100: Marylebone Road falls to about 32, Slade Green to about 52.")


# ------------------------------------------------------------------ build
def build(who):
    nb = nbf.v4.new_notebook()
    for kind, text, owner in parts:
        if owner not in ("both", who):
            continue
        if kind == "planb":
            nb.cells.append(nbf.v4.new_markdown_cell(f"> 🖼️ **Plan B: the chart, as a picture**\n>\n> ![{text}](attachment:{text}.png)"))
            nb.cells[-1]["metadata"]["planb"] = text
            continue
        text = re.sub(r"⟦(.*?)⟧", (lambda m: "___") if who == "student" else (lambda m: m.group(1)), text, flags=re.S)
        nb.cells.append(nbf.v4.new_markdown_cell(text) if kind == "md" else nbf.v4.new_code_cell(text))
    nb.metadata = {"kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"},
                   "language_info": {"name": "python"}}
    return nb


def pictures(nb):
    """Run the teacher's code cells here and keep a PNG of each chart a plan-B cell follows."""
    import altair as alt
    import vl_convert as vlc
    here = os.getcwd()
    os.chdir(DATA)
    scope, last_chart, shots = {}, None, {}
    try:
        for cell in nb.cells:
            if cell.cell_type == "code":
                tree = ast.parse(cell.source)
                tail = tree.body[-1]
                lead = tree.body[:-1] if isinstance(tail, ast.Expr) else tree.body
                exec(compile(ast.Module(lead, []), "cell", "exec"), scope)
                value = eval(compile(ast.Expression(tail.value), "cell", "eval"), scope) if isinstance(tail, ast.Expr) else None
                if isinstance(value, alt.TopLevelMixin):
                    last_chart = value
            elif cell.metadata.get("planb"):
                shots[cell.metadata["planb"]] = vlc.vegalite_to_png(last_chart.to_json(), scale=1.5)
    finally:
        os.chdir(here)
    for cell in nb.cells:
        label = cell.metadata.pop("planb", None)
        if label:
            cell["attachments"] = {f"{label}.png": {"image/png": base64.b64encode(shots[label]).decode()}}
    return shots


if __name__ == "__main__":
    student, solutions = build("student"), build("teacher")
    shots = pictures(solutions)
    NotebookClient(solutions, timeout=180, kernel_name="python3",
                   resources={"metadata": {"path": str(DATA)}}).execute()
    for cell in solutions.cells:   # a cell that ran into an error fails the build
        for out in cell.get("outputs", []):
            assert out.get("output_type") != "error", (cell.source[:80], out.get("evalue"))
            assert "❌" not in "".join(out.get("text", "")), (cell.source[:80], out.get("text"))
    nbf.write(student, STUDENT)
    nbf.write(solutions, TEACHER)
    import sys
    if len(sys.argv) > 1:   # a folder to drop the plan-B pictures in, for looking at them
        for label, png in shots.items():
            pathlib.Path(sys.argv[1], f"planb-{label}.png").write_bytes(png)
    print("wrote", STUDENT.relative_to(ROOT), "and", TEACHER.relative_to(ROOT), f"(run, no errors, {sum(t.count('⟦') for k, t, w in parts)} blanks)")
