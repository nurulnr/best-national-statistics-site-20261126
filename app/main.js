// NusaStat — hash router and page views for the Indonesia statistics site.
// Pages: overview, economy, people, labour, regions, sources. Every link,
// button and table header on the site does something: routes change the
// view, range buttons re-draw charts, the unit toggle converts GDP figures,
// table headers sort, the search box filters the indicator index, and the
// regions page downloads its table as a CSV file. No network requests.

import { META, HEADLINES, SERIES, SECTORS, AGE_GROUPS, PROVINCES, TRADE, LABOUR, RELEASES, INDICATOR_INDEX } from "./data.js";
import { lineChart, barChart, donutChart } from "./charts.js";

const view = document.getElementById("view");
const navLinks = [...document.querySelectorAll("[data-route]")];
const searchInput = document.getElementById("search");
const searchResults = document.getElementById("search-results");

// State kept in memory for the controls on the current page.
let chartRange = 10;
let gdpUnit = "usd";
let provinceSort = { key: "population", dir: -1 };

const ROUTES = {
  "": renderOverview,
  economy: renderEconomy,
  people: renderPeople,
  labour: renderLabour,
  regions: renderRegions,
  sources: renderSources,
};

const PAGE_TITLES = {
  "": "Indonesia in numbers",
  economy: "Economy",
  people: "People & society",
  labour: "Labour market",
  regions: "Provinces",
  sources: "Sources & methods",
};

