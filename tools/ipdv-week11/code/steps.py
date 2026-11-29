"""Week 11's Build-it code (LDSCI6253, ethics and evaluation), run for real.

Each STEP is the Altair a Build-it slide prints. This script runs them in order, renders each
picture, and writes

    assets/lesson/ipdv/week11/code-<id>.png       the picture the step makes (out-<id>-<k>.png: what each typed part prints, for the slide)
    assets/lesson/ipdv/week11/no2_london.csv      the data file the code reads
    assets/lesson/ipdv/week11/london-boroughs.geojson
    assets/lesson/ipdv/week11/week11_build_its.py every Build-it in one file
    tools/ipdv-week11/code/steps.json             the code, for the slides
    tools/ipdv-week11/data/facts.json             every number the slides say

so the code on a slide is always the code that drew the picture beside it, and no number is
typed by hand. The data is Week 9's London Air Quality Network file (every worked example is on
air, never on the AE2 green-jobs data: docs/ipdv-week11-plan.md, section 3.0).

    uv run --with altair --with pandas --with vl-convert-python --with pillow \
        python tools/ipdv-week11/code/steps.py
"""
import json
import os
import pathlib
import shutil

import altair as alt
import pandas as pd
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[3]
OUT = ROOT / "assets/lesson/ipdv/week11"
OUT.mkdir(parents=True, exist_ok=True)

# The Week 9 file, with each monitor's borough written the way the borough map writes it.
FIX = {
    "- National Physical Laboratory": "Richmond upon Thames",   # TD0, Teddington
    "Hounslow and Ealing": "Hounslow",                          # HS8, Gunnersbury Avenue (an HS code)
    "Heathrow Airport": "Hillingdon",                           # LH2
    "Regent Street (The Crown Estate)": "Westminster",
    "Regent Street facade (The Crown Estate)": "Westminster",
    "Waterloo Place (The Crown Estate)": "Westminster",
    "Lewisham -Laurence House Catford": "Lewisham",
    "Tower Hamlets King Edward Memorial Park": "Tower Hamlets",
    "Kingston Upon Thames": "Kingston upon Thames",
    "Richmond Upon Thames": "Richmond upon Thames",
}
air = pd.read_csv(ROOT / "assets/lesson/ipdv/week9/no2_london.csv")
air["borough"] = air["borough"].str.strip().replace(FIX)
air.to_csv(OUT / "no2_london.csv", index=False)
shutil.copy(ROOT / "assets/lesson/ipdv/week5/london-boroughs.geojson", OUT / "london-boroughs.geojson")
GEO = json.loads((OUT / "london-boroughs.geojson").read_text())
BOROUGHS = sorted(f["properties"]["name"] for f in GEO["features"])
assert len(BOROUGHS) == 33 and set(air["borough"]) <= set(BOROUGHS), set(air["borough"]) - set(BOROUGHS)

# Every line a slide prints is kept to about 60 characters, so the code can be printed large.
SETUP = """import altair as alt
import pandas as pd

air = pd.read_csv('no2_london.csv')   # one row per monitor per year
my1 = air[air['code'] == 'MY1']       # Marylebone Road
red, navy, grey = '#c8102e', '#0c3354', '#5a6572'
"""

SETUP_SHOW = SETUP + """
alt.Chart(air).mark_bar(color=navy).encode(
    x=alt.X('year:O', title=None),
    y=alt.Y('count():Q', title='Monitors that year'),
).properties(width=520, height=260)
"""

FRAMING = """def framed(start, end, title):
    # one road, one line: only the years and title change
    years = my1[my1['year'].between(start, end)]
    return alt.Chart(years).mark_line(
        color=red, strokeWidth=3,
        point=alt.OverlayMarkDef(color=red),
    ).encode(
        x=alt.X('year:O', title=None),
        y=alt.Y('no2:Q', title='NO₂ (µg/m³)',
                scale=alt.Scale(domain=[0, 100])),
    ).properties(width=250, height=250, title=alt.Title(
        title, subtitle='Source: London Air Quality Network'))

(framed(2010, 2025, 'Down by two-thirds')
 | framed(2020, 2023, 'No better in four years'))
"""

