// Canvas charts for the Aldermere statistics site. No library: each chart
// is drawn with the canvas 2D API, sized to its element, and redrawn when
// the page or the selected year changes.

const PALETTE = ['#0b5e7a', '#1f9d8a', '#e8a13d', '#c65d3a', '#6a4fa3', '#4a7fb5'];
const GRID = '#d9e2e8';
const INK = '#1c2b33';
const MUTED = '#5b6b75';

function setupCanvas(canvas, height) {
  const width = canvas.clientWidth || 640;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width, height };
}

function niceMax(max) {
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

// A line chart of a yearly series: [{year, value}]. `unit` is the axis label.
export function drawLineChart(canvas, series, unit) {
  const { ctx, width, height } = setupCanvas(canvas, 260);
  const pad = { left: 56, right: 16, top: 14, bottom: 30 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const values = series.map((p) => p.value);
  const maxVal = Math.max(...values);
  const minVal = Math.min(...values);
  const span = maxVal - minVal;
  // A zero baseline when the series spans most of its range; otherwise zoom
  // to the data so a slow climb (like population) is visible at all.
  const useZero = minVal <= 0 || span / Math.max(Math.abs(maxVal), 1) > 0.5;
  const min = useZero ? Math.min(0, minVal) : minVal - span * 0.15;
  const max = maxVal + span * 0.1;
  const x = (i) => pad.left + (i / (series.length - 1)) * plotW;
  const y = (v) => pad.top + plotH - ((v - min) / (max - min)) * plotH;

  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = MUTED;
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4;
    const gy = y(v);
    ctx.beginPath();
    ctx.moveTo(pad.left, gy);
    ctx.lineTo(width - pad.right, gy);
    ctx.stroke();
    ctx.textAlign = 'right';
    ctx.fillText(formatAxis(v, unit), pad.left - 8, gy + 4);
  }
  ctx.textAlign = 'center';
  series.forEach((p, i) => {
    if (i % 2 === 0 || i === series.length - 1) ctx.fillText(String(p.year), x(i), height - 8);
  });

  ctx.beginPath();
  series.forEach((p, i) => {
    if (i === 0) ctx.moveTo(x(i), y(p.value));
    else ctx.lineTo(x(i), y(p.value));
  });
  ctx.strokeStyle = PALETTE[0];
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.lineTo(x(series.length - 1), pad.top + plotH);
  ctx.lineTo(x(0), pad.top + plotH);
  ctx.closePath();
  ctx.fillStyle = 'rgba(11, 94, 122, 0.10)';
  ctx.fill();

  series.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(x(i), y(p.value), 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.strokeStyle = PALETTE[0];
    ctx.lineWidth = 2;
    ctx.stroke();
  });
  const last = series[series.length - 1];
  ctx.fillStyle = INK;
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(formatValue(last.value, unit), x(series.length - 1) - 52, y(last.value) - 12);
}

function formatAxis(v, unit) {
  if (unit === '%') return v.toFixed(1) + '%';
  if (unit === 't') return v.toFixed(1) + 't';
  if (unit === '$bn') return '$' + Math.round(v) + 'bn';
  return Math.round(v).toLocaleString('en-GB');
}

function formatValue(v, unit) {
  if (unit === '%') return v.toFixed(1) + '%';
  if (unit === 't') return v.toFixed(1) + ' t';
  if (unit === '$bn') return '$' + v + 'bn';
  return v.toLocaleString('en-GB');
}

