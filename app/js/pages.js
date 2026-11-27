// pages.js — one render function per hash route. Each page is built
// from the figures in data.js and the charts in charts.js.

import { META, KPI, GDP_GROWTH, POPULATION, POVERTY, UNEMPLOYMENT, AGE_STRUCTURE, GDP_SECTORS, EXPORT_PRODUCTS, EXPORT_PARTNERS, PROVINCES, HDI_COMPONENTS, RELEASES, TRADE, SOURCES } from './data.js';
import { barChart, lineChart, hbarChart, donut } from './charts.js';

function kpiCard(k) {
  return `<a class="kpi" href="#/${k.page}"><span class="kpi-label">${k.label}</span>`
    + `<span class="kpi-value">${k.value}</span><span class="kpi-sub">${k.sub}</span>`
    + `<span class="kpi-delta">${k.delta}</span><span class="kpi-source">Sumber: ${k.source}</span></a>`;
}

function sectionHead(title, intro) {
  return `<div class="section-head"><h2>${title}</h2><p>${intro}</p></div>`;
}

function sourceNote(text) {
  return `<p class="source-note">Sumber: ${text}</p>`;
}

function releaseList() {
  return '<ul class="releases">' + RELEASES.map((r) =>
    `<li><span class="release-date">${r.date}</span><span class="release-title">${r.title}</span><span class="release-source">${r.source}</span></li>`).join('') + '</ul>';
}

export function renderHome() {
  const growth = GDP_GROWTH.map((d) => ({ label: String(d.year), value: d.value }));
  const pop = POPULATION.map((d) => ({ label: String(d.year), value: d.value }));
  const topProv = PROVINCES.slice(0, 5).map((p) => ({ label: p.name, value: p.pop }));
  return `
  <section class="hero">
    <p class="hero-kicker">Portal Statistik Nasional &middot; Data 2024</p>
    <h1>Indonesia dalam angka</h1>
    <p class="hero-lede">Penduduk, ekonomi, pekerjaan, dan kesejahteraan 283,5 juta jiwa — dikumpulkan dari
    publikasi resmi BPS, Bank Dunia, dan PBB, disajikan agar mudah dibaca di layar apa pun.</p>
    <div class="hero-facts">
      <span><strong>${META.provinces}</strong> provinsi</span>
      <span><strong>${META.islands.toLocaleString('id-ID')}</strong> pulau</span>
      <span><strong>${META.landAreaKm2.toLocaleString('id-ID')} km&sup2;</strong> luas daratan</span>
      <span>Ibu kota: <strong>${META.capital}</strong></span>
    </div>
  </section>

  <section aria-label="Angka utama">
    <div class="kpi-grid">${KPI.map(kpiCard).join('')}</div>
  </section>

  <div class="two-col">
    <section class="card">
      <h2>Pertumbuhan ekonomi</h2>
      <p class="card-sub">PDB harga konstan, % per tahun (BPS)</p>
      ${barChart(growth, { title: 'Pertumbuhan PDB 2020–2024' })}
      ${sourceNote('BPS, Berita Resmi Statistik 5 Februari 2025. Ekonomi tumbuh 5,03% pada 2024, melambat tipis dari 5,05% pada 2023.')}
    </section>
    <section class="card">
      <h2>Penduduk terus bertambah</h2>
      <p class="card-sub">Juta jiwa, pertengahan tahun (Bank Dunia / PBB)</p>
      ${lineChart(pop, { title: 'Penduduk Indonesia 2020–2024', unit: ' jt', decimals: 1 })}
      ${sourceNote('World Bank WDI dan UN World Population Prospects 2024. Indonesia adalah negara berpenduduk terbesar ke-4 di dunia.')}
    </section>
  </div>

  <section class="card">
    <h2>Provinsi terpadat</h2>
    <p class="card-sub">Lima provinsi berpenduduk terbesar, juta jiwa, estimasi 2024 (BPS)</p>
    ${hbarChart(topProv, { unit: ' jt', decimals: 1, max: 55 })}
    <p class="more-link"><a href="#/provinsi">Lihat 10 provinsi terbesar &rarr;</a></p>
  </section>

  <section class="card">
    <h2>Rilis resmi terbaru</h2>
    <p class="card-sub">Publikasi BPS yang menjadi dasar angka-angka di situs ini</p>
    ${releaseList()}
  </section>

  <section class="card about-strip">
    <h2>Apa itu NusaData?</h2>
    <p>NusaData adalah situs statistik independen tentang Indonesia. Semua angka di sini berasal dari
    publikasi resmi dan dicantumkan sumber serta tahunnya di setiap kartu dan grafik. Situs ini berjalan
    sepenuhnya luring dari berkas statis — tidak ada pelacak, tidak ada iklan, tidak ada data yang dikirim ke mana pun.</p>
    <p><a href="#/metode">Cara kami mengumpulkan data &rarr;</a></p>
  </section>`;
}