DUAL = """pair = air[air['code'].isin(['MY1', 'BX1'])]
base = alt.Chart(pair).mark_line(strokeWidth=3).encode(
    x=alt.X('year:O', title=None),
    color=alt.Color('site:N', title=None,
                    scale=alt.Scale(range=[red, navy])),
    strokeDash=alt.StrokeDash('site:N', title=None))
road = base.encode(y=alt.Y('no2:Q', title='NO₂ (µg/m³)'),
    ).transform_filter(alt.datum.code == 'MY1')
suburb = base.encode(y=alt.Y('no2:Q', title='NO₂ (µg/m³)'),
    ).transform_filter(alt.datum.code == 'BX1')

two = alt.layer(road, suburb).resolve_scale(y='independent')
one = alt.layer(road, suburb)          # one shared axis

(two.properties(width=250, height=250, title='Two axes')
 | one.properties(width=250, height=250, title='One axis'))
"""

DOUBT = """kerb = air[air['type'] == 'Kerbside']   # 5 to 12 a year
few = alt.datum.n < 7                   # a year resting on few

base = alt.Chart(kerb).transform_joinaggregate(
    n='count()', groupby=['year'],      # monitors each year
).encode(x=alt.X('year:O', title=None))
spread = base.mark_errorbar(extent='ci', color=grey).encode(
    y=alt.Y('no2:Q', title='NO₂ (µg/m³)'))
mean = base.mark_line(color=navy,
    point=alt.OverlayMarkDef(color=navy)).encode(
    y='mean(no2):Q')
count = base.mark_text(dy=-6).encode(
    y=alt.value(0), text='n:Q',          # n, along the top
    color=alt.when(few).then(alt.value(red))
                       .otherwise(alt.value(grey)))

(spread + mean + count).properties(
    width=540, height=270,
    title=alt.Title('Kerbside NO₂: an estimate, not a fact',
        subtitle=['Line: average. Bar: its 95% range.',
                  'Top: monitors that year, red if under 7',
                  'Source: London Air Quality Network']))
"""

COVERAGE = """import json
geo = json.load(open('london-boroughs.geojson'))['features']
now = air[air['year'] == 2025]
per = now.groupby('borough')['no2'].agg(
    no2='mean', monitors='count').reset_index()
per['shown'] = per['no2'].where(per['monitors'] >= 2)

says = ('Map of London boroughs, NO₂ in 2025. Grey is no'
        ' data: light, no monitor; dark, one, so no average.')
shape = alt.Chart(alt.Data(values=geo)).mark_geoshape(
    stroke='white').transform_lookup(
    lookup='properties.name',
    from_=alt.LookupData(per, 'borough', ['shown', 'monitors']),
).project('mercator')
gaps = shape.transform_calculate(    # every borough, first
    cover="datum.monitors == 1 ? 'One monitor' : 'No monitor'",
).encode(color=alt.Color('cover:N', title=None,
    scale=alt.Scale(range=['#e3ded6', '#a39e94'])))  # two greys
avg = shape.encode(
    color=alt.Color('shown:Q', title='NO₂ (µg/m³)',
        scale=alt.Scale(scheme={'name': 'blues', 'extent': [0.4, 1]})),
).transform_filter('datum.shown > 0')  # two or more

(gaps + avg).resolve_scale(color='independent').properties(
    width=480, height=360, description=says,  # alt text
    title=alt.Title('NO₂ by borough, 2025', subtitle=[
        'Grey is no data, not clean air. Dark grey: one monitor',
        'Source: London Air Quality Network']))
"""

STEPS = [
    {"id": "setup", "code": SETUP_SHOW, "run": SETUP_SHOW, "new": ["read_csv", "my1 =", "red, navy, grey", "count()"]},
    {"id": "framing", "code": FRAMING, "run": SETUP + FRAMING, "new": ["def framed", "between(start, end)", "alt.Title(", "subtitle='Source:", "framed(2010, 2025", "framed(2020, 2023"]},
    {"id": "dual", "code": DUAL, "run": SETUP + DUAL, "new": ["resolve_scale(y='independent')", "one = alt.layer", "two = alt.layer", "strokeDash="]},
    {"id": "doubt", "code": DOUBT, "run": SETUP + DOUBT, "new": ["joinaggregate", "n='count()'", "mark_errorbar(extent='ci'", "few =", "color=alt.when(few)", "text='n:Q'", "subtitle="]},
    {"id": "coverage", "code": COVERAGE, "run": SETUP + COVERAGE, "new": ["agg(", "monitors='count'", "where(per['monitors'] >= 2)", "says =", "description=says", "gaps =", "datum.monitors == 1", "cover:N", "avg =", "(gaps + avg)", "transform_lookup"]},
]

