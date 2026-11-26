// NusaStat charts — small SVG chart builders with no dependencies.
// Each builder returns an SVG string: line charts with labelled axes,
// horizontal bars, and a donut with a legend. All text is real data.

const NS = "http://www.w3.org/2000/svg";
const INK = "#14324f";
const MUTED = "#5b6b7c";
const GRID = "#dfe6ec";
const ACCENT = "#0e7a6d";
const AMBER = "#d9821e";
const RED = "#b3402e";

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.floor(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.001; v += size) ticks.push(v);
  return ticks;
}

function fmtTick(v) {
  const r = Math.round(v * 100) / 100;
  return Number.isInteger(r) ? String(r) : r.toFixed(1);
}

// Line chart over a year series. opts: {width, height, color, decimals, zeroLine}
export function lineChart(series, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 300;
  const padL = 46, padR = 14, padT = 16, padB = 30;
  const years = series.years;
  const values = series.values;
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min > 0) min = Math.min(0, min);
  const pad = (max - min) * 0.08 || 1;
  min -= pad;
  max += pad;
  const ticks = niceTicks(min, max, 4);
  const x = (i) => padL + (i * (w - padL - padR)) / (years.length - 1);
  const y = (v) => padT + ((max - v) * (h - padT - padB)) / (max - min);
  const color = opts.color || ACCENT;
  const dec = opts.decimals ?? 1;

  let grid = "";
  for (const t of ticks) {
    grid += `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmtTick(t)}</text>`;
  }
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  let dots = "";
  values.forEach((v, i) => {
    dots += `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2"/>` +
      `<text x="${x(i)}" y="${y(v) - 9}" text-anchor="middle" font-size="11" font-weight="600" fill="${INK}">${v.toFixed(dec)}</text>`;
  });
  let labels = "";
  years.forEach((yr, i) => {
    if (i % 2 === 0 || i === years.length - 1) {
      labels += `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${yr}</text>`;
    }
  });
  const zero = min < 0 && max > 0
    ? `<line x1="${padL}" y1="${y(0)}" x2="${w - padR}" y2="${y(0)}" stroke="${RED}" stroke-width="1" stroke-dasharray="4 3"/>`
    : "";
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(series.title)} line chart" xmlns="${NS}">` +
    `<title>${esc(series.title)}</title>${grid}${zero}` +
    `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
    `${dots}${labels}</svg>`;
}

// Horizontal bar chart. rows: [{name, value, suffix}]
export function barChart(rows, opts = {}) {
  const w = opts.width || 640;
  const rowH = 34;
  const h = opts.height || rows.length * rowH + 34;
  const padL = 170, padR = 64, padT = 8;
  const max = Math.max(...rows.map((r) => r.value));
  const color = opts.color || ACCENT;
  const dec = opts.decimals ?? 1;
  let body = "";
  rows.forEach((r, i) => {
    const y = padT + i * rowH;
    const bw = ((w - padL - padR) * r.value) / max;
    body += `<text x="${padL - 10}" y="${y + 17}" text-anchor="end" font-size="13" fill="${INK}">${esc(r.name)}</text>` +
      `<rect x="${padL}" y="${y + 4}" width="${bw.toFixed(1)}" height="18" rx="3" fill="${i === 0 ? AMBER : color}"/>` +
      `<text x="${padL + bw + 8}" y="${y + 18}" font-size="12" font-weight="600" fill="${INK}">${r.value.toFixed(dec)}${r.suffix || ""}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Bar chart" xmlns="${NS}">${body}</svg>`;
}

// Donut chart with a legend. slices: [{name, share}]
export function donutChart(slices, opts = {}) {
  const size = opts.size || 300;
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r * 0.62;
  const colors = [ACCENT, "#2f6db3", AMBER, "#7a4fa3", "#b3402e"];
  let angle = -Math.PI / 2;
  let arcs = "";
  slices.forEach((s, i) => {
    const frac = s.share / 100;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const ix1 = cx + inner * Math.cos(a1), iy1 = cy + inner * Math.sin(a1);
    const ix0 = cx + inner * Math.cos(a0), iy0 = cy + inner * Math.sin(a0);
    arcs += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${ix1.toFixed(1)} ${iy1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${ix0.toFixed(1)} ${iy0.toFixed(1)} Z" fill="${colors[i % colors.length]}"/>`;
  });
  let legend = "";
  slices.forEach((s, i) => {
    legend += `<span class="legend-item"><i style="background:${colors[i % colors.length]}"></i>${esc(s.name)} — <b>${s.share}%</b></span>`;
  });
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Share chart" xmlns="${NS}">${arcs}` +
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="13" fill="${MUTED}">Total</text>` +
    `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="18" font-weight="700" fill="${INK}">100%</text></svg>` +
    `<div class="legend">${legend}</div></div>`;
}