export function renderPenduduk() {
  const pop = POPULATION.map((d) => ({ label: String(d.year), value: d.value }));
  const age = AGE_STRUCTURE.map((a) => ({ label: a.group, value: a.value }));
  const rows = PROVINCES.map((p) =>
    `<tr><td>${p.name}</td><td class="num">${p.pop.toLocaleString('id-ID', { minimumFractionDigits: 1 })}</td><td class="num">${p.share.toLocaleString('id-ID', { minimumFractionDigits: 1 })}%</td><td class="num">${p.density.toLocaleString('id-ID')}</td></tr>`).join('');
  return `
  ${sectionHead('Penduduk', '283,5 juta jiwa pada 2024 — terbanyak ke-4 di dunia, tersebar di 38 provinsi dan lebih dari 17 ribu pulau.')}
  <section aria-label="Angka utama penduduk">
    <div class="kpi-grid">
      <div class="kpi"><span class="kpi-label">Populasi 2024</span><span class="kpi-value">283,5 jt</span><span class="kpi-sub">Bank Dunia / PBB</span><span class="kpi-delta">+0,8% per tahun</span><span class="kpi-source">Sumber: World Bank WDI</span></div>
      <div class="kpi"><span class="kpi-label">Kepadatan</span><span class="kpi-value">148,6/km&sup2;</span><span class="kpi-sub">penduduk per km&sup2; daratan</span><span class="kpi-delta">Jawa jauh lebih padat</span><span class="kpi-source">Sumber: World Bank WDI</span></div>
      <div class="kpi"><span class="kpi-label">Penduduk perkotaan</span><span class="kpi-value">58,8%</span><span class="kpi-sub">tinggal di kota, 2024</span><span class="kpi-delta">naik dari 57,9% (2023)</span><span class="kpi-source">Sumber: World Bank WDI</span></div>
      <div class="kpi"><span class="kpi-label">Angka kelahiran</span><span class="kpi-value">2,1</span><span class="kpi-sub">anak per perempuan, 2024</span><span class="kpi-delta">di sekitar angka pengganti</span><span class="kpi-source">Sumber: UN WPP 2024</span></div>
    </div>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Pertumbuhan penduduk</h2>
      <p class="card-sub">Juta jiwa, 2020–2024</p>
      ${lineChart(pop, { title: 'Penduduk 2020–2024', unit: ' jt', decimals: 1 })}
      ${sourceNote('World Bank WDI; UN World Population Prospects 2024.')}
    </section>
    <section class="card">
      <h2>Struktur umur</h2>
      <p class="card-sub">Persen penduduk menurut kelompok umur, 2024</p>
      <div class="donut-wrap">${donut(age)}<div class="donut-legend">${age.map((a, i) =>
        `<span><i style="background:${['#0e7a6b', '#c77d1a', '#2f6fb2'][i]}"></i>${a.group} — <strong>${a.value.toLocaleString('id-ID', { minimumFractionDigits: 1 })}%</strong></span>`).join('')}</div></div>
      <p>Indonesia masih menikmati bonus demografi: 68,1% penduduk berada pada usia produktif (15–64 tahun).</p>
      ${sourceNote('World Bank WDI, 2024.')}
    </section>
  </div>
  <section class="card">
    <h2>Sepuluh provinsi terbesar</h2>
    <p class="card-sub">Estimasi penduduk pertengahan 2024 (BPS). Jawa Barat, Jawa Timur, dan Jawa Tengah saja menampung 46% penduduk Indonesia.</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Provinsi</th><th class="num">Penduduk (juta)</th><th class="num">Pangsa</th><th class="num">Kepadatan (/km&sup2;)</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <p class="more-link"><a href="#/provinsi">Buka halaman provinsi — cari dan urutkan &rarr;</a></p>
  </section>`;
}

