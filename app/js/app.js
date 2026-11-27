// app.js — router and page behaviour for NusaData.
// Hash routes: #/ , #/penduduk, #/ekonomi, #/sosial, #/provinsi, #/metode.
// Everything runs offline; no request leaves the browser.

import { PAGES } from './pages.js';
import { KPI, GDP_GROWTH } from './data.js';
import { barChart } from './charts.js';

const NAV = [
  ['#/', 'Beranda'], ['#/penduduk', 'Penduduk'], ['#/ekonomi', 'Ekonomi'],
  ['#/sosial', 'Sosial'], ['#/provinsi', 'Provinsi'], ['#/metode', 'Metode & Sumber'],
];

const NOMINAL_GDP = [
  { year: 2020, value: 1.06 }, { year: 2021, value: 1.19 },
  { year: 2022, value: 1.32 }, { year: 2023, value: 1.37 },
  { year: 2024, value: 1.40 },
];

function route() {
  const key = location.hash.replace(/^#\/?/, '').split('/')[0];
  return Object.prototype.hasOwnProperty.call(PAGES, key) ? key : '';
}

function renderNav(active) {
  const nav = document.getElementById('main-nav');
  nav.innerHTML = NAV.map(([href, label]) => {
    const k = href.replace(/^#\/?/, '');
    const on = k === active ? ' aria-current="page"' : '';
    return `<a href="${href}"${on}>${label}</a>`;
  }).join('');
}

function render() {
  const key = route();
  const page = PAGES[key];
  renderNav(key);
  const main = document.getElementById('page');
  main.innerHTML = page.render();
  document.title = key === '' ? 'NusaData — Statistik Indonesia' : `NusaData — ${page.title} · Statistik Indonesia`;
  window.scrollTo(0, 0);
  bindPage(key);
}

function bindPage(key) {
  if (key === 'ekonomi') bindEconToggle();
  if (key === 'provinsi') bindProvinceTable();
  if (key === 'metode') bindCsvButton();
}

// Economy page: switch the growth chart between % growth and nominal GDP.
function bindEconToggle() {
  const chart = document.getElementById('econ-chart');
  if (!chart) return;
  const buttons = document.querySelectorAll('.toggle-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (btn.dataset.chart === 'nominal') {
        chart.innerHTML = barChart(
          NOMINAL_GDP.map((d) => ({ label: String(d.year), value: d.value })),
          { title: 'PDB nominal 2020–2024', unit: ' T', decimals: 2, color: '#2f6fb2' },
        );
      } else {
        chart.innerHTML = barChart(
          GDP_GROWTH.map((d) => ({ label: String(d.year), value: d.value })),
          { title: 'Pertumbuhan PDB 2020–2024' },
        );
      }
    });
  });
}

// Provinces page: live filter and column sorting.
function bindProvinceTable() {
  const input = document.getElementById('prov-search');
  const table = document.getElementById('prov-table');
  const count = document.getElementById('prov-count');
  if (!input || !table) return;
  const rows = Array.from(table.querySelectorAll('tbody tr'));
  const total = rows.length;
  function applyFilter() {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    rows.forEach((r) => {
      const hit = r.dataset.name.includes(q);
      r.style.display = hit ? '' : 'none';
      if (hit) shown += 1;
    });
    count.textContent = q
      ? `${shown} dari ${total} provinsi cocok dengan “${input.value.trim()}”`
      : `${total} provinsi ditampilkan`;
  }
  input.addEventListener('input', applyFilter);
  let sortKey = -1, sortAsc = true;
  table.querySelectorAll('.sort-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = Number(btn.dataset.key);
      sortAsc = k === sortKey ? !sortAsc : true;
      sortKey = k;
      const body = table.querySelector('tbody');
      const visible = rows.slice().sort((a, b) => {
        const av = a.cells[k].dataset.sort !== undefined ? Number(a.cells[k].dataset.sort) : a.cells[k].textContent;
        const bv = b.cells[k].dataset.sort !== undefined ? Number(b.cells[k].dataset.sort) : b.cells[k].textContent;
        if (av < bv) return sortAsc ? -1 : 1;
        if (av > bv) return sortAsc ? 1 : -1;
        return 0;
      });
      visible.forEach((r) => body.appendChild(r));
      table.querySelectorAll('.sort-btn').forEach((b) => b.classList.remove('sorted-asc', 'sorted-desc'));
      btn.classList.add(sortAsc ? 'sorted-asc' : 'sorted-desc');
    });
  });
}

// Methods page: build the indicators CSV in the browser and download it.
function bindCsvButton() {
  const btn = document.getElementById('csv-btn');
  const status = document.getElementById('csv-status');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const head = 'indikator,nilai,tahun,sumber\n';
    const lines = KPI.map((k) => {
      const cell = (s) => `"${String(s).replace(/"/g, '""')}"`;
      return [k.label, k.value, '2024', k.source].map(cell).join(',');
    });
    const csv = head + lines.join('\n') + '\n';
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'indikator-utama-indonesia.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = `Berkas dibuat: ${lines.length} indikator, ${(new Blob([csv]).size / 1024).toFixed(1)} KB.`;
  });
}

// Header search: jump to the page holding a matching indicator.
const SEARCH_INDEX = [
  ...KPI.map((k) => ({ term: `${k.label} ${k.value} ${k.sub}`, page: k.page, label: `${k.label} — ${k.value}` })),
  { term: 'ekspor impor perdagangan', page: 'ekonomi', label: 'Ekspor & impor — Ekonomi' },
  { term: 'pdb pertumbuhan sektor industri', page: 'ekonomi', label: 'PDB & sektor — Ekonomi' },
  { term: 'provinsi jawa barat jawa timur jakarta', page: 'provinsi', label: 'Provinsi terbesar — Provinsi' },
  { term: 'kemiskinan garis kemiskinan', page: 'sosial', label: 'Kemiskinan — Sosial' },
  { term: 'ipm pembangunan manusia harapan hidup sekolah', page: 'sosial', label: 'IPM — Sosial' },
  { term: 'internet pengguna digital apjii', page: 'sosial', label: 'Pengguna internet — Sosial' },
  { term: 'umur usia demografi bonus', page: 'penduduk', label: 'Struktur umur — Penduduk' },
  { term: 'metode sumber unduh csv definisi', page: 'metode', label: 'Metode & sumber — Unduh CSV' },
];

function bindSearch() {
  const input = document.getElementById('site-search');
  const box = document.getElementById('search-results');
  if (!input || !box) return;
  function close() { box.innerHTML = ''; box.hidden = true; }
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { close(); return; }
    const hits = SEARCH_INDEX.filter((h) => h.term.toLowerCase().includes(q)).slice(0, 6);
    if (!hits.length) {
      box.innerHTML = `<p class="search-empty">Tidak ada indikator yang cocok dengan “${input.value.trim()}”.</p>`;
      box.hidden = false;
      return;
    }
    box.innerHTML = hits.map((h) => `<a href="#/${h.page}">${h.label}</a>`).join('');
    box.hidden = false;
  });
  input.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); input.blur(); } });
  box.addEventListener('click', (e) => { if (e.target.tagName === 'A') { close(); input.value = ''; } });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrap')) close();
  });
}

window.addEventListener('hashchange', render);
bindSearch();
render();
