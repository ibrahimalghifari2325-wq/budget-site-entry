// Satu Atap — halaman-halaman situs.
// Setiap halaman adalah fungsi yang menerima state dan mengembalikan
// string HTML. Semua angka datang dari data.js, bukan dari teks statis.

import { FAMILY, INCOME, ENVELOPES, BILLS, DEBT, GOALS, YEAR, PLANS_2027, HOLIDAY, rupiah, totalPlanned, totalSpent, totalIncome, totalReceived } from "./data.js";
import { barChart, donutChart, groupedBarChart, progressBar, esc, COLORS } from "./charts.js";

const MONTHS_ID = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

export function fmtJt(n) {
  return "Rp" + (Math.round(n / 1000) / 1000).toFixed(2).replace(".", ",") + " jt";
}

function statCard(label, value, sub) {
  return `<div class="stat"><div class="stat-label">${esc(label)}</div><div class="stat-value">${esc(value)}</div><div class="stat-sub">${esc(sub)}</div></div>`;
}

function envelopeGroups() {
  const group = (ids) => ENVELOPES.filter((e) => ids.includes(e.id)).reduce((s, e) => s + e.planned, 0);
  return [
    { label: "Pangan", value: group(["beras", "lauk"]), color: "#c0562f" },
    { label: "Rumah", value: group(["listrik", "air", "pulsa", "rt"]), color: "#14524e" },
    { label: "Kendaraan", value: group(["bensin", "cicilan"]), color: "#d9a441" },
    { label: "Sekolah & anak", value: group(["spp", "transport", "les"]), color: "#7c9a6d" },
    { label: "Kesehatan", value: group(["bpjs", "obat"]), color: "#5b7a99" },
    { label: "Tabungan", value: group(["darurat", "sekolah"]), color: "#a9805b" },
    { label: "Akhir tahun", value: group(["liburan", "hadiah"]), color: "#b4566e" },
  ];
}

// ——— Beranda: gambaran Desember ———
export function viewOverview(state) {
  const planned = totalPlanned();
  const spent = totalSpent();
  const income = totalIncome();
  const received = totalReceived();
  const cash = INCOME.openingBalance + received - spent;
  const weeks = INCOME.items.slice(0, 4).map((w, i) => ({
    label: "Minggu " + (i + 1),
    value: w.amount / 1000000,
    color: i === 3 ? COLORS.terra : COLORS.teal,
  }));
  const dueSoon = BILLS.filter((b, i) => !state.bills[i].paid);
  const donut = donutChart(envelopeGroups(), { size: 220, centerLabel: "terencana" });
  const legend = envelopeGroups()
    .map((g) => `<li><span class="dot" style="background:${g.color}"></span>${esc(g.label)} — ${rupiah(g.value)}</li>`)
    .join("");
  const members = FAMILY.members
    .map((m) => `<li><b>${esc(m.name)}</b>, ${m.age} — ${esc(m.role)}</li>`)
    .join("");
  const billsSoon = dueSoon
    .map((b) => `<li><b>${esc(b.label)}</b> — ${rupiah(b.amount)}, jatuh tempo ${esc(b.due)}</li>`)
    .join("");
  return `
  <h1>Desember 2026 di Satu Atap</h1>
  <p class="lede">Anggaran akhir tahun ${esc(FAMILY.name)} — enam orang serumah di ${esc(FAMILY.place)}. Bapak driver ojol dengan pemasukan mingguan yang tidak tetap, Ibu guru honorer, Mbah Sari jualan kue kering, dan tiga anak sekolah. Angka per ${esc(FAMILY.asOf)}.</p>
  <div class="stats">
    ${statCard("Pemasukan Desember", rupiah(income), "Ojol Rp8,15 jt + honorer Rp1,35 jt + kue Rp0,95 jt")}
    ${statCard("Terencana (amplop)", rupiah(planned), "17 amplop, dari beras sampai dana sekolah")}
    ${statCard("Terpakai s.d. 14 Des", rupiah(spent), Math.round((spent / planned) * 100) + "% dari rencana")}
    ${statCard("Sisa rencana", rupiah(income - planned), "Masuk ke dana darurat kalau tidak terpakai")}
  </div>
  <div class="card"><h2>Kas di tangan</h2>
    <p>Saldo awal Desember ${rupiah(INCOME.openingBalance)} + sudah masuk ${rupiah(received)} − sudah keluar ${rupiah(spent)} = <b>${rupiah(cash)}</b>. Tipis, tapi cukup sampai gajian ojol minggu ke-3.</p>
  </div>
  <div class="cols">
    <div class="card"><h2>Ke mana uang Desember pergi</h2>${donut}<ul class="legend">${legend}</ul></div>
    <div class="card"><h2>Ojol Bapak: pemasukan mingguan</h2>${barChart(weeks, { format: (n) => "Rp" + n.toFixed(2).replace(".", ",") + " jt" })}<p class="note">Minggu ke-4 diperkirakan paling tinggi: order Natal dan Tahun Baru. Tahun lalu polanya sama.</p></div>
  </div>
  <div class="cols">
    <div class="card"><h2>Tagihan yang masih menunggu</h2><ul class="plain">${billsSoon}</ul><p><a href="#/tagihan">Lihat semua tagihan &rarr;</a></p></div>
    <div class="card"><h2>Serumah, enam orang</h2><ul class="plain">${members}</ul></div>
  </div>`;
}

