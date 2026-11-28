// Page views for the Aldermere statistics site. Each view returns an HTML
// string; main.js mounts it and then draws that page's charts. Every figure
// shown here comes from data.js with its source and year beside it.

import {
  COUNTRY, HEADLINES, POPULATION, AGE_GROUPS, GDP, UNEMPLOYMENT, INFLATION,
  SECTORS, ENERGY_MIX, CO2_PER_CAPITA, REGIONS, HEALTH, EDUCATION,
  ENVIRONMENT, RELEASES,
} from './data.js';

function sourceLine(source) {
  return `<p class="source">Source: ${source}</p>`;
}

function headlineCards() {
  return HEADLINES.map(
    (h) => `<article class="card stat">
      <h3>${h.label}</h3>
      <p class="big">${h.value}</p>
      <p class="delta">${h.change}</p>
      <p class="source">${h.source}</p>
    </article>`,
  ).join('');
}

function legend(parts) {
  return `<ul class="legend">${parts
    .map(
      (p, i) => `<li><span class="swatch" style="background:${['#0b5e7a', '#1f9d8a', '#e8a13d', '#c65d3a', '#6a4fa3', '#4a7fb5'][i % 6]}"></span>${p.name} — <strong>${p.value.toFixed(1)}%</strong></li>`,
    )
    .join('')}</ul>`;
}

function indicatorList(items) {
  return items
    .map(
      (it) => `<li class="indicator"><span class="ind-label">${it.label}</span><span class="ind-value">${it.value}</span><span class="ind-note">${it.note}</span></li>`,
    )
    .join('');
}

export function viewHome() {
  return `
  <section class="hero">
    <p class="eyebrow">Aldermere National Statistics Office</p>
    <h1>Aldermere in figures</h1>
    <p class="lede">The official statistics of the Republic of Aldermere — population,
    economy, health, education and environment — published by the Aldermere
    National Statistics Office and updated with each release.</p>
    <form class="search" id="search-form" role="search">
      <label for="search-input">Find a figure</label>
      <input id="search-input" type="search" placeholder="Try “unemployment”, “forest” or “life expectancy”" autocomplete="off">
      <button type="submit">Search</button>
    </form>
    <ul class="search-results" id="search-results" hidden></ul>
  </section>

  <section aria-labelledby="key-figures">
    <h2 id="key-figures">Key figures, 2025</h2>
    <div class="grid">${headlineCards()}</div>
  </section>

  <section class="two-col">
    <article class="card">
      <h2>Population, 2015–2025</h2>
      <p class="chart-note">Residents at 1 January, thousands.</p>
      <canvas id="chart-population" aria-label="Line chart of Aldermere's population from 2015 to 2025, rising from 4,812 thousand to 5,214 thousand" role="img"></canvas>
      ${sourceLine('ANSO Population Register, annual release, 2025 edition')}
      <p><a class="more" href="#/population">Population in detail →</a></p>
    </article>
    <article class="card">
      <h2>What the economy makes</h2>
      <p class="chart-note">Share of gross value added by sector, 2025.</p>
      <canvas id="chart-sectors" aria-label="Donut chart of GDP by sector: services 71.2 percent, industry 21.4 percent, construction 4.3 percent, agriculture 3.1 percent" role="img"></canvas>
      ${legend(SECTORS)}
      ${sourceLine('ANSO National Accounts, 2025')}
      <p><a class="more" href="#/economy">Economy in detail →</a></p>
    </article>
  </section>

  <section aria-labelledby="releases">
    <h2 id="releases">Latest releases</h2>
    <ol class="releases">${RELEASES.map(
      (r) => `<li><time>${r.date}</time><strong>${r.title}</strong><span>${r.detail}</span></li>`,
    ).join('')}</ol>
  </section>

  <section aria-labelledby="regions-home">
    <h2 id="regions-home">Six regions, one country</h2>
    <p>Aldermere's regions range from the Capital Region's 1.49 million people
    to the High Isles' 429,000. <a href="#/regions">Compare the regions →</a></p>
  </section>`;
}

