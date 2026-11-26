// charts.js — small inline-SVG chart builders. No libraries, no network.
export function money(n) {
  const sign = n < 0 ? '−' : '';
  return sign + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Vertical bar chart: [{label, value, color}]. Values in dollars.
export function barChart(rows, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 58, padB = 30, padT = 14;
  const max = Math.max(1, ...rows.map(r => r.value));
  const innerW = w - padL - 12;
  const innerH = h - padT - padB;
  const bw = Math.min(64, innerW / rows.length * 0.62);
  const gap = innerW / rows.length;
  let out = `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Monthly spending bar chart">`;
  for (let g = 0; g <= 4; g++) {
    const v = max * g / 4;
    const y = padT + innerH - innerH * g / 4;
    out += `<line x1="${padL}" y1="${y}" x2="${w - 12}" y2="${y}" stroke="#e3ddcc" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="12" fill="#6b7a70">$${Math.round(v).toLocaleString()}</text>`;
  }
  rows.forEach((r, i) => {
    const bh = innerH * r.value / max;
    const x = padL + i * gap + (gap - bw) / 2;
    const y = padT + innerH - bh;
    out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" rx="4" fill="${r.color}"><title>${esc(r.label)}: ${money(r.value)}</title></rect>`;
    out += `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#22302a">${money(r.value)}</text>`;
    out += `<text x="${(x + bw / 2).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="12" fill="#6b7a70">${esc(r.label)}</text>`;
  });
  return out + '</svg>';
}

// Donut chart of category shares: [{label, value, color}].
export function donutChart(rows) {
  const total = rows.reduce((s, r) => s + r.value, 0) || 1;
  const cx = 110, cy = 110, r = 82, rIn = 54;
  let a0 = -Math.PI / 2;
  let paths = '';
  rows.forEach(row => {
    const frac = row.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + rIn * Math.cos(a1), yi1 = cy + rIn * Math.sin(a1);
    const xi0 = cx + rIn * Math.cos(a0), yi0 = cy + rIn * Math.sin(a0);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${rIn} ${rIn} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${row.color}"><title>${esc(row.label)}: ${money(row.value)} (${(frac * 100).toFixed(1)}%)</title></path>`;
    a0 = a1;
  });
  return `<svg viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="Spending by category donut chart">${paths}<text x="110" y="105" text-anchor="middle" font-size="15" font-weight="700" fill="#22302a">Spent</text><text x="110" y="126" text-anchor="middle" font-size="14" fill="#6b7a70">${money(total)}</text></svg>`;
}