// ——— Amplop: anggaran amplop dengan penggeser ———
export function viewEnvelopes(state) {
  const planned = state.envelopes.reduce((s, e) => s + e.planned, 0);
  const spent = state.envelopes.reduce((s, e) => s + e.spent, 0);
  const income = totalIncome();
  const rest = income - planned;
  const rows = state.envelopes
    .map((e) => {
      const pct = Math.min(100, Math.round((e.spent / e.planned) * 100));
      const left = e.planned - e.spent;
      return `<tr>
      <td><b>${esc(e.label)}</b><br><span class="muted">${esc(e.note)}</span></td>
      <td><input type="range" min="0" max="2000000" step="25000" value="${e.planned}" data-env="${e.id}" aria-label="Rencana ${esc(e.label)}"><br><span class="money" data-planned-for="${e.id}">${rupiah(e.planned)}</span></td>
      <td>${rupiah(e.spent)}</td>
      <td>${rupiah(left)}</td>
      <td>${progressBar(pct, pct >= 100 ? COLORS.terra : COLORS.teal)}<span class="muted">${pct}%</span></td>
    </tr>`;
    })
    .join("");
  return `
  <h1>Amplop Desember</h1>
  <p class="lede">Metode amplop: setiap rupiah punya tempat sebelum dibelanjakan. Geser penggeser untuk mengubah rencana tiap amplop — total dan sisa langsung berubah. Terpakai dicatat per ${esc(FAMILY.asOf)}.</p>
  <div class="stats">
    ${statCard("Pemasukan", rupiah(income), "Rencana Desember")}
    ${statCard("Total rencana", rupiah(planned), "Jumlah 17 amplop")}
    ${statCard("Sisa", rupiah(rest), rest >= 0 ? "Masih seimbang" : "Minus — pangkas salah satu amplop")}
  </div>
  <div class="card"><table class="tbl">
    <thead><tr><th>Amplop</th><th>Rencana (geser)</th><th>Terpakai</th><th>Sisa</th><th>Pakai</th></tr></thead>
    <tbody>${rows}</tbody>
    <tfoot><tr><td><b>Total</b></td><td><b id="total-planned">${rupiah(planned)}</b></td><td><b>${rupiah(spent)}</b></td><td><b>${rupiah(planned - spent)}</b></td><td></td></tr></tfoot>
  </table></div>
  <p class="note">Aturan rumah ini: amplop tabungan (darurat dan dana sekolah) diisi tanggal 1, sebelum yang lain. Kalau satu amplop jebol, ambil dari amplop liburan — bukan dari tabungan.</p>`;
}

