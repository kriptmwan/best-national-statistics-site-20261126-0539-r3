// Page renderers + hash router. Every nav link reaches a real page;
// every control visibly changes something on the page.
import { META, POPULATION, GDP_GROWTH, GDP_PER_CAPITA, SECTORS, AGE_BANDS, PROVINCES, EXPORT_DESTINATIONS, KPIS, SOCIETY, SOURCES } from './data.js';
import { lineChart, barChart, pyramid, donut, hbars } from './charts.js';

const NAV = [
  ['#/', 'Overview'], ['#/population', 'Population'], ['#/economy', 'Economy'],
  ['#/society', 'Society'], ['#/regions', 'Regions'], ['#/sources', 'Sources'],
];

const state = {
  popRange: 'all',      // all | recent | early
  gdpChart: 'bars',     // bars | line
  gdpUnit: 'usd',       // usd | vnd
  provSort: 'pop',      // pop | name
  provQuery: '',
  provRegion: 'All regions',
};

function nav(active) {
  return `<nav class="topnav" aria-label="Sections">${NAV.map(([href, label]) =>
    `<a href="${href}" class="${href === active ? 'active' : ''}">${label}</a>`).join('')}</nav>`;
}

function header(active) {
  return `<header class="masthead"><div class="brand"><span class="mark">VN</span><div>
    <a class="brand-name" href="#/">${META.title}</a>
    <span class="brand-sub">${META.tagline}</span></div></div>${nav(active)}
    <form class="sitesearch" action="#/regions" onsubmit="return false"><label for="q">Search provinces</label>
    <input id="q" name="q" type="search" placeholder="Try “Ha Noi”…" value="${state.provQuery.replace(/"/g, '')}"></form></header>`;
}

function foot() {
  return `<footer class="foot"><p>${META.sourcesLine}</p>
  <p>Figures are official statistics, each labelled with its source and year. This site is an independent presentation of public data; it is not affiliated with the General Statistics Office of Viet Nam or the World Bank.</p>
  <p><a href="#/sources">Full source list</a> · <a href="#/">Back to Overview</a></p></footer>`;
}

function kpiCards() {
  return `<section class="kpis" aria-label="Key indicators">${KPIS.map(k =>
    `<article class="kpi"><span class="kpi-label">${k.label}</span><strong class="kpi-value">${k.value}</strong>
    <span class="kpi-note">${k.note}</span><span class="kpi-detail">${k.detail}</span></article>`).join('')}</section>`;
}

function chartCard(title, sub, body, controls = '') {
  return `<section class="card"><div class="card-head"><div><h2>${title}</h2><p>${sub}</p></div>
  <div class="controls">${controls}</div></div><div class="chart">${body}</div></section>`;
}

function segBtns(group, options, current) {
  return options.map(([v, label]) =>
    `<button type="button" data-group="${group}" data-value="${v}" class="${v === current ? 'on' : ''}" aria-pressed="${v === current}">${label}</button>`).join('');
}

// ---- Overview ----
function overview() {
  const pop = filteredPop();
  const growth = GDP_GROWTH.slice(-7);
  return `${header('#/')}
  <main><section class="hero"><div class="hero-copy">
    <p class="eyebrow">Independent statistical profile · ${META.edition}</p>
    <h1>Vietnam<br>in Numbers</h1>
    <p class="deck">One country, fourteen years of official data: how 100 million people live, work and trade — every figure sourced and dated.</p>
    <p class="hero-links"><a class="btn" href="#/population">Explore the population</a>
    <a class="btn ghost" href="#/economy">See the economy</a></p></div>
    <div class="hero-chart"><h2>Population, 2010–2023</h2><p>Millions of people · GSO annual estimates</p>
    ${lineChart(pop.map(d => ({ x: String(d.year), y: d.pop })), { yUnit: 'm' })}</div></section>
  ${kpiCards()}
  <div class="grid2">
  ${chartCard('GDP growth, 2017–2023', 'Real growth, % per year · GSO',
    barChart(growth.map(d => ({ x: String(d.year), y: d.g })), { yUnit: '%', highlight: growth.findIndex(d => d.year === 2022) }))}
  ${chartCard('Where exports go, 2023', 'Share of $355.5bn merchandise exports · GSO',
    hbars(EXPORT_DESTINATIONS.map(d => ({ name: d.name, value: d.share, unit: '%' })), { height: 220 }))}
  </div>
  <section class="card"><h2>At a glance</h2><p>Viet Nam grew from 86.9 million people in 2010 to 100.3 million in 2023, while GDP per capita rose from $1,629 to $4,284. Services now make up the largest share of the economy at 42.5%, and exports of $355.5bn make trade the engine of growth. <a href="#/population">Population →</a> <a href="#/economy">Economy →</a> <a href="#/society">Society →</a></p></section>
  </main>${foot()}`;
}

