// Satu Atap — grafik SVG buatan tangan, tanpa pustaka.
// Tiga pembuat grafik: batang, donat, dan batang berkelompok.
// Semua mengembalikan string SVG yang bisa disisipkan ke halaman.

import { rupiah } from "./data.js";

const INK = "#2b2118";
const MUTED = "#7a6a58";
const TEAL = "#14524e";
const TERRA = "#c0562f";
const GOLD = "#d9a441";
const CREAM = "#f7eedd";
const LINE = "#e3d5bd";

export function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Batang tegak: values = [{label, value, color?}], max dihitung otomatis.
export function barChart(values, opts = {}) {
  const w = opts.width || 560;
  const h = opts.height || 220;
  const padL = 8;
  const padB = 26;
  const padT = 26;
  const max = Math.max(...values.map((v) => v.value), 1);
  const slot = (w - padL * 2) / values.length;
  const barW = Math.min(44, slot * 0.62);
  const fmt = opts.format || ((n) => "Rp" + (Math.round(n / 1000) / 1000).toFixed(2).replace(".", ",") + " jt");
  let bars = "";
  values.forEach((v, i) => {
    const bh = Math.max(2, ((h - padB - padT) * v.value) / max);
    const x = padL + slot * i + (slot - barW) / 2;
    const y = h - padB - bh;
    const color = v.color || (i % 2 ? TEAL : TERRA);
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${bh.toFixed(1)}" rx="3" fill="${color}"><title>${esc(v.label)}: ${esc(fmt(v.value))}</title></rect>`;
    bars += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" fill="${INK}">${esc(fmt(v.value))}</text>`;
    bars += `<text x="${(x + barW / 2).toFixed(1)}" y="${(h - 8).toFixed(1)}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(v.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Grafik batang">${bars}</svg>`;
}

// Donat: segments = [{label, value, color}], dengan total di tengah.
export function donutChart(segments, opts = {}) {
  const size = opts.size || 220;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const rIn = r - 34;
  const total = segments.reduce((s, g) => s + g.value, 0);
  const fmt = opts.format || rupiah;
  let a0 = -Math.PI / 2;
  let paths = "";
  segments.forEach((g) => {
    const frac = g.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + rIn * Math.cos(a1);
    const yi1 = cy + rIn * Math.sin(a1);
    const xi0 = cx + rIn * Math.cos(a0);
    const yi0 = cy + rIn * Math.sin(a0);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${rIn} ${rIn} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${g.color}"><title>${esc(g.label)}: ${esc(fmt(g.value))}</title></path>`;
    a0 = a1;
  });
  const center = `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}">${esc(fmt(total))}</text><text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(opts.centerLabel || "total")}</text>`;
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Grafik donat">${paths}${center}</svg>`;
}

// Batang berkelompok: dua seri per bulan (pemasukan vs pengeluaran).
export function groupedBarChart(months, a, b, opts = {}) {
  const w = opts.width || 560;
  const h = opts.height || 230;
  const padB = 26;
  const padT = 24;
  const max = Math.max(...a, ...b, 1);
  const slot = w / months.length;
  const barW = Math.min(16, slot * 0.28);
  let bars = "";
  months.forEach((m, i) => {
    const x = slot * i + slot / 2;
    const ha = ((h - padB - padT) * a[i]) / max;
    const hb = ((h - padB - padT) * b[i]) / max;
    bars += `<rect x="${(x - barW - 2).toFixed(1)}" y="${(h - padB - ha).toFixed(1)}" width="${barW}" height="${ha.toFixed(1)}" rx="2" fill="${TEAL}"><title>${esc(m)} pemasukan: Rp${a[i]} jt</title></rect>`;
    bars += `<rect x="${(x + 2).toFixed(1)}" y="${(h - padB - hb).toFixed(1)}" width="${barW}" height="${hb.toFixed(1)}" rx="2" fill="${TERRA}"><title>${esc(m)} pengeluaran: Rp${b[i]} jt</title></rect>`;
    bars += `<text x="${x.toFixed(1)}" y="${(h - 8).toFixed(1)}" text-anchor="middle" font-size="10" fill="${MUTED}">${esc(m)}</text>`;
  });
  const legend = `<g font-size="11" fill="${INK}"><rect x="8" y="4" width="10" height="10" fill="${TEAL}"/><text x="22" y="13">Pemasukan</text><rect x="110" y="4" width="10" height="10" fill="${TERRA}"/><text x="124" y="13">Pengeluaran</text></g>`;
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Grafik pemasukan dan pengeluaran 2026">${legend}${bars}</svg>`;
}

// Bilah kemajuan sederhana untuk tujuan tabungan.
export function progressBar(pct, color) {
  const p = Math.max(0, Math.min(100, pct));
  return `<div class="pbar" role="img" aria-label="${p.toFixed(0)} persen"><span style="width:${p.toFixed(1)}%;background:${color || TEAL}"></span></div>`;
}

export const COLORS = { ink: INK, muted: MUTED, teal: TEAL, terra: TERRA, gold: GOLD, cream: CREAM, line: LINE };