export function renderEkonomi() {
  const growth = GDP_GROWTH.map((d) => ({ label: String(d.year), value: d.value }));
  const sectors = GDP_SECTORS.map((s) => ({ label: s.sector, value: s.value }));
  const products = EXPORT_PRODUCTS.map((s) => ({ label: s.product, value: s.value }));
  const partners = EXPORT_PARTNERS.map((s) => ({ label: s.partner, value: s.value }));
  return `
  ${sectionHead('Ekonomi', 'PDB US$ 1,40 triliun pada 2024 — ekonomi terbesar di Asia Tenggara dan ke-16 di dunia, tumbuh 5,03% dalam setahun.')}
  <section aria-label="Angka utama ekonomi">
    <div class="kpi-grid">
      <div class="kpi"><span class="kpi-label">PDB nominal 2024</span><span class="kpi-value">US$ 1,40 T</span><span class="kpi-sub">Rp 22.139 triliun</span><span class="kpi-delta">peringkat 16 dunia</span><span class="kpi-source">Sumber: BPS / Bank Dunia</span></div>
      <div class="kpi"><span class="kpi-label">PDB per kapita</span><span class="kpi-value">US$ 4.925</span><span class="kpi-sub">Rp 78,6 juta</span><span class="kpi-delta">PPP: US$ 14.500</span><span class="kpi-source">Sumber: BPS / IMF</span></div>
      <div class="kpi"><span class="kpi-label">Ekspor barang 2024</span><span class="kpi-value">US$ 264,7 M</span><span class="kpi-sub">barang &amp; jasa: US$ 311,5 M</span><span class="kpi-delta">surplus barang US$ 31,0 M</span><span class="kpi-source">Sumber: BPS (kepabeanan)</span></div>
      <div class="kpi"><span class="kpi-label">Inflasi 2024</span><span class="kpi-value">1,57%</span><span class="kpi-sub">year-on-year, Desember 2024</span><span class="kpi-delta">di bawah sasaran 2,5% &plusmn; 1%</span><span class="kpi-source">Sumber: BPS</span></div>
    </div>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Pertumbuhan PDB</h2>
      <p class="card-sub">% per tahun, harga konstan (BPS)</p>
      <div class="chart-toggle" role="group" aria-label="Tampilan grafik">
        <button type="button" class="toggle-btn active" data-chart="growth">Pertumbuhan (%)</button>
        <button type="button" class="toggle-btn" data-chart="nominal">PDB nominal (US$ T)</button>
      </div>
      <div id="econ-chart">${barChart(growth, { title: 'Pertumbuhan PDB 2020–2024' })}</div>
      ${sourceNote('BPS, 5 Februari 2025. Kontraksi −2,07% pada 2020 adalah dampak pandemi; sejak 2022 pertumbuhan kembali di atas 5%.')}
    </section>
    <section class="card">
      <h2>Apa yang menopang PDB?</h2>
      <p class="card-sub">Pangsa sektor terhadap PDB, 2024 (BPS)</p>
      ${hbarChart(sectors, { unit: '%', decimals: 1, max: 40, color: '#2f6fb2' })}
      ${sourceNote('Industri pengolahan tetap menjadi penyumbang terbesar, diikuti perdagangan dan pertanian.')}
    </section>
  </div>
  <div class="two-col">
    <section class="card">
      <h2>Yang dijual ke dunia</h2>
      <p class="card-sub">Pangsa produk terhadap ekspor barang, 2024</p>
      ${hbarChart(products, { unit: '%', decimals: 1, max: 25, color: '#c77d1a' })}
      ${sourceNote('BPS / data kepabeanan. Bahan bakar mineral dan minyak sawit bersama-sama lebih dari 30% ekspor barang.')}
    </section>
    <section class="card">
      <h2>Ke mana barang dijual</h2>
      <p class="card-sub">Pangsa negara tujuan terhadap ekspor barang, 2024</p>
      ${hbarChart(partners, { unit: '%', decimals: 1, max: 25, color: '#0e7a6b' })}
      ${sourceNote('BPS / data kepabeanan. Tiongkok menyerap 22,5% ekspor barang Indonesia.')}
    </section>
  </div>
  <section class="card">
    <h2>Uang dan investasi</h2>
    <p>Investasi asing langsung (FDI) yang masuk pada 2024 tercatat US$ 24,2 miliar (Bank Dunia).
    Nilai tukar rata-rata rupiah sepanjang 2024 sekitar Rp 15.860 per dolar AS. PDB berdasarkan paritas daya beli
    (PPP) mencapai US$ 4,10 triliun — ukuran ekonomi yang sesungguhnya dirasakan rumah tangga, karena harga barang
    dan jasa di Indonesia lebih rendah daripada di negara maju.</p>
    ${sourceNote('Bank Dunia WDI; IMF World Economic Outlook; Bank Indonesia.')}
  </section>`;
}

