# LDSCI6253 Week 11 · Is it fair, and does it work? Every Build-it, ready to run.
# Put no2_london.csv and london-boroughs.geojson beside this file. In a notebook, paste one part per
# cell, in order: each part shows its chart as its last line.

import altair as alt
import pandas as pd

air = pd.read_csv('no2_london.csv')   # one row per monitor per year
my1 = air[air['code'] == 'MY1']       # Marylebone Road
red, navy, grey = '#c8102e', '#0c3354', '#5a6572'


# %% 1. Set up: the file, Marylebone Road, three colours
alt.Chart(air).mark_bar(color=navy).encode(
    x=alt.X('year:O', title=None),
    y=alt.Y('count():Q', title='Monitors that year'),
).properties(width=520, height=260)


# %% 2. One road, two framings
def framed(start, end, title):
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


# %% 3. Two axes, or one
pair = air[air['code'].isin(['MY1', 'BX1'])]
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


# %% 4. Show how sure you are
kerb = air[air['type'] == 'Kerbside']   # 5 to 12 a year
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


# %% 5. Say where there is no data, and write the alt text
import json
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
