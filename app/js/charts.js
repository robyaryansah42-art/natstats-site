// charts.js — small SVG chart builders. No library, no network.
// Every chart is drawn from the numbers in data.js and returns an
// inline SVG string, so the page works fully offline.

const INK = '#0f2a43';
const MUTED = '#5b6b7a';
const GRID = '#dbe4ec';
const TEAL = '#0e7a6b';
const AMBER = '#c77d1a';
const RED = '#b3402e';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

function fmt(v, decimals) {
  return v.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

// Round gridline steps to 1, 2, 2.5 or 5 times a power of ten, so axis
// labels read as clean numbers (0, 2, 4, 6 — never 1,48 or 3,40).
function niceTicks(lo, hi, count) {
  const raw = (hi - lo) / (count - 1) || 1;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag;
  const start = Math.floor(lo / step) * step;
  const end = Math.ceil(hi / step) * step;
  const ticks = [];
  for (let v = start; v <= end + step * 0.001; v += step) ticks.push(Number(v.toFixed(10)));
  return ticks;
}

// Vertical bar chart. data: [{label, value}], unit shown on the y axis.
export function barChart(data, opts) {
  const o = Object.assign({ width: 640, height: 300, unit: '%', decimals: 2, color: TEAL, baseline: true }, opts);
  const padL = 46, padR = 10, padT = 14, padB = 30;
  const w = o.width, h = o.height;
  const iw = w - padL - padR, ih = h - padT - padB;
  const ticks = niceTicks(Math.min(0, ...data.map((d) => d.value)), Math.max(...data.map((d) => d.value)), 5);
  const lo = ticks[0];
  const hi = ticks[ticks.length - 1];
  const span = hi - lo || 1;
  const y = (v) => padT + ih - ((v - lo) / span) * ih;
  const bw = Math.min(56, (iw / data.length) * 0.62);
  const step = iw / data.length;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.title || 'Grafik batang')}">`;
  for (const gv of ticks) {
    s += `<line x1="${padL}" y1="${y(gv)}" x2="${w - padR}" y2="${y(gv)}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${y(gv) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(gv, o.decimals)}${o.unit}</text>`;
  }
  if (o.baseline && lo < 0) {
    s += `<line x1="${padL}" y1="${y(0)}" x2="${w - padR}" y2="${y(0)}" stroke="${INK}" stroke-width="1.2"/>`;
  }
  data.forEach((d, i) => {
    const cx = padL + step * i + step / 2;
    const top = y(Math.max(d.value, 0));
    const bot = y(Math.min(d.value, 0));
    const col = d.value < 0 ? RED : o.color;
    s += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw}" height="${Math.max(1, bot - top).toFixed(1)}" rx="3" fill="${col}"><title>${esc(d.label)}: ${fmt(d.value, o.decimals)}${o.unit}</title></rect>`;
    const labelY = d.value < 0 ? (bot + 16).toFixed(1) : (top - 6).toFixed(1);
    s += `<text x="${cx}" y="${labelY}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${fmt(d.value, o.decimals)}</text>`;
    s += `<text x="${cx}" y="${h - 10}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(d.label)}</text>`;
  });
  return s + '</svg>';
}

// Line chart with dots and value labels.
export function lineChart(data, opts) {
  const o = Object.assign({ width: 640, height: 300, unit: '', decimals: 1, color: TEAL }, opts);
  const padL = 52, padR = 16, padT = 20, padB = 30;
  const w = o.width, h = o.height;
  const iw = w - padL - padR, ih = h - padT - padB;
  const vals = data.map((d) => d.value);
  const lo = Math.min(...vals), hi = Math.max(...vals);
  const span = hi - lo || 1;
  const pad = span * 0.15;
  const y = (v) => padT + ih - ((v - (lo - pad)) / (span + 2 * pad)) * ih;
  const x = (i) => padL + (i / (data.length - 1)) * iw;
  const pts = data.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(o.title || 'Grafik garis')}">`;
  for (const gv of niceTicks(lo, hi, 4)) {
    s += `<line x1="${padL}" y1="${y(gv)}" x2="${w - padR}" y2="${y(gv)}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${y(gv) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(gv, o.decimals)}${o.unit}</text>`;
  }
  s += `<polyline points="${pts}" fill="none" stroke="${o.color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  data.forEach((d, i) => {
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(d.value).toFixed(1)}" r="5" fill="#ffffff" stroke="${o.color}" stroke-width="2.5"><title>${esc(d.label)}: ${fmt(d.value, o.decimals)}${o.unit}</title></circle>`;
    s += `<text x="${x(i).toFixed(1)}" y="${(y(d.value) - 11).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${fmt(d.value, o.decimals)}</text>`;
    s += `<text x="${x(i).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(d.label)}</text>`;
  });
  return s + '</svg>';
}

// Horizontal bar list. data: [{label, value}], unit '%'.
export function hbarChart(data, opts) {
  const o = Object.assign({ unit: '%', decimals: 1, color: TEAL, max: null }, opts);
  const max = o.max || niceMax(Math.max(...data.map((d) => d.value)));
  let s = '<div class="hbars" role="list">';
  for (const d of data) {
    const pct = Math.max(0, Math.min(100, (d.value / max) * 100));
    s += `<div class="hbar" role="listitem"><div class="hbar-label">${esc(d.label)}</div>`
      + `<div class="hbar-track"><div class="hbar-fill" style="width:${pct.toFixed(1)}%;background:${o.color}"></div></div>`
      + `<div class="hbar-value">${fmt(d.value, o.decimals)}${o.unit}</div></div>`;
  }
  return s + '</div>';
}

// Donut of parts that sum to 100.
export function donut(parts, opts) {
  const o = Object.assign({ size: 220, colors: [TEAL, AMBER, '#2f6fb2'] }, opts);
  const r = 82, cx = o.size / 2, cy = o.size / 2;
  const C = 2 * Math.PI * r;
  let offset = 0;
  let s = `<svg viewBox="0 0 ${o.size} ${o.size}" class="donut" role="img" aria-label="Diagram lingkaran">`;
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e8eef3" stroke-width="34"/>`;
  parts.forEach((p, i) => {
    const len = (p.value / 100) * C;
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${o.colors[i % o.colors.length]}" stroke-width="34" stroke-dasharray="${len.toFixed(1)} ${(C - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"><title>${esc(p.label)}: ${fmt(p.value, 1)}%</title></circle>`;
    offset += len;
  });
  s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="800" fill="${INK}">${fmt(parts[0].value, 1)}%</text>`;
  s += `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(parts[0].label)}</text></svg>`;
  return s;
}