function filteredPop() {
  if (state.popRange === 'recent') return POPULATION.slice(-7);
  if (state.popRange === 'early') return POPULATION.slice(0, 7);
  return POPULATION;
}

// ---- Population ----
function population() {
  const pop = filteredPop();
  const rangeCtl = `<div class="seg" role="group" aria-label="Year range">${segBtns('popRange', [['all', '2010–2023'], ['early', '2010–2016'], ['recent', '2017–2023']], state.popRange)}</div>`;
  const age = AGE_BANDS.reduce((a, d) => ({ m: a.m + d.male, f: a.f + d.female }), { m: 0, f: 0 });
  return `${header('#/population')}<main>
  <section class="pagehead"><h1>Population</h1><p>100.3 million people in 2023 — the 15th largest population in the world. Growth has slowed from 1.1% a year in 2010 to 0.8% in 2023, and 42.4% now live in towns and cities.</p></section>
  ${chartCard('Population growth', 'Millions · GSO annual estimates. Use the range buttons — the chart redraws.',
    lineChart(pop.map(d => ({ x: String(d.year), y: d.pop })), { yUnit: 'm', labelEvery: 2 }), rangeCtl)}
  <div class="grid2">
  ${chartCard('Age pyramid, 2023', `Share of population by age band · GSO. Male ${age.m.toFixed(1)}% · Female ${age.f.toFixed(1)}%`,
    pyramid(AGE_BANDS))}
  ${chartCard('Age structure in one line', 'Share of population, 2023 · GSO',
    `<table class="data"><thead><tr><th>Group</th><th>Share</th><th>What it means</th></tr></thead><tbody>
    <tr><td>Children (0–14)</td><td>23.5%</td><td>Nearly a quarter of the country is under 15</td></tr>
    <tr><td>Working age (15–64)</td><td>68.3%</td><td>A large workforce — the demographic dividend</td></tr>
    <tr><td>Older people (65+)</td><td>8.2%</td><td>Ageing fast: was 6.5% in 2010</td></tr></tbody></table>
    <p class="src">Source: GSO, 2023.</p>`)}
  </div>
  <section class="card"><h2>Urbanisation</h2><p>The urban share rose from 30.4% in 2010 to 42.4% in 2023. Ho Chi Minh City (9.46m) and Ha Noi (8.56m) together hold almost a fifth of the country. <a href="#/regions">See the provinces →</a></p></section>
  </main>${foot()}`;
}

// ---- Economy ----
function economy() {
  const perCap = GDP_PER_CAPITA.map(d => ({
    x: String(d.year),
    y: state.gdpUnit === 'usd' ? d.usd : Math.round(d.usd * 24300),
  }));
  const unit = state.gdpUnit === 'usd' ? '$' : '₫';
  const chart = state.gdpChart === 'bars'
    ? barChart(perCap, { yUnit: '', highlight: perCap.length - 1 })
    : lineChart(perCap, { yUnit: '' });
  const ctl = `<div class="seg" role="group" aria-label="Chart type">${segBtns('gdpChart', [['bars', 'Bars'], ['line', 'Line']], state.gdpChart)}</div>
  <div class="seg" role="group" aria-label="Currency">${segBtns('gdpUnit', [['usd', 'US$'], ['vnd', 'VND']], state.gdpUnit)}</div>`;
  return `${header('#/economy')}<main>
  <section class="pagehead"><h1>Economy</h1><p>GDP of $430bn in 2023, growing 5.1% in real terms. Exports of $355.5bn against imports of $327.5bn left a $28.0bn trade surplus — the eighth in a row.</p></section>
  <div class="grid2">
  ${chartCard('GDP per capita', `Current ${state.gdpUnit === 'usd' ? 'US$' : 'VND (at ₫24,300 per US$)'} · World Bank. Switch bars/line and currency — the chart redraws.`,
    chart, ctl)}
  ${chartCard('GDP by sector, 2023', 'Share of GDP · GSO national accounts', donut(SECTORS))}
  </div>
  ${chartCard('Real GDP growth, 2010–2023', 'Percent per year · GSO. Note the 2020–2021 pandemic dip and the 8.0% rebound in 2022.',
    lineChart(GDP_GROWTH.map(d => ({ x: String(d.year), y: d.g })), { yUnit: '%', labelEvery: 2 }))}
  <section class="card"><h2>Trade and investment</h2><p>Registered foreign direct investment reached $36.6bn in 2023 (GSO), with $23.2bn disbursed. The United States takes 27% of exports, China 17%. <a href="#/sources">Sources →</a></p></section>
  </main>${foot()}`;
}