function route() {
  const page = location.hash.replace(/^#\/?/, "").split("/")[0];
  const render = ROUTES[page] || renderOverview;
  view.innerHTML = "";
  render(view);
  navLinks.forEach((a) => {
    const target = a.getAttribute("data-route");
    a.classList.toggle("active", target === page || (target === "" && page === ""));
    if (a.classList.contains("active")) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.title = `NusaStat — ${PAGE_TITLES[page] || "Indonesia in numbers"}`;
  window.scrollTo(0, 0);
}

function sourceLine(source, year) {
  return `<p class="source">Source: ${source}, ${year}.</p>`;
}

function rangeButtons() {
  return `<div class="controls" role="group" aria-label="Chart range">
    <span>Range:</span>
    <button type="button" data-range="5" class="${chartRange === 5 ? "on" : ""}">5 years</button>
    <button type="button" data-range="10" class="${chartRange === 10 ? "on" : ""}">10 years</button>
  </div>`;
}

function sliced(series) {
  const n = chartRange;
  return {
    ...series,
    years: series.years.slice(-n),
    values: series.values.slice(-n),
  };
}

function bindRangeButtons() {
  view.querySelectorAll("[data-range]").forEach((btn) => {
    btn.addEventListener("click", () => {
      chartRange = Number(btn.getAttribute("data-range"));
      route();
    });
  });
}

function kpiCards(list) {
  return `<div class="kpi-grid">` + list.map((k) => `
    <a class="kpi" href="#/${k.page}">
      <span class="kpi-label">${k.label}</span>
      <span class="kpi-value">${k.value}</span>
      <span class="kpi-detail">${k.detail}</span>
      <span class="kpi-source">${k.source}, ${k.year}</span>
    </a>`).join("") + `</div>`;
}

function chartCard(title, chartHtml, note, source, year) {
  return `<section class="card chart-card">
    <h2>${title}</h2>${chartHtml}
    <p class="note">${note}</p>${sourceLine(source, year)}
  </section>`;
}

// ---- Overview -------------------------------------------------------------
function renderOverview(root) {
  root.innerHTML = `
  <section class="hero">
    <p class="eyebrow">Statistics Indonesia · BPS · World Bank · United Nations</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">The country's key statistics in one place — population, the economy,
    jobs and living standards — each figure with its source and year, and the
    full series behind it. Data for 2024, the latest complete year published.</p>
    <p class="hero-links">
      <a class="btn" href="#/economy">Explore the economy</a>
      <a class="btn ghost" href="#/regions">See the provinces</a>
    </p>
  </section>
  ${kpiCards(HEADLINES)}
  ${rangeButtons()}
  <div class="two-col">
    ${chartCard("GDP growth, 2015–2024", lineChart(sliced(SERIES.gdpGrowth), { color: "#0e7a6d" }), SERIES.gdpGrowth.note, SERIES.gdpGrowth.source, 2024)}
    ${chartCard("Population, 2015–2024", lineChart(sliced(SERIES.population), { color: "#2f6db3", decimals: 0 }), SERIES.population.note, SERIES.population.source, 2024)}
  </div>
  <section class="card">
    <h2>Latest releases</h2>
    <ul class="releases">${RELEASES.map((r) => `<li><time>${r.date}</time><div><b>${r.title}</b><span>${r.detail}</span></div></li>`).join("")}</ul>
    <p class="source">Source: Statistics Indonesia (BPS) publication schedule.</p>
  </section>
  <section class="card">
    <h2>Start with a question</h2>
    <div class="quick-links">
      <a href="#/economy">How fast is the economy growing?</a>
      <a href="#/people">How many people live in Indonesia?</a>
      <a href="#/labour">How many people are out of work?</a>
      <a href="#/regions">Which province is the largest?</a>
      <a href="#/sources">Where do these numbers come from?</a>
    </div>
  </section>`;
  bindRangeButtons();
}

// ---- Economy --------------------------------------------------------------
function gdpValue() {
  return gdpUnit === "usd" ? "US$1.40 trillion" : "Rp 22,139 trillion";
}

function renderEconomy(root) {
  root.innerHTML = `
  <h1>Economy</h1>
  <p class="lede">Indonesia is the world's 16th-largest economy and the largest in
  Southeast Asia. Growth has held at about 5% a year since 2022.</p>
  <div class="controls" role="group" aria-label="GDP currency">
    <span>Show GDP in:</span>
    <button type="button" data-unit="usd" class="${gdpUnit === "usd" ? "on" : ""}">US dollars</button>
    <button type="button" data-unit="idr" class="${gdpUnit === "idr" ? "on" : ""}">Rupiah</button>
  </div>
  <div class="stat-strip">
    <div><span>GDP, 2024</span><b id="gdp-total">${gdpValue()}</b></div>
    <div><span>GDP per capita, 2024</span><b>${gdpUnit === "usd" ? "US$4,958" : "Rp 78.6 million"}</b></div>
    <div><span>Real growth, 2024</span><b>5.03%</b></div>
    <div><span>Inflation, Dec 2024</span><b>1.57%</b></div>
  </div>
  <p class="source">Sources: World Bank and BPS, 2024. ${META.currencyNote}</p>
  ${rangeButtons()}
  <div class="two-col">
    ${chartCard("Real GDP growth", lineChart(sliced(SERIES.gdpGrowth)), SERIES.gdpGrowth.note, SERIES.gdpGrowth.source, 2024)}
    ${chartCard("Consumer price inflation", lineChart(sliced(SERIES.inflation), { color: "#d9821e" }), SERIES.inflation.note, SERIES.inflation.source, 2024)}
  </div>
  <section class="card">
    <h2>What the economy is made of</h2>
    ${donutChart(SECTORS)}
    <p class="note">Value-added shares of GDP. Services lead, industry — including
    manufacturing and construction — is close behind, and agriculture still
    accounts for about one eighth.</p>
    ${sourceLine("OECD Economic Surveys: Indonesia 2024", 2024)}
  </section>
  <section class="card">
    <h2>Trade in goods, 2024</h2>
    <table class="data-table">
      <thead><tr><th>Flow</th><th class="num">US$ billion</th></tr></thead>
      <tbody>
        <tr><td>Exports</td><td class="num">${TRADE.exports.toFixed(1)}</td></tr>
        <tr><td>Imports</td><td class="num">${TRADE.imports.toFixed(1)}</td></tr>
        <tr><td><b>Trade balance</b></td><td class="num"><b>+${TRADE.surplus.toFixed(1)}</b></td></tr>
      </tbody>
    </table>
    <p class="note">${TRADE.note}</p>
    ${sourceLine(TRADE.source, TRADE.year)}
  </section>`;
  bindRangeButtons();
  root.querySelectorAll("[data-unit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      gdpUnit = btn.getAttribute("data-unit");
      route();
    });
  });
}