export function renderSosial() {
  const pov = POVERTY.map((d) => ({ label: d.year, value: d.value }));
  const un = UNEMPLOYMENT.map((d) => ({ label: String(d.year), value: d.value }));
  const hdiRows = HDI_COMPONENTS.map((c) =>
    `<tr><td>${c.component}</td><td class="num"><strong>${c.value}</strong></td><td>${c.note}</td></tr>`).join('');
  return `
  ${sectionHead('Sosial &amp; kesejahteraan', 'Kemiskinan di titik terendah sepanjang sejarah pencatatan, pengangguran terendah dalam dua dekade, dan pembangunan manusia yang terus naik.')}
  <section aria-label="Angka utama sosial">
    <div class="kpi-grid">
      <div class="kpi"><span class="kpi-label">Kemiskinan</span><span class="kpi-value">8,57%</span><span class="kpi-sub">24,06 juta jiwa, Sep 2024</span><span class="kpi-delta">kota 6,66% · desa 11,34%</span><span class="kpi-source">Sumber: BPS, Jan 2025</span></div>
      <div class="kpi"><span class="kpi-label">Pengangguran</span><span class="kpi-value">4,91%</span><span class="kpi-sub">7,48 juta jiwa, Agu 2024</span><span class="kpi-delta">angkatan kerja 152,11 juta</span><span class="kpi-source">Sumber: BPS Sakernas</span></div>
      <div class="kpi"><span class="kpi-label">Harapan hidup</span><span class="kpi-value">74,15 thn</span><span class="kpi-sub">saat lahir, 2024</span><span class="kpi-delta">naik 0,22 tahun dari 2023</span><span class="kpi-source">Sumber: BPS (IPM 2024)</span></div>
      <div class="kpi"><span class="kpi-label">Pengguna internet</span><span class="kpi-value">221,6 jt</span><span class="kpi-sub">79,5% penduduk, 2024</span><span class="kpi-delta">survei APJII</span><span class="kpi-source">Sumber: APJII 2024</span></div>
    </div>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Kemiskinan terus turun</h2>
      <p class="card-sub">% penduduk miskin (BPS, Survei Sosial Ekonomi Nasional)</p>
      ${lineChart(pov, { title: 'Tingkat kemiskinan 2021–2024', unit: '%', decimals: 2, color: '#b3402e' })}
      ${sourceNote('BPS, 15 Januari 2025. Garis kemiskinan September 2024: Rp 595.242 per kapita per bulan.')}
    </section>
    <section class="card">
      <h2>Pengangguran terendah dalam 20 tahun</h2>
      <p class="card-sub">Tingkat pengangguran terbuka, Agustus tiap tahun (BPS Sakernas)</p>
      ${barChart(un, { title: 'Pengangguran terbuka 2020–2024', color: '#2f6fb2' })}
      ${sourceNote('BPS Sakernas. Puncak 11,24% pada 2005; lonjakan 2020 (7,07%) adalah dampak pandemi.')}
    </section>
  </div>
  <section class="card">
    <h2>Komponen Indeks Pembangunan Manusia 2024</h2>
    <p class="card-sub">IPM Indonesia 75,02 — kategori tinggi, naik 0,63 poin dari 74,39 pada 2023 (BPS)</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Dimensi</th><th class="num">Capaian 2024</th><th>Perubahan</th></tr></thead>
      <tbody>${hdiRows}</tbody>
    </table></div>
    <p>Selama 2020–2024 IPM Indonesia naik rata-rata 0,75% per tahun. Provinsi dengan IPM tertinggi adalah
    DKI Jakarta, sementara Papua Pegunungan tercatat terendah — kesenjangan antarwilayah masih menjadi pekerjaan rumah terbesar.</p>
    ${sourceNote('BPS, Berita Resmi Statistik No. 85/11/Th. XXVII, 15 November 2024.')}
  </section>`;
}