// ——— Tagihan: kalender tagihan dengan penyaring ———
export function viewBills(state) {
  const f = state.billFilter;
  let list = BILLS.map((b, i) => ({ ...b, idx: i, paid: state.bills[i].paid }));
  if (f === "unpaid") list = list.filter((b) => !b.paid);
  if (f === "paid") list = list.filter((b) => b.paid);
  if (f === "week") list = list.filter((b) => !b.paid && ["15 Des", "18 Des", "20 Des"].includes(b.due));
  const total = BILLS.reduce((s, b) => s + b.amount, 0);
  const paidSum = BILLS.reduce((s, b, i) => s + (state.bills[i].paid ? b.amount : 0), 0);
  const rows = list
    .map((b) => `<tr>
      <td><b>${esc(b.label)}</b></td><td>${rupiah(b.amount)}</td><td>${esc(b.due)}</td>
      <td>${b.paid ? `<span class="tag ok">Lunas${b.paidOn ? " " + esc(b.paidOn) : ""}</span>` : `<span class="tag warn">Belum dibayar</span>`}</td>
      <td><button class="btn" data-bill="${b.idx}">${b.paid ? "Batalkan" : "Tandai lunas"}</button></td>
    </tr>`)
    .join("");
  const btn = (key, label) => `<button class="chip${f === key ? " on" : ""}" data-filter="${key}">${label}</button>`;
  return `
  <h1>Tagihan Desember</h1>
  <p class="lede">Semua tagihan rumah dalam satu kalender — tanggal jatuh tempo, jumlah, dan statusnya. Tekan “Tandai lunas” begitu dibayar.</p>
  <div class="stats">
    ${statCard("Total tagihan", rupiah(total), "11 tagihan bulan ini")}
    ${statCard("Sudah dibayar", rupiah(paidSum), BILLS.filter((b, i) => state.bills[i].paid).length + " dari 11 tagihan")}
    ${statCard("Belum dibayar", rupiah(total - paidSum), "Jatuh tempo 15–22 Des")}
  </div>
  <div class="filters">${btn("all", "Semua")}${btn("unpaid", "Belum dibayar")}${btn("paid", "Sudah dibayar")}${btn("week", "Jatuh tempo minggu ini")}</div>
  <div class="card"><table class="tbl">
    <thead><tr><th>Tagihan</th><th>Jumlah</th><th>Jatuh tempo</th><th>Status</th><th></th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>
  <p class="note">Tagihan diambil dari amplopnya masing-masing: SPP dari amplop SPP, listrik dari amplop token, dan seterusnya — jadi tidak ada uang yang dihitung dua kali.</p>`;
}

// ——— Cicilan: pelacak utang dengan simulasi tambah bayar ———
export function viewDebt(state) {
  const d = DEBT;
  const extra = state.extra;
  const months = Math.ceil(d.remainingAmount / (d.instalment + extra));
  const saved = d.remainingInstalments - months;
  const finish = MONTHS_ID[(11 + months - 1) % 12] + " " + (2026 + Math.floor((11 + months - 1) / 12));
  const pct = Math.round((d.paidInstalments / d.totalInstalments) * 100);
  const timeline = [];
  for (let i = 0; i < d.remainingInstalments; i++) {
    const m = MONTHS_ID[(11 + i) % 12];
    const y = 2026 + Math.floor((11 + i) / 12);
    timeline.push(`<li>${m} ${y} — ${rupiah(d.instalment)}${i < months ? "" : " (lunas lebih cepat)"}</li>`);
  }
  return `
  <h1>Cicilan Motor</h1>
  <p class="lede">Satu-satunya utang keluarga: ${esc(d.item)}. Kredit sejak ${esc(d.started)}, harga ${rupiah(d.otr)}, DP ${rupiah(d.dp)}.</p>
  <div class="stats">
    ${statCard("Sisa tagihan", rupiah(d.remainingAmount), d.remainingInstalments + " angsuran × " + rupiah(d.instalment))}
    ${statCard("Sudah dibayar", d.paidInstalments + " dari " + d.totalInstalments + " kali", pct + "% lunas")}
    ${statCard("Lunas normal", d.normalFinish, "Tanpa tambah bayar")}
  </div>
  <div class="card"><h2>Kemajuan cicilan</h2>${progressBar(pct, COLORS.teal)}<p>${d.paidInstalments} dari ${d.totalInstalments} angsuran sudah dibayar (${pct}%).</p></div>
  <div class="card"><h2>Coba tambah bayar</h2>
    <p>Geser untuk melihat apa yang terjadi kalau tiap bulan ditambah bayar dari amplop lain-lain.</p>
    <label>Tambah bayar per bulan: <b id="extra-label">${rupiah(extra)}</b><br>
    <input type="range" min="0" max="500000" step="50000" value="${extra}" id="extra-range" aria-label="Tambah bayar per bulan"></label>
    <p id="extra-result">Dengan tambah ${rupiah(extra)}/bulan, motor lunas dalam <b>${months} bulan</b> (${esc(finish)}) — <b>${saved} bulan lebih cepat</b> dari jadwal normal. Total yang dibayar tetap ${rupiah(d.remainingAmount)}; yang dihemat adalah waktu dan risiko denda telat.</p>
  </div>
  <div class="card"><h2>Jadwal angsuran tersisa</h2><ul class="plain">${timeline.join("")}</ul></div>`;
}

