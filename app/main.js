// Router and controls for the Aldermere statistics site.
//
// Routes are hash paths: #/ (home), #/population, #/economy, #/health,
// #/education, #/environment, #/regions, #/about. After a view is mounted,
// its charts are drawn, then its controls are wired: the search box, the
// economy series tabs, the sortable tables and the region filter.
// A `?shot=<name>` query picks a scene for screenshots and sets
// window.__shotReady once the page has painted.

import { drawLineChart, drawBarChart, drawDonut, drawPyramid, drawRegionBars } from './charts.js';
import {
  POPULATION, AGE_GROUPS, GDP, UNEMPLOYMENT, INFLATION, SECTORS, ENERGY_MIX,
  CO2_PER_CAPITA, REGIONS, INDICATOR_INDEX,
} from './data.js';
import {
  viewHome, viewPopulation, viewEconomy, viewHealth, viewEducation,
  viewEnvironment, viewRegions, viewAbout,
} from './views.js';

const app = document.getElementById('app');
const navLinks = Array.from(document.querySelectorAll('.site-nav a'));

const ROUTES = {
  '/': { view: viewHome, draw: drawHome },
  '/population': { view: viewPopulation, draw: drawPopulation },
  '/economy': { view: viewEconomy, draw: drawEconomy },
  '/health': { view: viewHealth, draw: () => {} },
  '/education': { view: viewEducation, draw: () => {} },
  '/environment': { view: viewEnvironment, draw: drawEnvironment },
  '/regions': { view: viewRegions, draw: drawRegions },
  '/about': { view: viewAbout, draw: () => {} },
};

function route() {
  const path = (window.location.hash || '#/').slice(1) || '/';
  return ROUTES[path] || ROUTES['/'];
}

function render() {
  const current = route();
  app.innerHTML = current.view();
  const currentPath = (window.location.hash || '#/').slice(1) || '/';
  navLinks.forEach((a) => {
    const path = a.getAttribute('href').slice(1) || '/';
    a.setAttribute('aria-current', path === currentPath ? 'page' : 'false');
  });
  current.draw();
  wireSearch();
  wireSortableTables();
  window.scrollTo(0, 0);
  if (window.__shotReady !== true) window.__shotReady = true;
}

function byId(id) {
  return document.getElementById(id);
}

function drawHome() {
  drawLineChart(byId('chart-population'), POPULATION, 'k');
  drawDonut(byId('chart-sectors'), SECTORS);
}

function drawPopulation() {
  drawLineChart(byId('chart-population-full'), POPULATION, 'k');
  drawPyramid(byId('chart-pyramid'), AGE_GROUPS);
}

const SERIES = {
  gdp: { data: GDP, unit: '$bn', note: 'GDP in current prices, billion US dollars, 2015–2025.', draw: drawBarChart },
  unemployment: { data: UNEMPLOYMENT, unit: '%', note: 'Unemployment rate, % of the labour force, 2015–2025.', draw: drawLineChart },
  inflation: { data: INFLATION, unit: '%', note: 'Consumer price inflation, annual %, 2015–2025.', draw: drawLineChart },
};

function drawEconomy() {
  drawDonut(byId('chart-sectors-eco'), SECTORS);
  selectSeries('gdp');
  document.querySelectorAll('[data-series]').forEach((btn) => {
    btn.addEventListener('click', () => selectSeries(btn.dataset.series));
  });
}

function selectSeries(key) {
  const s = SERIES[key];
  document.querySelectorAll('[data-series]').forEach((btn) => {
    btn.setAttribute('aria-selected', String(btn.dataset.series === key));
  });
  byId('series-note').textContent = s.note;
  s.draw(byId('chart-economy'), s.data, s.unit);
}

function drawEnvironment() {
  drawDonut(byId('chart-energy'), ENERGY_MIX);
  drawLineChart(byId('chart-co2'), CO2_PER_CAPITA, 't');
}

function drawRegions() {
  drawRegionBars(byId('chart-regions'), [...REGIONS].sort((a, b) => b.population - a.population), (r) => r.population, (v) => v.toLocaleString('en-GB') + 'k');
  const filter = byId('region-filter');
  filter.addEventListener('change', () => {
    const min = Number(filter.value);
    document.querySelectorAll('#region-table tbody tr').forEach((row) => {
      const pop = Number(row.children[2].textContent.replace(/[^\d]/g, ''));
      row.style.display = pop >= min ? '' : 'none';
    });
  });
}

// Search: filters the indicator index as the visitor types, and shows the
// figure with a link to the page it lives on.
function wireSearch() {
  const form = byId('search-form');
  if (!form) return;
  const input = byId('search-input');
  const results = byId('search-results');
  const show = () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) {
      results.hidden = true;
      results.innerHTML = '';
      return;
    }
    const hits = INDICATOR_INDEX.filter((it) => it.name.toLowerCase().includes(q)).slice(0, 6);
    if (hits.length === 0) {
      results.hidden = false;
      results.innerHTML = '<li class="no-result">No indicator matches “' + input.value.trim() + '”. Try “population” or “inflation”.</li>';
      return;
    }
    results.hidden = false;
    results.innerHTML = hits
      .map((h) => `<li><a href="${h.page}">${h.name} — <strong>${h.figure}</strong></a></li>`)
      .join('');
  };
  input.addEventListener('input', show);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    show();
  });
}

// Sortable tables: clicking a column header sorts that table's rows.
function wireSortableTables() {
  document.querySelectorAll('.data-table').forEach((table) => {
    const body = table.querySelector('tbody');
    let direction = 1;
    table.querySelectorAll('th button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.sort;
        const col = Array.from(btn.closest('tr').children).indexOf(btn.closest('th'));
        const rows = Array.from(body.querySelectorAll('tr'));
        const numeric = key === 'population' || key === 'area' || key === 'gdp' || key === 'unemployment';
        rows.sort((a, b) => {
          const av = a.children[col].textContent.replace(/[^\d.,-]/g, '').replace(',', '.');
          const bv = b.children[col].textContent.replace(/[^\d.,-]/g, '').replace(',', '.');
          if (numeric) return (Number(av) - Number(bv)) * direction;
          return av.localeCompare(bv) * direction;
        });
        direction = -direction;
        rows.forEach((r) => body.appendChild(r));
      });
    });
  });
}

window.addEventListener('hashchange', render);

// Screenshot scenes: `?shot=home`, `?shot=economy`, `?shot=population`,
// `?shot=phone` open the site at the route a screenshot needs.
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot === 'economy') window.location.hash = '#/economy';
else if (shot === 'population') window.location.hash = '#/population';
else if (shot === 'regions') window.location.hash = '#/regions';
else if (shot === 'phone' || shot === 'home') window.location.hash = '#/';
if (shot) document.documentElement.classList.add('shot-' + shot);

render();
