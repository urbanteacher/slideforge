"""Week 11's tutorial notebook (LDSCI6253, ethics and evaluation): the lecture's Build-its, to run and change.

One Build-it per section, in the lecture's order: what the move does, the code (the code on the slide, read from
steps.json, so the notebook and the lecture never disagree), and a *Try it* with a folded model answer. Two moves
the lecture names but doesn't build come after: indexing to 100 (the other fix for a dual axis) and the lie factor
as a function. Every example is on London's air; the lab challenge (activity.py) audits a chart of it.

    uv run --with nbformat python tools/ipdv-week11/code/notebook.py

writes lessons/11_Notebook_IPDV_Ethics_Evaluation.ipynb, without outputs. --run also runs it end to end (needs
nbclient, ipykernel, altair, pandas) and writes the run copy beside it, for the teacher.
"""
import json
import pathlib
import sys

import nbformat as nbf

ROOT = pathlib.Path(__file__).resolve().parents[3]
DATA = ROOT / "assets/lesson/ipdv/week11"
STEPS = {s["id"]: s["code"] for s in json.loads((ROOT / "tools/ipdv-week11/code/steps.json").read_text())["steps"]}
F = json.loads((ROOT / "tools/ipdv-week11/data/facts.json").read_text())
OUT = ROOT / "lessons/11_Notebook_IPDV_Ethics_Evaluation.ipynb"
RUN = ROOT / "lessons/11_Notebook_IPDV_Ethics_Evaluation_RUN.ipynb"

cells = []
md = lambda s: cells.append(nbf.v4.new_markdown_cell(s.strip()))
code = lambda s: cells.append(nbf.v4.new_code_cell(s.strip()))


def answer(s):
    return "<details><summary><b>Stuck? Open a model answer</b></summary>\n\n```python\n" + s.strip() + "\n```\n</details>"


SETUP_LINES = STEPS["setup"].split("\n\n", 2)
SETUP = (SETUP_LINES[0] + "\n\n" + SETUP_LINES[1]).replace("pd.read_csv('no2_london.csv')", "load('no2_london')")
SHOW = STEPS["setup"].split("\n\n", 2)[2]

md(f"""
# Week 11 · Is it fair, and does it work? Build it, one move at a time

**LDSCI6253 Advanced Information Presentation & Visualisation** · Northeastern University London

The lecture's code, the Build-it slides, to run and change. Every example is on **London's air**, the Week 9 file:
the same moves work on any table with a year, a place and a value, including your AE2 data. **What you find in your
AE2 data, and what you say about it, is yours.**

| § | Build-it | The question | The Altair |
|---|---|---|---|
| 1 | Set up | how many monitors stand behind each year? | `count()` |
| 2 | One road, two framings | can true numbers mislead? | a chart as a function, `between` |
| 3 | Two axes, or one | does the axis make two lines look alike? | `resolve_scale(y='independent')` |
| 4 | Show how sure you are | what does the chart owe the reader about doubt? | `transform_joinaggregate`, `mark_errorbar`, `alt.when` |
| 5 | Say where there is no data | who is left out? | two map layers, `where`, `description` (alt text) |
| 6 | Index to 100 | the other fix for a dual axis | `groupby(...).transform('first')` |
| 7 | The lie factor, as a function | Week 2's test, in code | a plain Python function |
| 8 | Test with a reader | does it work? | no code: a glance test and a think-aloud |

Run the cells **in order**. Each section ends with a **Try it**: change the code and run it again.
""")

md("""
## 0 · Set up

Put `no2_london.csv` and `london-boroughs.geojson` in the same folder as this notebook (both are on Canvas).
""")
code("""
import pandas as pd
from pathlib import Path

def load(name):
    \"\"\"Read name.csv from the folder this notebook is in.\"\"\"
    here = Path(name + ".csv")
    if not here.exists():
        raise FileNotFoundError("Put " + name + ".csv in the same folder as this notebook (it is on Canvas), then run this cell again.")
    return pd.read_csv(here)
""")