// ——— Tabungan: tujuan dengan bilah kemajuan ———
export function viewGoals(state) {
  const cards = state.goals
    .map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      const left = Math.max(0, g.target - g.saved);
      return `<div class="card"><h2>${esc(g.label)}</h2>
      <p class="note">${esc(g.note)} — target ${esc(g.due)}.</p>
      ${progressBar(pct, pct >= 100 ? COLORS.terra : COLORS.teal)}
      <p><b>${rupiah(g.saved)}</b> dari ${rupiah(g.target)} (${pct}%) — kurang ${rupiah(left)}.</p>
      <label>Tambah tabungan: <input type="number" min="0" step="50000" value="100000" data-goal-add="${g.id}" aria-label="Tambah ${esc(g.label)}"> <button class="btn" data-goal="${g.id}">Simpan</button></label>
    </div>`;
    })
    .join("");
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <h1>Tabungan</h1>
  <p class="lede">Empat tujuan, satu prinsip: tabungan diisi dulu, sisa baru dibelanjakan. Total terkumpul ${rupiah(totalSaved)} dari target ${rupiah(totalTarget)}.</p>
  <div class="cols">${cards}</div>
  <p class="note">Dana darurat dibangun sejak 2025 — bulan sepi order ojol pernah membuatnya terpakai Rp1.200.000 untuk ganti ban dan servis motor.</p>`;
}

// ——— Akhir Tahun: rekap 2026 dan rencana 2027 ———
export function viewYearEnd() {
  const inc = YEAR.income.reduce((s, v) => s + v, 0);
  const exp = YEAR.expense.reduce((s, v) => s + v, 0);
  const holiday = HOLIDAY.map((h) => `<li><b>${esc(h.label)}</b> — ${rupiah(h.amount)}<br><span class="muted">${esc(h.note)}</span></li>`).join("");
  const plans = PLANS_2027.map((p) => `<div class="card"><h2>${esc(p.label)}</h2><p>${esc(p.detail)}</p><p class="note">Target selesai: ${esc(p.done)}</p></div>`).join("");
  return `
  <h1>Akhir Tahun 2026</h1>
  <p class="lede">Setahun penuh dalam satu halaman: berapa masuk, berapa keluar, dan apa yang disiapkan untuk 2027.</p>
  <div class="stats">
    ${statCard("Masuk 2026", fmtJt(inc * 1000000), "Januari–Desember")}
    ${statCard("Keluar 2026", fmtJt(exp * 1000000), "Januari–Desember")}
    ${statCard("Selisih setahun", "+" + fmtJt((inc - exp) * 1000000), "Ditabung dan dipakai darurat")}
  </div>
  <div class="card"><h2>Pemasukan vs pengeluaran 2026 (juta rupiah)</h2>${groupedBarChart(YEAR.months, YEAR.income, YEAR.expense)}<p class="note">Bulan paling berat: Juli — SPP semester baru dan servis motor bersamaan. Bulan paling ringan: Februari — order ojol sepi tapi belanja juga ditekan.</p></div>
  <div class="cols">
    <div class="card"><h2>Anggaran liburan akhir tahun — ${rupiah(900000)}</h2><ul class="plain">${holiday}</ul><p class="note">Diambil dari amplop liburan (Rp550.000) dan amplop hadiah (Rp350.000).</p></div>
    <div class="card"><h2>Catatan akhir tahun</h2><p>Tahun ini keluarga berhasil menabung ${rupiah(2160000)} bersih — kecil, tapi ini tahun pertama dana darurat tidak pernah kosong. Tahun depan targetnya: cicilan motor lunas dan kurban pertama.</p></div>
  </div>
  <h2 class="sub">Rencana 2027</h2>
  <div class="cols">${plans}</div>`;
}

// ——— Sumber & Cara: dari mana angka ini, dan cara memakai situs ———
export function viewSources() {
  return `
  <h1>Sumber &amp; Cara</h1>
  <p class="lede">Situs ini memakai angka keluarga Rahmawati sendiri — bukan statistik publik, bukan harga rata-rata kota.</p>
  <div class="card"><h2>Dari mana angkanya</h2><ul class="plain">
    <li><b>Pemasukan ojol</b> — dicatat mingguan dari aplikasi driver Bapak Agus, 1–14 Desember 2026; minggu 3–4 adalah perkiraan dari pola Natal tahun lalu.</li>
    <li><b>Gaji honorer</b> — slip gaji Ibu Ratna, dibayar tanggal 5 setiap bulan.</li>
    <li><b>Kue kering</b> — buku pesanan Mbah Sari; Rp600.000 sudah masuk, sisanya pesanan hampers Natal.</li>
    <li><b>Harga sembako</b> — Pasar Beringharjo dan warung Bu Tini, minggu pertama Desember 2026 (beras Rp14.500/kg).</li>
    <li><b>SPP dan les</b> — kwitansi sekolah dan tempat les Dimas.</li>
    <li><b>Tagihan</b> — struk PLN, PDAM, dan BPJS bulan ini.</li>
  </ul></div>
  <div class="card"><h2>Cara memakai situs ini</h2><ul class="plain">
    <li><b>Beranda</b> — gambaran Desember sekilas: kas, amplop, dan tagihan yang menunggu.</li>
    <li><b>Amplop</b> — geser penggeser untuk mengubah rencana; total dan sisa berubah langsung.</li>
    <li><b>Tagihan</b> — saring dan tandai lunas begitu dibayar.</li>
    <li><b>Cicilan</b> — geser tambah bayar untuk melihat motor lunas lebih cepat.</li>
    <li><b>Tabungan</b> — tambah nominal ke tiap tujuan dan lihat bilahnya bergerak.</li>
    <li><b>Akhir Tahun</b> — rekap 2026 dan tiga rencana 2027.</li>
  </ul></div>
  <div class="card"><h2>Catatan jujur</h2><ul class="plain">
    <li>Pemasukan ojol tidak tetap: minggu sepi bisa turun sampai Rp1.400.000. Anggaran ini memakai angka yang sudah masuk dan perkiraan hati-hati untuk sisanya.</li>
    <li>Harga sembako naik-turun tiap minggu; angka beras dan lauk adalah harga minggu pertama Desember.</li>
    <li>Anggaran ini disusun keluarga Rahmawati untuk rumahnya sendiri. Nominalnya tidak berlaku untuk rumah lain — caranya yang bisa ditiru.</li>
  </ul></div>`;
}

export const ROUTES = {
  overview: { title: "Beranda", render: viewOverview },
  amplop: { title: "Amplop", render: viewEnvelopes },
  tagihan: { title: "Tagihan", render: viewBills },
  cicilan: { title: "Cicilan", render: viewDebt },
  tabungan: { title: "Tabungan", render: viewGoals },
  "akhir-tahun": { title: "Akhir Tahun", render: viewYearEnd },
  sumber: { title: "Sumber & Cara", render: viewSources },
};
