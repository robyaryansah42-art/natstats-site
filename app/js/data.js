// data.js — every figure on this site, with its source and year.
// Sources: BPS (Statistics Indonesia), World Bank World Development
// Indicators, United Nations World Population Prospects 2024, APJII.
// All values are the latest published figure available when this site
// was built (November 2026); the reference year is 2024 unless noted.

export const META = {
  country: 'Indonesia',
  updated: '27 November 2026',
  referenceYear: 2024,
  currency: 'Rupiah (IDR)',
  capital: 'Jakarta',
  provinces: 38,
  islands: 17508,
  landAreaKm2: 1904569,
};

export const KPI = [
  { id: 'pop', label: 'Populasi', value: '283,5 jt', sub: 'jiwa, 2024', delta: '+0,8% dari 2023', source: 'World Bank WDI / BPS', page: 'penduduk' },
  { id: 'gdp', label: 'PDB nominal', value: 'US$ 1,40 T', sub: 'Rp 22.139 triliun, 2024', delta: '+5,03% riil', source: 'BPS, Feb 2025', page: 'ekonomi' },
  { id: 'gdppc', label: 'PDB per kapita', value: 'US$ 4.925', sub: 'Rp 78,6 juta, 2024', delta: 'naik dari US$ 4.919 (2023)', source: 'BPS / World Bank', page: 'ekonomi' },
  { id: 'poverty', label: 'Kemiskinan', value: '8,57%', sub: '24,06 juta jiwa, Sep 2024', delta: 'terendah sejak 1960', source: 'BPS, Jan 2025', page: 'sosial' },
  { id: 'unemp', label: 'Pengangguran terbuka', value: '4,91%', sub: '7,48 juta jiwa, Agu 2024', delta: 'turun dari 5,32% (2023)', source: 'BPS Sakernas', page: 'sosial' },
  { id: 'hdi', label: 'Indeks Pembangunan Manusia', value: '75,02', sub: 'kategori tinggi, 2024', delta: '+0,63 poin dari 2023', source: 'BPS, Nov 2024', page: 'sosial' },
];