md(f"""
## 1 · Set up: the file, Marylebone Road, three colours

One row per monitor per year. `my1` is Marylebone Road, the road Week 9 followed. The bar chart is the first
warning of the day: London had {F['monitorsPerYear']['2010']} monitors in this file in 2010 and
{F['monitorsPerYear']['2025']} in 2025, so a "London average" rests on different monitors each year.
""")
code(SETUP + "\n" + SHOW)
md("**Try it:** count monitors of one kind only. Which kind has the fewest each year?\n\n" + answer("""
alt.Chart(air).mark_bar().encode(
    x=alt.X('year:O', title=None),
    y=alt.Y('count():Q', title='Monitors that year'),
    color='type:N',
).properties(width=520, height=260)
# """ + f"Industrial has the fewest ({F['kinds']['Industrial']['perYear'][0]} to {F['kinds']['Industrial']['perYear'][1]} a year), then suburban; kerbside has {F['kinds']['Kerbside']['perYear'][0]} to {F['kinds']['Kerbside']['perYear'][1]}." + """
# An average of a few monitors is only a rough estimate (section 4).
"""))

md(f"""
## 2 · One road, two framings

The same function, called twice: only the years and the title change. Both charts are true. From 2010 to 2025
Marylebone Road fell from {F['my1']['2010']} to {F['my1']['2025']}; from 2020 to 2023 it barely moved
({F['my1']['2020']} to {F['my1']['2023']}). **Which one you publish is the ethical choice**, and it lives in a filter
and a sentence.
""")
code(STEPS["framing"])
md("**Try it:** call `framed` for 2016 to 2019, and write a title that is true *and* says what the whole run did.\n\n" + answer("""
framed(2016, 2019, '2016 to 2019: part of a longer fall')
"""))

md("""
## 3 · Two axes, or one

`resolve_scale(y='independent')` gives each line its own y-axis, stretched to fill the height, so any two lines can be
made to look alike, or to cross. On one axis, Marylebone Road is about three times worse than Slade Green in Bexley.
""")
code(STEPS["dual"])
md("**Try it:** swap Slade Green (`'BX1'`) for another suburban monitor. Does the two-axis chart still make them look alike?\n\n" + answer("""
print(air[air['type'] == 'Suburban']['code'].unique())   # pick one, e.g. 'BX2'
"""))

md(f"""
## 4 · Show how sure you are

Kerbside monitors stand right by the traffic, and there are only {min(F['kerbCount'].values())} to {max(F['kerbCount'].values())} a
year. Three marks: the average, its 95% range, and the count, red when fewer than 7 monitors stand behind it.
`extent='ci'` resamples the monitors (a bootstrap), so the bars shift a little each time you run it.
""")
code(STEPS["doubt"])
md("**Try it:** draw the same chart for roadside monitors (`'Roadside'`), which are many more. What happens to the bars?\n\n" + answer("""
kerb = air[air['type'] == 'Roadside']   # then run the cell above again
# The bars are shorter: more monitors, a surer average.
"""))

md("""**Try it, for a source that gives a range:** many published tables give an estimate with a low and a high,
not one row per monitor. Then draw the range you were given. Make one from the air file to practise: the lowest and
highest kerbside reading each year, and the average.\n\n""" + answer("""
yearly = kerb.groupby('year')['no2'].agg(low='min', high='max', avg='mean').reset_index()
bars = alt.Chart(yearly).mark_errorbar(color=grey).encode(
    x=alt.X('year:O', title=None),
    y=alt.Y('low:Q', title='NO₂ (µg/m³)'), y2='high:Q')   # the range, as given
line = alt.Chart(yearly).mark_line(color=navy).encode(x='year:O', y='avg:Q')
(bars + line).properties(width=540, height=270,
    title=alt.Title('Kerbside NO₂', subtitle='Bar: lowest to highest monitor. Line: average'))
# Say in the subtitle what your source's range means: a 95% range is not the lowest to highest.
"""))