os.chdir(OUT)  # the code reads its files from beside the pictures, as a student's notebook would
for step in STEPS:
    scope = {}
    body = step["run"].rstrip().split("\n")
    # The last statement is the chart, as a notebook cell shows it: it starts at the last line that is not indented,
    # not a closing bracket and not a continued expression.
    last = max(i for i, l in enumerate(body) if l and not l[0].isspace() and not l.startswith(")") and not l.startswith(" "))
    while body[last - 1].startswith("(") and not body[last - 1].rstrip().endswith(")"):
        last -= 1
    exec("\n".join(body[:last]), scope)
    chart = eval("\n".join(body[last:]), scope)
    chart = (chart.configure_axis(labelFontSize=19, titleFontSize=18)
             .configure_axisX(labelAngle=0, **({"labelOverlap": "greedy"} if step["id"] == "framing" else {"labelExpr": "datum.value % 5 === 0 ? datum.label : ''"}))
             .configure_title(fontSize=22, subtitleFontSize=16)
             .configure_legend(labelFontSize=17, titleFontSize=17)
             .configure_text(fontSize=15))
    chart.save(str(OUT / f"code-{step['id']}.png"), scale_factor=2)
    print("rendered", step["id"])
    step["scope"] = sorted(k for k in scope if not k.startswith("__"))

# ------------------------------------------------------------------ the Build-its typed live: what each part prints
# A Build-it slide (the codechart figure) types its code part by part, and after each part shows what the cell
# prints so far, as a notebook would. DEMO gives each part as the lines on screen, in order: indexes into the
# step's code, then into its `extra` lines (a variant that only that part shows, such as `air.head(3)`, or a
# comment that stands for lines scrolled away, with the lines it stands for). Each part's output is what those
# lines really print when run: a chart, a table, or nothing.
DEMO = {
    "setup": {"extra": ["air.head(3)"],
              "show": [[0, 1], [0, 1, 2, 3, 4, 5, 6, 11], list(range(11))]},
    "framing": {"extra": ["framed(2010, 2025, 'Down by two-thirds')"],
                "show": [list(range(12)), list(range(13)) + [15], list(range(15))]},
    "dual": {"extra": ["road", "suburb", "two"],
             "show": [list(range(8)) + [16], list(range(10)) + [17], list(range(12)) + [18], list(range(16))]},
    "doubt": {"extra": ["kerb['year'].value_counts().sort_index().tail(4)",
                        "spread.properties(width=540, height=270)",
                        "(spread + mean).properties(width=540, height=270)",
                        "(spread + mean + count).properties(width=540, height=270)"],
              "show": [[0, 1, 22], list(range(8)) + [23], list(range(11)) + [24], list(range(16)) + [25], list(range(22))]},
    "coverage": {"extra": ["per.head(4)", ("# geo and per: the cell above", [0, 1, 2, 3, 4, 5]), "shape", "gaps", "gaps + avg"],
                 "show": [list(range(6)) + [28], [29] + list(range(9, 14)) + [30], [29] + list(range(9, 18)) + [31],
                          [29] + list(range(9, 23)) + [32], [29, 7, 8] + list(range(9, 28))]},
}


def cell_output(source, scope):
    """Run a cell as a notebook does: every statement, and the value of the last one if it is an expression."""
    import ast
    tree = ast.parse(source)
    last = tree.body.pop() if tree.body and isinstance(tree.body[-1], ast.Expr) else None
    exec(compile(tree, "<cell>", "exec"), scope)
    return eval(compile(ast.Expression(last.value), "<cell>", "eval"), scope) if last else None


def as_table(v):
    """A DataFrame or Series as the slide prints it: column names and rows of words."""
    df = v.reset_index() if isinstance(v, pd.Series) else v
    cell = lambda x: "NaN" if pd.isna(x) else f"{x:.1f}" if isinstance(x, float) else str(x)
    return {"columns": [str(c) for c in df.columns], "rows": [[cell(x) for x in r] for r in df.itertuples(index=False)]}