// ---- Society ----
function society() {
  return `${header('#/society')}<main>
  <section class="pagehead"><h1>Society</h1><p>Literacy of 95.8%, life expectancy of 74.5 years, and a multidimensional poverty rate down to 5.7% — the human side of the numbers.</p></section>
  <section class="kpis">${SOCIETY.map(s =>
    `<article class="kpi"><span class="kpi-label">${s.label}</span><strong class="kpi-value">${s.value}</strong><span class="kpi-note">${s.source}</span></article>`).join('')}</section>
  <section class="card"><h2>What changed since 2010</h2><p>Life expectancy rose from 72.9 years in 2010 to 74.5 in 2023. Infant mortality fell from 15.8 to 12.1 per 1,000 live births. Primary enrolment is near-universal at 98.7%. Unemployment stayed low at 2.26% in 2023, while consumer prices rose 3.25% — inside the government's 4.5% target. <a href="#/sources">Check every figure →</a></p></section>
  </main>${foot()}`;
}

// ---- Regions ----
function regions() {
  const regions = ['All regions', ...new Set(PROVINCES.map(p => p.region))];
  let list = PROVINCES.filter(p =>
    (state.provRegion === 'All regions' || p.region === state.provRegion) &&
    p.name.toLowerCase().includes(state.provQuery.toLowerCase()));
  list = [...list].sort((a, b) => state.provSort === 'name' ? a.name.localeCompare(b.name) : b.pop - a.pop);
  const rows = list.map((p, i) =>
    `<tr><td>${i + 1}</td><td>${p.name}</td><td>${p.region}</td><td>${p.pop.toFixed(2)}m</td></tr>`).join('') ||
    `<tr><td colspan="4">No province matches “${state.provQuery}”. Try clearing the search.</td></tr>`;
  return `${header('#/regions')}<main>
  <section class="pagehead"><h1>Regions</h1><p>The ten largest provinces hold 38.5 million people — 38% of the country. Figures are for the 63-province era (GSO, 2023); Viet Nam merged its provinces into 34 in July 2025.</p></section>
  ${chartCard('Largest provinces by population', 'Millions of people · GSO, 2023',
    hbars(list.slice(0, 10).map(p => ({ name: p.name, value: p.pop, unit: 'm' })), { height: 300 }))}
  <section class="card"><div class="card-head"><div><h2>Province table</h2><p>Search, filter by region, or sort — the table and the chart above update together.</p></div>
  <div class="controls"><label class="ctl">Region <select id="regionSel">${regions.map(r => `<option ${r === state.provRegion ? 'selected' : ''}>${r}</option>`).join('')}</select></label>
  <div class="seg" role="group" aria-label="Sort">${segBtns('provSort', [['pop', 'Largest first'], ['name', 'A–Z']], state.provSort)}</div></div></div>
  <table class="data"><thead><tr><th>#</th><th>Province</th><th>Region</th><th>Population</th></tr></thead><tbody>${rows}</tbody></table>
  <p class="src">Source: GSO, 2023. ${list.length} of 10 provinces shown.</p></section>
  </main>${foot()}`;
}

// ---- Sources ----
function sources() {
  return `${header('#/sources')}<main>
  <section class="pagehead"><h1>Sources</h1><p>Every figure on this site, with its publisher and year. Where a figure is an estimate, the note says so.</p></section>
  <section class="card"><table class="data"><thead><tr><th>Figure</th><th>Value</th><th>Publisher</th><th>Year</th><th>Note</th></tr></thead><tbody>
  ${SOURCES.map(s => `<tr><td>${s.figure}</td><td>${s.value}</td><td>${s.publisher}</td><td>${s.year}</td><td>${s.note}</td></tr>`).join('')}
  </tbody></table></section>
  <section class="card"><h2>Method</h2><p>Population and growth series are the GSO's annual estimates from the Statistical Yearbook 2023. GDP in current US$ and GDP per capita are the World Bank's World Development Indicators. Age bands are ten-year groups whose shares sum to 100%. Province populations are the 63-province figures for 2023; the July 2025 merger into 34 provinces is noted wherever they appear. No figure is fetched from the network: everything on this site ships in its own files.</p></section>
  </main>${foot()}`;
}

const PAGES = { '': overview, population, economy, society, regions, sources };

export function render() {
  const route = location.hash.replace(/^#\/?/, '').split('?')[0];
  const page = PAGES[route] || overview;
  document.getElementById('app').innerHTML = page();
  bind();
  window.scrollTo(0, 0);
}

function bind() {
  document.querySelectorAll('[data-group]').forEach(btn => {
    btn.addEventListener('click', () => {
      state[btn.dataset.group] = btn.dataset.value;
      render();
    });
  });
  const q = document.getElementById('q');
  if (q) q.addEventListener('input', () => { state.provQuery = q.value; render(); keepFocus(); });
  const sel = document.getElementById('regionSel');
  if (sel) sel.addEventListener('change', () => { state.provRegion = sel.value; render(); });
}

function keepFocus() {
  const q = document.getElementById('q');
  if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
}