export function viewPopulation() {
  const latest = POPULATION[POPULATION.length - 1];
  const first = POPULATION[0];
  const growth = (((latest.value - first.value) / first.value) * 100).toFixed(1);
  return `
  <section>
    <p class="eyebrow">People</p>
    <h1>Population</h1>
    <p class="lede">Aldermere had ${latest.value.toLocaleString('en-GB')} thousand residents on
    1 January 2025 — ${growth}% more than in 2015. Growth comes from both natural
    increase and net migration of +21,000 people in 2025.</p>
    <div class="grid">
      <article class="card stat"><h3>Population, 2025</h3><p class="big">5.21 million</p><p class="source">ANSO Population Register, 2025</p></article>
      <article class="card stat"><h3>Median age</h3><p class="big">41.2 years</p><p class="source">ANSO Census 2025</p></article>
      <article class="card stat"><h3>Density</h3><p class="big">74 per km²</p><p class="source">ANSO Population Register, 2025</p></article>
      <article class="card stat"><h3>Aged 65 and over</h3><p class="big">14.1%</p><p class="source">ANSO Census 2025</p></article>
    </div>
  </section>
  <section class="two-col">
    <article class="card">
      <h2>Population, 2015–2025</h2>
      <canvas id="chart-population-full" aria-label="Line chart of population 2015 to 2025" role="img"></canvas>
      ${sourceLine('ANSO Population Register, annual release, 2025 edition')}
    </article>
    <article class="card">
      <h2>Age pyramid, 2025</h2>
      <p class="chart-note">Share of the population in each five-year age group.</p>
      <canvas id="chart-pyramid" aria-label="Population pyramid for 2025" role="img"></canvas>
      ${sourceLine('ANSO Census 2025')}
    </article>
  </section>
  <section>
    <h2>Population by region, 2025</h2>
    <p>Sort the table by any column. Figures in thousands of residents.</p>
    <table class="data-table" id="region-table">
      <thead><tr>
        <th><button data-sort="name">Region</button></th>
        <th><button data-sort="capital">Regional capital</button></th>
        <th><button data-sort="population">Population</button></th>
        <th><button data-sort="area">Area (km²)</button></th>
      </tr></thead>
      <tbody>${REGIONS.map(
        (r) => `<tr><td>${r.name}</td><td>${r.capital}</td><td>${r.population.toLocaleString('en-GB')}</td><td>${r.area.toLocaleString('en-GB')}</td></tr>`,
      ).join('')}</tbody>
    </table>
    ${sourceLine('ANSO Regional Accounts and Population Register, 2025')}
  </section>`;
}

export function viewEconomy() {
  return `
  <section>
    <p class="eyebrow">Money</p>
    <h1>Economy</h1>
    <p class="lede">Aldermere's economy was worth $412 billion in 2025 and grew 2.6% in real
    terms. Services make up 71.2% of output; unemployment fell to 3.4%, its
    lowest in a decade, while inflation eased to 2.1%.</p>
    <div class="grid">
      <article class="card stat"><h3>GDP, 2025</h3><p class="big">$412bn</p><p class="delta">+2.6% real growth</p><p class="source">ANSO National Accounts, 2025</p></article>
      <article class="card stat"><h3>GDP per person</h3><p class="big">$79,000</p><p class="delta">+2.3% on 2024</p><p class="source">ANSO National Accounts, 2025</p></article>
      <article class="card stat"><h3>Unemployment</h3><p class="big">3.4%</p><p class="delta">−0.2 pts on 2024</p><p class="source">ANSO Labour Force Survey, 2025</p></article>
      <article class="card stat"><h3>Inflation</h3><p class="big">2.1%</p><p class="delta">−0.5 pts on 2024</p><p class="source">ANSO Consumer Price Index, 2025</p></article>
    </div>
  </section>
  <section class="card">
    <h2>Choose a series</h2>
    <div class="tabs" role="tablist" aria-label="Economic series">
      <button role="tab" data-series="gdp" aria-selected="true">GDP</button>
      <button role="tab" data-series="unemployment" aria-selected="false">Unemployment</button>
      <button role="tab" data-series="inflation" aria-selected="false">Inflation</button>
    </div>
    <p class="chart-note" id="series-note">GDP in current prices, billion US dollars, 2015–2025.</p>
    <canvas id="chart-economy" aria-label="Chart of the selected economic series" role="img"></canvas>
    ${sourceLine('ANSO National Accounts, Labour Force Survey and Consumer Price Index, 2025')}
  </section>
  <section class="two-col">
    <article class="card">
      <h2>GDP by sector, 2025</h2>
      <canvas id="chart-sectors-eco" aria-label="Donut chart of GDP by sector" role="img"></canvas>
      ${legend(SECTORS)}
      ${sourceLine('ANSO National Accounts, 2025')}
    </article>
    <article class="card">
      <h2>Trade, 2025</h2>
      <ul class="indicator-list">${indicatorList([
        { label: 'Exports of goods and services', value: '$168bn', note: '40.8% of GDP' },
        { label: 'Imports of goods and services', value: '$159bn', note: '38.6% of GDP' },
        { label: 'Trade balance', value: '+$9bn', note: 'Surplus for the fourth year running' },
        { label: 'Largest export partner', value: 'Nordhavn, 18%', note: 'Machinery and fish products' },
      ])}</ul>
      ${sourceLine('ANSO Balance of Payments, 2025')}
    </article>
  </section>`;
}

