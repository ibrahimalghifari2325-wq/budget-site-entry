// Satu Atap — pengarah dan pengendali situs.
// Satu pekerjaan: membaca hash (#/amplop, #/tagihan, ...), menggambar
// halaman dari views.js, dan menyambungkan kendali (penggeser amplop,
// penyaring tagihan, tambah bayar cicilan, tambah tabungan, menu ponsel).

import { ENVELOPES, BILLS, GOALS, DEBT, rupiah, totalIncome } from "./data.js";
import { ROUTES } from "./views.js";

const MONTHS_ID = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

const state = {
  envelopes: ENVELOPES.map((e) => ({ ...e })),
  bills: BILLS.map((b) => ({ paid: b.paid })),
  goals: GOALS.map((g) => ({ ...g })),
  billFilter: "all",
  extra: 0,
};

const viewEl = document.getElementById("view");
const navEl = document.getElementById("nav");
const menuBtn = document.getElementById("menu-btn");

function route() {
  const hash = window.location.hash.replace(/^#\/?/, "") || "overview";
  return ROUTES[hash] ? hash : "overview";
}

function render() {
  const key = route();
  viewEl.innerHTML = ROUTES[key].render(state);
  document.title = "Satu Atap — " + ROUTES[key].title;
  navEl.querySelectorAll("a").forEach((a) => {
    a.classList.toggle("on", a.getAttribute("href") === "#/" + key);
  });
  navEl.classList.remove("open");
  window.scrollTo(0, 0);
}

function updateEnvelopeTotals() {
  const planned = state.envelopes.reduce((s, e) => s + e.planned, 0);
  const rest = totalIncome() - planned;
  const totalEl = document.getElementById("total-planned");
  if (totalEl) totalEl.textContent = rupiah(planned);
  const cards = document.querySelectorAll("#view .stats .stat-value");
  if (cards.length === 3) {
    cards[1].textContent = rupiah(planned);
    cards[2].textContent = rupiah(rest);
    const subs = document.querySelectorAll("#view .stats .stat-sub");
    if (subs[2]) subs[2].textContent = rest >= 0 ? "Masih seimbang" : "Minus — pangkas salah satu amplop";
  }
}

function updateDebtResult() {
  const months = Math.ceil(DEBT.remainingAmount / (DEBT.instalment + state.extra));
  const saved = DEBT.remainingInstalments - months;
  const finish = MONTHS_ID[(11 + months - 1) % 12] + " " + (2026 + Math.floor((11 + months - 1) / 12));
  const label = document.getElementById("extra-label");
  const result = document.getElementById("extra-result");
  if (label) label.textContent = rupiah(state.extra);
  if (result) {
    result.innerHTML = `Dengan tambah ${rupiah(state.extra)}/bulan, motor lunas dalam <b>${months} bulan</b> (${finish}) — <b>${saved} bulan lebih cepat</b> dari jadwal normal. Total yang dibayar tetap ${rupiah(DEBT.remainingAmount)}; yang dihemat adalah waktu dan risiko denda telat.`;
  }
}

viewEl.addEventListener("input", (ev) => {
  const t = ev.target;
  if (t.matches('input[type="range"][data-env]')) {
    const env = state.envelopes.find((e) => e.id === t.dataset.env);
    if (!env) return;
    env.planned = Number(t.value);
    const shown = document.querySelector(`[data-planned-for="${env.id}"]`);
    if (shown) shown.textContent = rupiah(env.planned);
    updateEnvelopeTotals();
  }
  if (t.id === "extra-range") {
    state.extra = Number(t.value);
    updateDebtResult();
  }
});

viewEl.addEventListener("click", (ev) => {
  const t = ev.target;
  if (t.matches("[data-filter]")) {
    state.billFilter = t.dataset.filter;
    render();
  }
  if (t.matches("[data-bill]")) {
    const i = Number(t.dataset.bill);
    state.bills[i].paid = !state.bills[i].paid;
    render();
  }
  if (t.matches("[data-goal]")) {
    const id = t.dataset.goal;
    const input = viewEl.querySelector(`[data-goal-add="${id}"]`);
    const add = Math.max(0, Number(input ? input.value : 0) || 0);
    const goal = state.goals.find((g) => g.id === id);
    if (goal && add > 0) {
      goal.saved += add;
      render();
    }
  }
});

menuBtn.addEventListener("click", () => {
  navEl.classList.toggle("open");
});

window.addEventListener("hashchange", render);
render();