md(f"""
## 5 · Say where there is no data, and write the alt text

Two layers: every borough first, light grey (no monitor) or dark grey (one monitor, so no borough average), then the averages on
top. In this file, {len(F['noMonitor2025'])} of London's {F['boroughs']} areas (32 boroughs and the City) have no monitor in 2025: the gap is in the
file, and the map says so instead of leaving it blank. `description=` is the alt text a screen reader reads aloud.
""")
code(STEPS["coverage"])
md("**Try it:** rewrite `says` so it tells a listener what the map **means**, not only what it is, and run the cell again.\n\n" + answer("""
says = ('Map of London boroughs, NO₂ in 2025. The centre is worst: Lambeth, then Westminster.'
        ' Twelve areas had no monitor in this file, shown grey.')
"""))

md("""
## 6 · Index to 100: the other fix for a dual axis

Divide each line by its own first value and multiply by 100. Both start at 100, on one honest axis, and each shows its
own change.
""")
code("""
pair = air[air['code'].isin(['MY1', 'BX1'])].copy()
pair['index'] = pair['no2'] / pair.groupby('code')['no2'].transform('first') * 100
alt.Chart(pair).mark_line(strokeWidth=3).encode(
    x=alt.X('year:O', title=None),
    y=alt.Y('index:Q', title='2010 = 100'),
    color=alt.Color('site:N', scale=alt.Scale(range=[red, navy]), title=None),
).properties(width=520, height=280, title='Both fell; the road fell further')
""")
md("**Try it:** say in the subtitle what an index hides (the road started three times dirtier).\n\n" + answer("""
# add to .properties(...):
title=alt.Title('Both fell; the road fell further',
    subtitle='2010 = 100. The road started about three times dirtier than the suburb')
"""))

md("""
## 7 · The lie factor, as a function

Week 2's test, in code: how much the picture changes, divided by how much the data changes. 1 is honest; well above
1, the picture exaggerates.
""")
code("""
def lie_factor(data_from, data_to, drawn_from, drawn_to):
    \"\"\"Tufte's lie factor: the change in the picture over the change in the data.\"\"\"
    data_change = (data_to - data_from) / data_from
    drawn_change = (drawn_to - drawn_from) / drawn_from
    return round(drawn_change / data_change, 1)

# A bar axis that starts at 80: values 83 and 97 are drawn 3 and 17 units tall.
lie_factor(83, 97, 83 - 80, 97 - 80)
""")
md("**Try it:** what is the lie factor if the axis starts at 0?\n\n" + answer("""
lie_factor(83, 97, 83, 97)   # 1.0: honest
"""))

md("""
## 8 · Test with a reader

No code: the evaluation half of the lecture.

1. **The glance test.** Show a reader your chart for three seconds, then hide it. *"What did it say?"* Then ten
   seconds: *"What supports that?"*
2. **A think-aloud.** Give one task ("Is Marylebone Road under the limit now?"), ask them to say what they see and
   think, don't help, and note where they stop or misread.
3. **Change one thing**, then test the next reader.

For AE2, the peer review uses three words: **credibility, clarity, honesty**. Give questions and what you saw, not
fixes.
""")

nb = nbf.v4.new_notebook(cells=cells)
nb.metadata = {"kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"},
               "language_info": {"name": "python"}}
nbf.write(nb, OUT)
print("wrote", OUT.relative_to(ROOT))
if "--run" in sys.argv:
    from nbclient import NotebookClient
    run = nbf.reads(nbf.writes(nb), as_version=4)
    NotebookClient(run, timeout=180, kernel_name="python3", resources={"metadata": {"path": str(DATA)}}).execute()
    for cell in run.cells:
        for out in cell.get("outputs", []):
            assert out.get("output_type") != "error", (cell.source[:80], out.get("evalue"))
    nbf.write(run, RUN)
    print("ran it end to end, no errors:", RUN.relative_to(ROOT))