export function renderProvinsi() {
  const top = PROVINCES.slice(0, 6).map((p) => ({ label: p.name, value: p.pop }));
  const rows = PROVINCES.map((p) =>
    `<tr data-name="${p.name.toLowerCase()}"><td>${p.name}</td><td class="num" data-sort="${p.pop}">${p.pop.toLocaleString('id-ID', { minimumFractionDigits: 1 })}</td><td class="num" data-sort="${p.share}">${p.share.toLocaleString('id-ID', { minimumFractionDigits: 1 })}%</td><td class="num" data-sort="${p.density}">${p.density.toLocaleString('id-ID')}</td></tr>`).join('');
  return `
  ${sectionHead('Provinsi', 'Sepuluh provinsi terbesar menampung 72% penduduk Indonesia. Cari, lalu klik judul kolom untuk mengurutkan.')}
  <section class="card">
    <div class="toolbar">
      <label class="search-label" for="prov-search">Cari provinsi</label>
      <input id="prov-search" type="search" placeholder="Ketik nama provinsi…" autocomplete="off">
      <span class="count" id="prov-count">${PROVINCES.length} provinsi ditampilkan</span>
    </div>
    <div class="table-wrap"><table id="prov-table">
      <thead><tr>
        <th><button type="button" class="sort-btn" data-key="0">Provinsi</button></th>
        <th class="num"><button type="button" class="sort-btn" data-key="1">Penduduk (juta)</button></th>
        <th class="num"><button type="button" class="sort-btn" data-key="2">Pangsa</button></th>
        <th class="num"><button type="button" class="sort-btn" data-key="3">Kepadatan (/km&sup2;)</button></th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    ${sourceNote('Estimasi penduduk pertengahan 2024, BPS. Kepadatan dihitung terhadap luas daratan provinsi.')}
  </section>
  <section class="card">
    <h2>Enam provinsi terbesar</h2>
    <p class="card-sub">Juta jiwa, 2024</p>
    ${hbarChart(top, { unit: ' jt', decimals: 1, max: 55 })}
    <p>Tiga provinsi di Pulau Jawa — Jawa Barat, Jawa Timur, dan Jawa Tengah — menampung hampir separuh
    penduduk Indonesia di atas lahan kurang dari 7% luas negara. DKI Jakarta, dengan 10,7 juta jiwa di lahan
    664 km&sup2;, adalah provinsi terpadat: 16.135 jiwa per km&sup2;.</p>
  </section>`;
}

export function renderMetode() {
  const rows = SOURCES.map((s) =>
    `<tr><td><strong>${s.name}</strong><br>${s.detail}</td><td>${s.role}</td></tr>`).join('');
  return `
  ${sectionHead('Metode &amp; sumber', 'Setiap angka di situs ini bisa dilacak ke publikasi aslinya. Berikut definisi, sumber, dan cara mengunduh datanya.')}
  <section class="card">
    <h2>Sumber data</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Sumber</th><th>Peran</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
  </section>
  <section class="card">
    <h2>Definisi yang dipakai</h2>
    <ul class="defs">
      <li><strong>Kemiskinan</strong> — penduduk dengan pengeluaran per kapita per bulan di bawah garis kemiskinan (Rp 595.242 pada September 2024). Diukur BPS lewat Survei Sosial Ekonomi Nasional.</li>
      <li><strong>Pengangguran terbuka</strong> — angkatan kerja yang tidak bekerja dan sedang mencari pekerjaan, bersiap usaha, atau sudah diterima tapi belum mulai bekerja (Sakernas, Agustus).</li>
      <li><strong>IPM</strong> — gabungan harapan hidup, pendidikan (harapan dan rata-rata lama sekolah), dan pengeluaran riil per kapita yang disesuaikan. Skala 0–100; di atas 70 berarti kategori tinggi.</li>
      <li><strong>PDB</strong> — nilai seluruh barang dan jasa akhir yang dihasilkan dalam setahun. Pertumbuhan memakai harga konstan 2010; PDB per kapita memakai harga berlaku.</li>
      <li><strong>Ekspor barang</strong> — angka kepabeanan (customs); berbeda dengan ekspor barang dan jasa dalam neraca pembayaran yang lebih besar karena mencakup jasa.</li>
    </ul>
  </section>
  <section class="card">
    <h2>Unduh datanya</h2>
    <p>Semua indikator utama situs ini tersedia sebagai CSV — satu baris per indikator, lengkap dengan sumber dan tahun.
    Berkas dibuat di peramban Anda dari data yang sama dengan yang ditampilkan di halaman ini.</p>
    <p><button type="button" class="btn" id="csv-btn">Unduh indikator-utama.csv</button>
    <span class="csv-status" id="csv-status" role="status"></span></p>
    <p class="fine-print">Tahun acuan: 2024 kecuali dinyatakan lain. Angka dibulatkan seperti pada publikasi sumbernya;
    penjumlahan komponen dapat berbeda satu desimal karena pembulatan. Situs ini bukan publikasi resmi BPS.</p>
  </section>`;
}

export const PAGES = {
  '': { title: 'Beranda', render: renderHome },
  penduduk: { title: 'Penduduk', render: renderPenduduk },
  ekonomi: { title: 'Ekonomi', render: renderEkonomi },
  sosial: { title: 'Sosial', render: renderSosial },
  provinsi: { title: 'Provinsi', render: renderProvinsi },
  metode: { title: 'Metode & Sumber', render: renderMetode },
};

export { TRADE };