for step in STEPS:
    spec, lines = DEMO[step["id"]], step["code"].rstrip().split("\n")
    extra = [e if isinstance(e, tuple) else (e, None) for e in spec["extra"]]
    shown_lines = lines + [e[0] for e in extra]
    outputs, parts = [], []
    for k, show in enumerate(spec["show"]):
        run = []
        for i in show:
            stands = extra[i - len(lines)][1] if i >= len(lines) else None
            run += [lines[j] for j in stands] if stands else [shown_lines[i]]
        scope = {}
        if step["id"] != "setup":
            exec(SETUP, scope)
        value = cell_output("\n".join(run), scope)
        if value is None:
            out = None
        elif isinstance(value, (pd.DataFrame, pd.Series)):
            out = {"table": as_table(value)}
        else:
            name = f"out-{step['id']}-{k}.png"
            value = (value.configure_axis(labelFontSize=17, titleFontSize=16)
                     .configure_axisX(labelAngle=0, **({"labelOverlap": "greedy"} if step["id"] == "framing" else {"labelExpr": "datum.value % 5 === 0 ? datum.label : ''"}))
                     .configure_title(fontSize=20, subtitleFontSize=15)
                     .configure_legend(labelFontSize=15, titleFontSize=15)
                     .configure_text(fontSize=14))
            value.save(str(OUT / name), scale_factor=2)
            pic = Image.open(OUT / name).convert("RGB")
            wide = min(720, pic.width)   # small, and 48 colours: every part of five Build-its is inlined in the lesson
            pic.resize((wide, round(pic.height * wide / pic.width)), Image.LANCZOS).quantize(48, method=Image.Quantize.FASTOCTREE).save(OUT / name, optimize=True)  # octree keeps small red counts
            out = {"picture": name}
        outputs.append(out)
        parts.append({"show": show})
    step["demo"] = {"lines": shown_lines, "parts": parts, "outputs": outputs}
    print("typed", step["id"], [("chart" if o and "picture" in o else "table" if o else "nothing") for o in outputs])

# ------------------------------------------------------------------ the hook's two pictures, one per panel
scope = {}
exec(SETUP + FRAMING.split("\n(framed(")[0], scope)
for name, (a, b) in {"hook-a": (2010, 2025), "hook-b": (2020, 2023)}.items():
    c = scope["framed"](a, b, "").properties(width=330, height=300)
    c.configure_axis(labelFontSize=19, titleFontSize=18).configure_axisX(labelAngle=0, labelOverlap="greedy").save(str(OUT / f"{name}.png"), scale_factor=2)

# ------------------------------------------------------------------ one chart, evaluated: before and after one change
# Week 9's headline Build-it, exactly as Week 9 drew it, and the same chart after the change a think-aloud asked for
# (the task: is Marylebone Road under the legal limit now?). The change: the last point says its value and since when
# it is under the limit, and the source is named. Week 9's sizes, so the two pictures match the glance-test slide.
scope = {}
exec(SETUP, scope)
my1v = scope["my1"].set_index("year")["no2"]
last = int(my1v.index.max())
since = min(y for y in my1v.index if all(my1v[z] < 40 for z in my1v.index if z >= y))
HEADLINE = """line = alt.Chart(my1).mark_line(strokeWidth=3, color=red).encode(
    x=alt.X('year:O', title=None),
    y=alt.Y('no2:Q', title='NO₂ (µg/m³)'),
)
limit = alt.Chart().mark_rule(strokeDash=[6, 4]).encode(
    y=alt.datum(40))
finding = ('Marylebone Road’s air has a third'
           ' of the NO₂ it had in 2010')
how = 'Yearly average; dashed: the legal limit, 40 µg/m³'
"""
exec(HEADLINE, scope)
said = f"{round(my1v[last])} in {last}: under the limit since {since}"
end = alt.Chart(scope["my1"][scope["my1"]["year"] == last]).mark_text(
    align="right", dx=-14, dy=30, fontWeight="bold", color=scope["red"], text=said).encode(x="year:O", y="no2:Q")
dot = alt.Chart(scope["my1"][scope["my1"]["year"] == last]).mark_point(
    filled=True, size=140, color=scope["red"]).encode(x="year:O", y="no2:Q")
before = (scope["line"] + scope["limit"]).properties(width=560, height=300, title=alt.Title(scope["finding"], subtitle=scope["how"]))
after = (scope["line"] + scope["limit"] + dot + end).properties(width=560, height=300, title=alt.Title(
    scope["finding"], subtitle=[scope["how"], "Source: London Air Quality Network"]))
for name, c in {"eval-before": before, "eval-after": after}.items():
    (c.configure_axis(labelFontSize=22, titleFontSize=20)
      .configure_axisX(labelAngle=0, labelExpr="datum.value % 5 === 0 ? datum.label : ''")
      .configure_title(fontSize=24, subtitleFontSize=19).configure_text(fontSize=19)
      .save(str(OUT / f"{name}.png"), scale_factor=2))
EVAL = {"last": last, "value": round(my1v[last]), "since": since, "said": said}