// ---- People ---------------------------------------------------------------
function renderPeople(root) {
  root.innerHTML = `
  <h1>People &amp; society</h1>
  <p class="lede">283.5 million people — the fourth-largest population in the world —
  spread across more than 17,000 islands, with a young age structure and a
  steadily falling poverty rate.</p>
  <div class="stat-strip">
    <div><span>Population, 2024</span><b>283.5m</b></div>
    <div><span>Population growth, 2024</span><b>0.8%</b></div>
    <div><span>Urban population, 2024</span><b>58.8%</b></div>
    <div><span>Fertility rate, 2023</span><b>2.1</b></div>
    <div><span>Life expectancy, 2023</span><b>71.3 yrs</b></div>
    <div><span>Poverty rate, Sep 2024</span><b>8.57%</b></div>
  </div>
  <p class="source">Sources: UN World Population Prospects 2024; World Bank WDI; BPS.</p>
  ${rangeButtons()}
  <div class="two-col">
    ${chartCard("Population, 2015–2024", lineChart(sliced(SERIES.population), { color: "#2f6db3", decimals: 0 }), SERIES.population.note, SERIES.population.source, 2024)}
    ${chartCard("Poverty rate, 2015–2024", lineChart(sliced(SERIES.poverty), { color: "#0e7a6d" }), SERIES.poverty.note, SERIES.poverty.source, 2024)}
  </div>
  <section class="card">
    <h2>Age structure, 2024</h2>
    ${donutChart(AGE_GROUPS)}
    <p class="note">About two in three Indonesians are of working age (15–64), and
    roughly one in four is under 15 — a young population by world standards.</p>
    ${sourceLine("World Bank, World Development Indicators", 2024)}
  </section>
  <section class="card">
    <h2>Living standards</h2>
    <ul class="facts">
      <li><b>Density:</b> 149 people per km² (World Bank, 2023).</li>
      <li><b>Gini coefficient:</b> 0.38, a measure of income inequality (BPS, Sep 2024).</li>
      <li><b>Median age:</b> about 30 years — half the population is younger.</li>
      <li><b>Urban share:</b> 58.8% of people live in towns and cities (World Bank, 2024).</li>
    </ul>
  </section>`;
  bindRangeButtons();
}

// ---- Labour ---------------------------------------------------------------
function renderLabour(root) {
  root.innerHTML = `
  <h1>Labour market</h1>
  <p class="lede">A labour force of 147.1 million people, with unemployment at its
  lowest in a decade — but most work is still informal.</p>
  <div class="stat-strip">
    <div><span>Labour force, Aug 2024</span><b>147.1m</b></div>
    <div><span>Employed, Aug 2024</span><b>140.1m</b></div>
    <div><span>Unemployed, Aug 2024</span><b>7.0m</b></div>
    <div><span>Unemployment rate</span><b>4.76%</b></div>
    <div><span>Informal work</span><b>${LABOUR.informalShare}%</b></div>
    <div><span>Average wage</span><b>${LABOUR.averageWage}</b></div>
  </div>
  <p class="source">Source: ${LABOUR.source}, Sakernas, ${LABOUR.year}. ${LABOUR.wageNote}</p>
  ${rangeButtons()}
  ${chartCard("Unemployment rate, 2015–2024", lineChart(sliced(SERIES.unemployment), { color: "#b3402e" }), SERIES.unemployment.note, SERIES.unemployment.source, 2024)}
  <section class="card">
    <h2>Reading the numbers</h2>
    <ul class="facts">
      <li><b>Formal vs informal:</b> ${LABOUR.informalShare}% of workers are in informal jobs — self-employed, family workers or casual labour without a contract.</li>
      <li><b>Youth unemployment</b> runs far above the headline rate, at 13.1% (ILO, 2024).</li>
      <li><b>Participation:</b> 65.7% of people aged 15 and over are in the labour force (OECD, 2024).</li>
      <li><b>Wages:</b> the average employee earned ${LABOUR.averageWage} in August 2025 — up from a year earlier, but below the cost of living in Jakarta.</li>
    </ul>
    <p class="source">Sources: BPS Sakernas; ILO; OECD Economic Surveys: Indonesia 2024.</p>
  </section>`;
  bindRangeButtons();
}

// ---- Regions --------------------------------------------------------------
function sortedProvinces() {
  const rows = [...PROVINCES];
  const { key, dir } = provinceSort;
  rows.sort((a, b) => {
    const va = a[key], vb = b[key];
    return (typeof va === "string" ? va.localeCompare(vb) : va - vb) * dir;
  });
  return rows;
}

function provinceRows() {
  return sortedProvinces().map((p) => `<tr><td>${p.name}</td><td>${p.capital}</td><td class="num">${p.population.toFixed(1)}</td><td class="num">${p.share.toFixed(1)}%</td></tr>`).join("");
}