export function viewHealth() {
  return `
  <section>
    <p class="eyebrow">Wellbeing</p>
    <h1>Health</h1>
    <p class="lede">People in Aldermere live 82.4 years on average. Infant mortality is
    2.8 per 1,000 live births, and the country spends 9.8% of GDP on health.</p>
    <ul class="indicator-list">${indicatorList(HEALTH)}</ul>
    ${sourceLine('Ministry of Health / ANSO Health Statistics, 2025')}
  </section>
  <section class="card">
    <h2>Life expectancy and infant mortality</h2>
    <p>Life expectancy has risen 1.9 years since 2015, and infant mortality has
    fallen by a third over the same period. Smoking among adults fell from
    16.8% in 2015 to 11.4% in 2025.</p>
    <p><strong>What this means:</strong> a child born in Aldermere in 2025 can expect
    to live to 82.4 — 84.1 for girls, 80.6 for boys.</p>
    ${sourceLine('ANSO Vital Statistics, 2025')}
  </section>`;
}

export function viewEducation() {
  return `
  <section>
    <p class="eyebrow">Learning</p>
    <h1>Education</h1>
    <p class="lede">99.2% of adults in Aldermere can read and write, and 54.1% of
    25–34-year-olds hold a tertiary degree. The country spends 5.6% of GDP
    on education.</p>
    <ul class="indicator-list">${indicatorList(EDUCATION)}</ul>
    ${sourceLine('Ministry of Education / ANSO Education Statistics, 2025')}
  </section>
  <section class="card">
    <h2>Schooling in Aldermere</h2>
    <p>Compulsory schooling runs from age 6 to 16. Upper secondary completion
    reached 91.3% in 2025, and the average adult has 13.8 years of schooling.
    Primary classes average 12.4 pupils per teacher.</p>
    <p><strong>What this means:</strong> nine in ten young people finish upper
    secondary school, and more than half of young adults hold a degree.</p>
    ${sourceLine('ANSO Education Statistics, 2025')}
  </section>`;
}

export function viewEnvironment() {
  return `
  <section>
    <p class="eyebrow">Nature</p>
    <h1>Environment</h1>
    <p class="lede">68.4% of Aldermere's electricity came from renewables in 2025, and CO2
    per person has fallen 27% since 2015. Over half the country is forest,
    and 22.4% of land is protected.</p>
    <ul class="indicator-list">${indicatorList(ENVIRONMENT)}</ul>
    ${sourceLine('Aldermere Energy Authority / ANSO Environment, 2025')}
  </section>
  <section class="two-col">
    <article class="card">
      <h2>Electricity mix, 2025</h2>
      <canvas id="chart-energy" aria-label="Donut chart of electricity generation: hydro 34 percent, wind 22 percent, fossil fuels 28 percent, geothermal 8 percent, solar 4 percent, other 4 percent" role="img"></canvas>
      ${legend(ENERGY_MIX)}
      ${sourceLine('Aldermere Energy Authority, Energy Balance 2025')}
    </article>
    <article class="card">
      <h2>CO2 per person, 2015–2025</h2>
      <p class="chart-note">Tonnes of CO2 per person per year.</p>
      <canvas id="chart-co2" aria-label="Line chart of CO2 per person falling from 5.6 tonnes in 2015 to 4.1 tonnes in 2025" role="img"></canvas>
      ${sourceLine('Aldermere Energy Authority, 2025')}
    </article>
  </section>`;
}