# ------------------------------------------------------------------ the numbers the slides say
s = lambda code: air[air["code"] == code].set_index("year")["no2"]
my1, bx1 = s("MY1"), s("BX1")
road = air[air["type"].isin(["Roadside", "Kerbside"])]
kerb = air[air["type"] == "Kerbside"].groupby("year")["no2"].agg(["count", "mean"])
y25 = air[air["year"] == 2025].groupby("borough")["no2"].count()
every = air.groupby("code")["year"].nunique()
steady = every[every == 16].index
per_year = air.groupby("year")["no2"].agg(["count", "mean"])
same = air[air["code"].isin(steady)].groupby("year")["no2"].mean()
pc = lambda a, b: round(100 * (b - a) / a)
F = {
    "source": "London Air Quality Network (api.erg.ic.ac.uk): NO₂ annual mean, µg/m³, monitors with at least 75% data capture, fetched 7 Nov 2026 for Week 9",
    "rows": len(air), "monitors": int(air["code"].nunique()), "years": [int(air["year"].min()), int(air["year"].max())],
    "types": air["type"].value_counts().to_dict(),
    "my1": {str(k): int(v) for k, v in my1.items()}, "bx1": {str(k): int(v) for k, v in bx1.items()},
    "my1Change": pc(my1[2010], my1[2025]), "bx1Change": pc(bx1[2010], bx1[2025]),
    "my1Drop": int(my1[2010] - my1[2025]), "bx1Drop": int(bx1[2010] - bx1[2025]),
    "my1Flat": [int(my1[2020]), int(my1[2023])],
    "monitorsPerYear": {str(k): int(v) for k, v in per_year["count"].items()},
    "meanAll": [round(per_year["mean"][2010], 1), round(per_year["mean"][2025], 1)],
    "steadyMonitors": len(steady), "meanSteady": [round(same[2010], 1), round(same[2025], 1)],
    "kerbCount": {str(k): int(v) for k, v in kerb["count"].items()},
    "kerbFew": [int(y) for y, v in kerb["count"].items() if v < 7],
    "boroughs": len(BOROUGHS), "noMonitor2025": sorted(set(BOROUGHS) - set(y25.index)),
    "oneMonitor2025": sorted(y25[y25 == 1].index), "hoursForCapture": round(0.75 * 8760),
    "limit": 40, "overLimit2025": int((air[air["year"] == 2025]["no2"] > 40).sum()),
    "monitors2025": int((air["year"] == 2025).sum()),
    "evaluate": EVAL,
    "kinds": {t: {"monitors": int(g["code"].nunique()), "perYear": [int(g.groupby("year").size().min()), int(g.groupby("year").size().max())]}
              for t, g in air.groupby("type")},
}
assert F["my1Change"] <= -65 and F["my1Flat"][0] - F["my1Flat"][1] <= 3, "the hook's two stories must still be true"
assert F["bx1Change"] > F["my1Change"] and F["bx1Drop"] < F["my1Drop"] / 3
assert len(F["noMonitor2025"]) >= 10 and F["kerbFew"]
(ROOT / "tools/ipdv-week11/data").mkdir(parents=True, exist_ok=True)
(ROOT / "tools/ipdv-week11/data/facts.json").write_text(json.dumps(F, indent=1, ensure_ascii=False) + "\n")

# ------------------------------------------------------------------ every Build-it in one file
TITLES = {"setup": "Set up: the file, Marylebone Road, three colours", "framing": "One road, two framings",
          "dual": "Two axes, or one", "doubt": "Show how sure you are", "coverage": "Say where there is no data, and write the alt text"}
script = ["# LDSCI6253 Week 11 · Is it fair, and does it work? Every Build-it, ready to run.",
          "# Put no2_london.csv and london-boroughs.geojson beside this file. In a notebook, paste one part per",
          "# cell, in order: each part shows its chart as its last line.", "", SETUP.rstrip()]
for i, step in enumerate(STEPS, 1):
    code = step["code"][len(SETUP):] if step["id"] == "setup" else step["code"]
    script += ["", "", f"# %% {i}. {TITLES[step['id']]}", code.strip()]
(OUT / "week11_build_its.py").write_text("\n".join(script) + "\n")
for step in STEPS:
    step.pop("scope")
(ROOT / "tools/ipdv-week11/code/steps.json").write_text(json.dumps({"steps": STEPS}, indent=1, ensure_ascii=False))
print(json.dumps({k: F[k] for k in ["my1Change", "bx1Change", "my1Drop", "bx1Drop", "meanAll", "meanSteady", "kerbFew", "overLimit2025", "monitors2025"]}))
print("no monitor:", F["noMonitor2025"]); print("one:", F["oneMonitor2025"])