// Vertical bars for a yearly series, with the value on top of each bar.
export function drawBarChart(canvas, series, unit) {
  const { ctx, width, height } = setupCanvas(canvas, 260);
  const pad = { left: 48, right: 12, top: 22, bottom: 30 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = niceMax(Math.max(...series.map((p) => p.value)) * 1.08);
  const slot = plotW / series.length;
  const barW = Math.min(34, slot * 0.62);

  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = MUTED;
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  for (let g = 0; g <= 4; g++) {
    const v = (max * g) / 4;
    const gy = pad.top + plotH - (v / max) * plotH;
    ctx.beginPath();
    ctx.moveTo(pad.left, gy);
    ctx.lineTo(width - pad.right, gy);
    ctx.stroke();
    ctx.textAlign = 'right';
    ctx.fillText(formatAxis(v, unit), pad.left - 8, gy + 4);
  }
  series.forEach((p, i) => {
    const bx = pad.left + i * slot + (slot - barW) / 2;
    const bh = (p.value / max) * plotH;
    const by = pad.top + plotH - bh;
    ctx.fillStyle = i === series.length - 1 ? PALETTE[1] : PALETTE[0];
    ctx.fillRect(bx, by, barW, bh);
    ctx.fillStyle = INK;
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(formatValue(p.value, unit), bx + barW / 2, by - 6);
    ctx.fillStyle = MUTED;
    ctx.font = '12px system-ui, sans-serif';
    if (i % 2 === 0 || i === series.length - 1) ctx.fillText(String(p.year), bx + barW / 2, height - 8);
  });
}

// A donut of shares: [{name, value}]. The legend is drawn in HTML beside it.
export function drawDonut(canvas, parts) {
  const { ctx, width, height } = setupCanvas(canvas, 240);
  const cx = width / 2;
  const cy = height / 2;
  const outer = Math.min(width, height) / 2 - 12;
  const inner = outer * 0.62;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let angle = -Math.PI / 2;
  parts.forEach((p, i) => {
    const sweep = (p.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fill();
    angle += sweep;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(parts[0].name, cx, cy - 4);
  ctx.font = '13px system-ui, sans-serif';
  ctx.fillStyle = MUTED;
  ctx.fillText(parts[0].value.toFixed(1) + '%', cx, cy + 16);
}

// A population pyramid: [{group, male, female}] as % of population.
export function drawPyramid(canvas, groups) {
  const { ctx, width, height } = setupCanvas(canvas, 420);
  const pad = { left: 44, right: 44, top: 10, bottom: 28 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = 4;
  const rowH = plotH / groups.length;
  const midX = pad.left + plotW / 2;
  const gutter = 46; // the age labels sit in this gap between the two bars

  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = MUTED;
  ctx.textAlign = 'center';
  ctx.fillText('Men', pad.left + plotW * 0.25, 12);
  ctx.fillText('Women', pad.left + plotW * 0.75, 12);
  groups.forEach((g, i) => {
    const y = pad.top + 14 + i * rowH;
    const mw = (g.male / max) * (plotW / 2 - gutter / 2);
    const fw = (g.female / max) * (plotW / 2 - gutter / 2);
    ctx.fillStyle = PALETTE[0];
    ctx.fillRect(midX - gutter / 2 - mw, y + 1, mw, rowH - 3);
    ctx.fillStyle = PALETTE[1];
    ctx.fillRect(midX + gutter / 2, y + 1, fw, rowH - 3);
    ctx.fillStyle = INK;
    ctx.font = '11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(g.group, midX, y + rowH / 2 + 4);
    ctx.fillStyle = MUTED;
    ctx.textAlign = 'right';
    ctx.fillText(g.male.toFixed(1) + '%', midX - gutter / 2 - mw - 5, y + rowH / 2 + 4);
    ctx.textAlign = 'left';
    ctx.fillText(g.female.toFixed(1) + '%', midX + gutter / 2 + fw + 5, y + rowH / 2 + 4);
  });
  ctx.fillStyle = MUTED;
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Share of population, 2025', width / 2, height - 6);
}

// Horizontal bars comparing regions on one measure.
export function drawRegionBars(canvas, rows, getValue, format) {
  const { ctx, width, height } = setupCanvas(canvas, 260);
  const pad = { left: 130, right: 70, top: 10, bottom: 10 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = Math.max(...rows.map(getValue)) * 1.08;
  const rowH = plotH / rows.length;
  rows.forEach((r, i) => {
    const y = pad.top + i * rowH + 6;
    const bw = (getValue(r) / max) * plotW;
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fillRect(pad.left, y, bw, rowH - 12);
    ctx.fillStyle = INK;
    ctx.font = '13px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(r.name, pad.left - 10, y + (rowH - 12) / 2 + 5);
    ctx.textAlign = 'left';
    ctx.fillText(format(getValue(r)), pad.left + bw + 8, y + (rowH - 12) / 2 + 5);
  });
}