export function viewRegions() {
  return `
  <section>
    <p class="eyebrow">Places</p>
    <h1>Regions</h1>
    <p class="lede">Aldermere has six regions. The Capital Region holds 28.5% of the people
    and 38.3% of GDP; the High Isles are the most rural, with 4.6%
    unemployment. Use the filter to show only regions above a size, and sort
    the table by any column.</p>
    <label class="filter">Show regions with at least
      <select id="region-filter">
        <option value="0">any population</option>
        <option value="500">500,000 people</option>
        <option value="800">800,000 people</option>
        <option value="1000">1,000,000 people</option>
      </select>
    </label>
  </section>
  <section class="card">
    <h2>Population by region, 2025</h2>
    <canvas id="chart-regions" aria-label="Bar chart of population by region" role="img"></canvas>
    ${sourceLine('ANSO Population Register, 2025')}
  </section>
  <section>
    <h2>Regional table, 2025</h2>
    <table class="data-table" id="region-table">
      <thead><tr>
        <th><button data-sort="name">Region</button></th>
        <th><button data-sort="capital">Regional capital</button></th>
        <th><button data-sort="population">Population (000s)</button></th>
        <th><button data-sort="gdp">GDP ($bn)</button></th>
        <th><button data-sort="unemployment">Unemployment</button></th>
      </tr></thead>
      <tbody>${REGIONS.map(
        (r) => `<tr><td>${r.name}</td><td>${r.capital}</td><td>${r.population.toLocaleString('en-GB')}</td><td>${r.gdp}</td><td>${r.unemployment.toFixed(1)}%</td></tr>`,
      ).join('')}</tbody>
    </table>
    ${sourceLine('ANSO Regional Accounts and Population Register, 2025')}
  </section>`;
}

export function viewAbout() {
  return `
  <section>
    <p class="eyebrow">About this site</p>
    <h1>About the statistics</h1>
    <p class="lede">This site presents the official statistics of the fictional Republic of
    Aldermere. The figures are invented for this site; the offices named are
    fictional. The site is a demonstration of how national statistics can be
    presented clearly on the web.</p>
  </section>
  <section class="card">
    <h2>How the figures are made</h2>
    <ul class="about-list">
      <li><strong>Population</strong> — from the ANSO Population Register, updated from births, deaths and migration records each January.</li>
      <li><strong>Economy</strong> — from the ANSO National Accounts, compiled to the System of National Accounts 2008.</li>
      <li><strong>Health and education</strong> — from the ministries' administrative records, checked against the ANSO census.</li>
      <li><strong>Environment</strong> — from the Aldermere Energy Authority's energy balance and the national forest inventory.</li>
    </ul>
    <h2>Country facts</h2>
    <ul class="about-list">
      <li><strong>Full name:</strong> ${COUNTRY.fullName}</li>
      <li><strong>Capital:</strong> ${COUNTRY.capital}</li>
      <li><strong>Area:</strong> ${COUNTRY.areaKm2.toLocaleString('en-GB')} km²</li>
      <li><strong>Currency:</strong> ${COUNTRY.currency}</li>
      <li><strong>Languages:</strong> ${COUNTRY.language}</li>
      <li><strong>Publisher:</strong> ${COUNTRY.office}</li>
    </ul>
    <h2>Using the figures</h2>
    <p>Every figure on this site names its source and year. Figures may be quoted
    with their source. The site works offline: every page, chart and figure is
    stored in its own files and nothing is fetched from the network.</p>
  </section>`;
}