function renderRegions(root) {
  root.innerHTML = `
  <h1>Provinces</h1>
  <p class="lede">Indonesia has 38 provinces. The three on Java — West, East and Central —
  hold almost half the country's people. Click a column heading to sort the table.</p>
  <section class="card">
    <h2>Largest provinces by population, 2024</h2>
    ${barChart(PROVINCES.slice(0, 8).map((p) => ({ name: p.name, value: p.population, suffix: "m" })), { decimals: 1 })}
    <p class="note">Population in millions. West Java alone has more people than most countries.</p>
    ${sourceLine("BPS, mid-year population estimates", 2024)}
  </section>
  <section class="card">
    <h2>Ten largest provinces</h2>
    <table class="data-table" id="province-table">
      <thead><tr>
        <th><button type="button" data-sort="name">Province ↕</button></th>
        <th><button type="button" data-sort="capital">Capital ↕</button></th>
        <th class="num"><button type="button" data-sort="population">Population (m) ↕</button></th>
        <th class="num"><button type="button" data-sort="share">Share ↕</button></th>
      </tr></thead>
      <tbody>${provinceRows()}</tbody>
    </table>
    <p class="note">Population in millions; share is the province's share of the national total.</p>
    ${sourceLine("BPS, mid-year population estimates", 2024)}
    <p><button type="button" class="btn" id="download-csv">Download this table as CSV</button></p>
  </section>`;
  root.querySelectorAll("[data-sort]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-sort");
      if (provinceSort.key === key) provinceSort.dir *= -1;
      else provinceSort = { key, dir: key === "name" || key === "capital" ? 1 : -1 };
      root.querySelector("#province-table tbody").innerHTML = provinceRows();
    });
  });
  root.querySelector("#download-csv").addEventListener("click", () => {
    const lines = ["Province,Capital,Population (millions),Share of national population (%)"];
    for (const p of PROVINCES) lines.push(`${p.name},${p.capital},${p.population},${p.share}`);
    const blob = new Blob([lines.join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "indonesia-provinces-2024.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  });
}

// ---- Sources --------------------------------------------------------------
function renderSources(root) {
  root.innerHTML = `
  <h1>Sources &amp; methods</h1>
  <p class="lede">Every figure on this site names its publisher and year. Figures are
  copied from published releases, not estimated, and nothing on this site is
  fetched from the internet — the data travels with the page.</p>
  <section class="card">
    <h2>Publishers</h2>
    <ul class="facts">
      <li><b>Statistics Indonesia (BPS)</b> — national accounts, consumer prices, labour force survey (Sakernas), poverty (Susenas) and provincial population estimates. bps.go.id</li>
      <li><b>World Bank</b> — GDP in current US dollars, GDP per capita, life expectancy, urban share and fertility, from the World Development Indicators.</li>
      <li><b>United Nations</b> — total population from World Population Prospects 2024.</li>
      <li><b>OECD</b> — value-added shares of GDP and labour-force participation, from OECD Economic Surveys: Indonesia 2024.</li>
      <li><b>ILO</b> — youth unemployment rate, 2024.</li>
    </ul>
  </section>
  <section class="card">
    <h2>How to cite a figure</h2>
    <p>Example: "Indonesia's population was 283.5 million in 2024 (UN World Population
    Prospects 2024)." Give the value, the year and the publisher — the three
    things every figure on this site carries.</p>
    <h2>Methods in brief</h2>
    <ul class="facts">
      <li>GDP growth is real growth in constant prices, year on year, from BPS national accounts.</li>
      <li>Inflation is the consumer price index, December year on year, from BPS.</li>
      <li>Unemployment is the August Sakernas rate: unemployed people as a share of the labour force.</li>
      <li>Poverty is the share of people below the national poverty line, from Susenas; the headline figure is the September reading.</li>
      <li>Provincial populations are BPS mid-year estimates for 2024.</li>
    </ul>
  </section>
  <section class="card">
    <h2>About NusaStat</h2>
    <p>NusaStat is an independent, original statistics site built for readers who
    want Indonesia's headline numbers with their sources attached. It is not
    affiliated with BPS, the World Bank, the United Nations or the OECD. Figures
    are reproduced from their published releases; check the publisher for the
    latest vintage before quoting a number in print.</p>
  </section>`;
}

// ---- Search ---------------------------------------------------------------
function doSearch() {
  const q = searchInput.value.trim().toLowerCase();
  if (q.length < 2) {
    searchResults.innerHTML = "";
    searchResults.hidden = true;
    return;
  }
  const hits = INDICATOR_INDEX.filter((item) => item.term.toLowerCase().includes(q)).slice(0, 6);
  if (!hits.length) {
    searchResults.innerHTML = `<li class="no-hit">No indicator matches “${searchInput.value.trim()}”.</li>`;
  } else {
    searchResults.innerHTML = hits.map((h) => `<li><a href="#/${h.page}">${h.term}<span>${h.section}</span></a></li>`).join("");
  }
  searchResults.hidden = false;
}

searchInput.addEventListener("input", doSearch);
searchInput.addEventListener("focus", doSearch);
searchResults.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    searchResults.hidden = true;
    searchInput.value = "";
  }
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-box")) searchResults.hidden = true;
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    searchResults.hidden = true;
    searchInput.blur();
  }
});

window.addEventListener("hashchange", route);
route();