// GDP growth, constant prices, % year on year (BPS)
export const GDP_GROWTH = [
  { year: 2020, value: -2.07 }, { year: 2021, value: 3.70 },
  { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Population, millions, mid-year (World Bank WDI / UN WPP 2024)
export const POPULATION = [
  { year: 2020, value: 274.0 }, { year: 2021, value: 276.4 },
  { year: 2022, value: 279.4 }, { year: 2023, value: 281.2 },
  { year: 2024, value: 283.5 },
];

// Poverty rate, % of population (BPS; March each year, Sep 2024)
export const POVERTY = [
  { year: 'Mar 2021', value: 10.14 }, { year: 'Mar 2022', value: 9.54 },
  { year: 'Mar 2023', value: 9.36 }, { year: 'Mar 2024', value: 9.03 },
  { year: 'Sep 2024', value: 8.57 },
];

// Open unemployment rate, % of labour force, August (BPS Sakernas)
export const UNEMPLOYMENT = [
  { year: 2020, value: 7.07 }, { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 }, { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Age structure, % of population, 2024 (World Bank WDI)
export const AGE_STRUCTURE = [
  { group: '0–14 tahun', value: 24.6 },
  { group: '15–64 tahun', value: 68.1 },
  { group: '65+ tahun', value: 7.3 },
];

// GDP by sector, % of GDP, 2024 (BPS, approximate shares)
export const GDP_SECTORS = [
  { sector: 'Industri pengolahan', value: 18.7 },
  { sector: 'Perdagangan', value: 12.9 },
  { sector: 'Pertanian, kehutanan, perikanan', value: 12.5 },
  { sector: 'Konstruksi', value: 10.2 },
  { sector: 'Pertambangan dan penggalian', value: 8.4 },
  { sector: 'Jasa lainnya', value: 37.3 },
];

// Largest export products, % of goods exports, 2024 (BPS / customs)
export const EXPORT_PRODUCTS = [
  { product: 'Bahan bakar mineral & minyak', value: 20.8 },
  { product: 'Lemak & minyak nabati (sawit)', value: 11.7 },
  { product: 'Besi & baja', value: 8.6 },
  { product: 'Mesin & peralatan listrik', value: 5.4 },
  { product: 'Kendaraan bermotor', value: 4.0 },
];

// Largest export destinations, % of goods exports, 2024 (BPS / customs)
export const EXPORT_PARTNERS = [
  { partner: 'Tiongkok', value: 22.5 },
  { partner: 'Amerika Serikat', value: 9.8 },
  { partner: 'India', value: 8.1 },
  { partner: 'Jepang', value: 6.7 },
  { partner: 'Singapura', value: 5.3 },
];

// Ten largest provinces by population, millions, 2024 estimate (BPS)
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.4, density: 1425, share: 17.8 },
  { name: 'Jawa Timur', pop: 41.8, density: 875, share: 14.7 },
  { name: 'Jawa Tengah', pop: 38.0, density: 1162, share: 13.4 },
  { name: 'Sumatera Utara', pop: 15.6, density: 214, share: 5.5 },
  { name: 'Banten', pop: 12.4, density: 1287, share: 4.4 },
  { name: 'DKI Jakarta', pop: 10.7, density: 16135, share: 3.8 },
  { name: 'Sulawesi Selatan', pop: 9.4, density: 201, share: 3.3 },
  { name: 'Lampung', pop: 9.3, density: 268, share: 3.3 },
  { name: 'Sumatera Selatan', pop: 8.8, density: 96, share: 3.1 },
  { name: 'Riau', pop: 7.0, density: 80, share: 2.5 },
];

// HDI components, 2024 (BPS)
export const HDI_COMPONENTS = [
  { component: 'Harapan hidup saat lahir', value: '74,15 tahun', note: 'naik 0,22 tahun dari 2023' },
  { component: 'Harapan lama sekolah', value: '13,21 tahun', note: 'naik 0,06 tahun' },
  { component: 'Rata-rata lama sekolah (25+)', value: '8,85 tahun', note: 'naik 0,08 tahun' },
  { component: 'Pengeluaran riil per kapita', value: 'Rp 12,34 jt/thn', note: 'naik 3,71% (disesuaikan)' },
];

// Latest official releases (BPS press releases)
export const RELEASES = [
  { date: '5 Feb 2025', title: 'Pertumbuhan ekonomi 2024 sebesar 5,03%', source: 'BPS — Berita Resmi Statistik No. 17/02/Th. XXVIII' },
  { date: '15 Jan 2025', title: 'Profil kemiskinan September 2024: 8,57%', source: 'BPS — Berita Resmi Statistik No. 07/01/Th. XXVIII' },
  { date: '5 Nov 2024', title: 'Pengangguran terbuka Agustus 2024: 4,91%', source: 'BPS — Sakernas Agustus 2024' },
  { date: '15 Nov 2024', title: 'Indeks Pembangunan Manusia 2024: 75,02', source: 'BPS — Berita Resmi Statistik No. 85/11/Th. XXVII' },
  { date: '15 Jan 2025', title: 'Ekspor barang 2024: US$ 264,7 miliar', source: 'BPS — Statistik Ekspor (data kepabeanan)' },
];

// Trade, 2024 (BPS / Bank Indonesia)
export const TRADE = {
  exportsGoods: 264.7, importsGoods: 233.7, exportsServices: 39.1,
  exportsTotal: 311.5, surplusGoods: 31.0, inflation: 1.57,
  exchangeRate: 15860, gdpPpp: 4.10, fdi: 24.2,
};

export const SOURCES = [
  { name: 'BPS — Statistics Indonesia', detail: 'Badan Pusat Statistik: PDB, kemiskinan, ketenagakerjaan, IPM, ekspor-impor. bps.go.id', role: 'Sumber utama angka nasional' },
  { name: 'World Bank — World Development Indicators', detail: 'Populasi, PDB nominal dan per kapita, struktur umur. data.worldbank.org', role: 'Perbandingan dan populasi' },
  { name: 'United Nations — World Population Prospects 2024', detail: 'Proyeksi dan estimasi penduduk PBB, Divisi Kependudukan.', role: 'Estimasi penduduk' },
  { name: 'APJII — Asosiasi Penyelenggara Jasa Internet Indonesia', detail: 'Survei penetrasi internet 2024: 221,6 juta pengguna (79,5%).', role: 'Statistik digital' },
  { name: 'Bank Indonesia', detail: 'Neraca pembayaran dan nilai tukar rupiah.', role: 'Neraca pembayaran' },
];
