// Satu Atap — data keluarga Rahmawati, Yogyakarta, Desember 2026.
//
// Semua angka adalah angka keluarga ini sendiri, dicatat di buku kas
// rumah tangga mereka per 14 Desember 2026 — bukan statistik publik.
// Pemasukan ojol dicatat mingguan dari aplikasi driver; SPP dari
// kwitansi sekolah; harga sembako dari Pasar Beringharjo dan warung.

export const FAMILY = {
  name: "Keluarga Rahmawati",
  place: "Yogyakarta",
  month: "Desember 2026",
  asOf: "14 Desember 2026",
  members: [
    { name: "Mbah Sari", age: 68, role: "Nenek — pensiunan guru, jualan kue kering" },
    { name: "Agus Rahmawati", age: 42, role: "Bapak — driver ojol" },
    { name: "Ratna", age: 39, role: "Ibu — guru honorer SD" },
    { name: "Dimas", age: 15, role: "Anak pertama — SMA kelas 10" },
    { name: "Sinta", age: 12, role: "Anak kedua — SMP kelas 7" },
    { name: "Bimo", age: 7, role: "Anak ketiga — SD kelas 2" },
  ],
};

// Pemasukan Desember 2026 (rencana). Ojol dibayar mingguan dan tidak
// tetap: minggu ke-4 naik karena order Natal dan Tahun Baru.
export const INCOME = {
  openingBalance: 2500000, // sisa kas November yang dibawa ke Desember
  items: [
    { label: "Ojol Bapak Agus — minggu 1 (1–7 Des)", amount: 1750000, received: 1750000 },
    { label: "Ojol Bapak Agus — minggu 2 (8–14 Des)", amount: 2050000, received: 2050000 },
    { label: "Ojol Bapak Agus — minggu 3 (15–21 Des)", amount: 1900000, received: 0 },
    { label: "Ojol Bapak Agus — minggu 4 (22–31 Des)", amount: 2450000, received: 0 },
    { label: "Gaji honorer Ibu Ratna", amount: 1350000, received: 1350000 },
    { label: "Kue kering Mbah Sari (pesanan akhir tahun)", amount: 950000, received: 600000 },
  ],
};

// Amplop Desember: rencana dan yang sudah terpakai per 14 Desember 2026.
// Total rencana Rp10.090.000 dari pemasukan Rp10.450.000: sisa Rp360.000.
export const ENVELOPES = [
  { id: "beras", label: "Beras & sembako", note: "Beras 10 kg, minyak, gula, telur", planned: 1450000, spent: 1280000 },
  { id: "lauk", label: "Lauk & sayur harian", note: "Belanja harian di pasar dan warung", planned: 1750000, spent: 1520000 },
  { id: "listrik", label: "Token listrik", note: "Token PLN, isi 2x sebulan", planned: 350000, spent: 350000 },
  { id: "air", label: "Air PDAM", note: "Tagihan bulanan PDAM", planned: 120000, spent: 120000 },
  { id: "bensin", label: "Bensin ojol", note: "Bensin motor Bapak, ±Rp35.000/hari", planned: 900000, spent: 780000 },
  { id: "pulsa", label: "Pulsa & internet", note: "Internet rumah Rp180.000 + pulsa Rp70.000", planned: 250000, spent: 250000 },
  { id: "spp", label: "SPP 3 anak", note: "Dimas Rp350.000, Sinta Rp250.000, Bimo Rp150.000", planned: 750000, spent: 750000 },
  { id: "transport", label: "Transport anak", note: "Ongkos angkot dan jajan bekal", planned: 300000, spent: 260000 },
  { id: "cicilan", label: "Cicilan motor", note: "Honda Beat, angsuran ke-17 dari 24", planned: 685000, spent: 0 },
  { id: "bpjs", label: "BPJS Kesehatan", note: "6 jiwa × Rp35.000, kelas 3", planned: 210000, spent: 210000 },
  { id: "obat", label: "Obat Mbah Sari", note: "Obat darah tinggi dan kontrol puskesmas", planned: 350000, spent: 280000 },
  { id: "rt", label: "Iuran RT & kebersihan", note: "Iuran RT 05 dan sampah", planned: 75000, spent: 0 },
  { id: "les", label: "Les Inggris Dimas", note: "Les di LIA, 4x sebulan", planned: 200000, spent: 200000 },
  { id: "liburan", label: "Liburan akhir tahun", note: "Pantai Parangtritis + makan malam tahun baru", planned: 550000, spent: 150000 },
  { id: "hadiah", label: "Hadiah & hampers", note: "Hadiah untuk anak dan hampers tetangga", planned: 350000, spent: 120000 },
  { id: "darurat", label: "Tabungan darurat", note: "Disisihkan tanggal 1 setiap bulan", planned: 800000, spent: 800000 },
  { id: "sekolah", label: "Dana sekolah semester baru", note: "Buku, seragam, dan daftar ulang Januari", planned: 1000000, spent: 1000000 },
];

// Tagihan Desember 2026 dengan tanggal jatuh tempo dan statusnya.
export const BILLS = [
  { label: "Token listrik PLN", amount: 350000, due: "5 Des", paid: true, paidOn: "4 Des" },
  { label: "BPJS Kesehatan (6 jiwa)", amount: 210000, due: "10 Des", paid: true, paidOn: "9 Des" },
  { label: "SPP Dimas (SMA)", amount: 350000, due: "10 Des", paid: true, paidOn: "9 Des" },
  { label: "SPP Sinta (SMP)", amount: 250000, due: "10 Des", paid: true, paidOn: "9 Des" },
  { label: "SPP Bimo (SD)", amount: 150000, due: "10 Des", paid: true, paidOn: "9 Des" },
  { label: "Air PDAM", amount: 120000, due: "10 Des", paid: true, paidOn: "10 Des" },
  { label: "Les Inggris Dimas", amount: 200000, due: "12 Des", paid: true, paidOn: "12 Des" },
  { label: "Iuran RT & kebersihan", amount: 75000, due: "15 Des", paid: false, paidOn: null },
  { label: "Cicilan motor Honda Beat", amount: 685000, due: "18 Des", paid: false, paidOn: null },
  { label: "Internet rumah", amount: 180000, due: "20 Des", paid: false, paidOn: null },
  { label: "Pulsa keluarga", amount: 70000, due: "22 Des", paid: false, paidOn: null },
];

// Cicilan motor: Honda Beat, kredit sejak September 2025.
export const DEBT = {
  item: "Honda Beat 2024",
  otr: 18500000,
  dp: 4000000,
  principal: 14500000,
  instalment: 685000,
  totalInstalments: 24,
  paidInstalments: 16,
  remainingInstalments: 8,
  remainingAmount: 5480000, // 8 × Rp685.000, bunga sudah termasuk
  started: "September 2025",
  normalFinish: "Juli 2027",
};

// Tujuan tabungan keluarga.
export const GOALS = [
  { id: "darurat", label: "Dana darurat", target: 5000000, saved: 3200000, due: "Maret 2027", note: "Bantalan kalau ojol sepi order" },
  { id: "semester", label: "Biaya sekolah semester baru", target: 2500000, saved: 1750000, due: "Januari 2027", note: "Buku, seragam, daftar ulang 3 anak" },
  { id: "kurban", label: "Tabungan kurban Idul Adha 2027", target: 3000000, saved: 600000, due: "Mei 2027", note: "Patungan satu ekor kambing" },
  { id: "lebaran", label: "Liburan Lebaran 2027", target: 1500000, saved: 450000, due: "Maret 2027", note: "Mudik ke Magelang dan baju baru" },
];

// Rekap 2026 (juta rupiah): pemasukan dan pengeluaran tiap bulan.
export const YEAR = {
  months: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
  income: [9.8, 9.2, 9.6, 10.1, 9.4, 9.9, 10.3, 9.7, 10.0, 10.2, 9.9, 10.45],
  expense: [9.5, 9.3, 9.4, 9.8, 9.6, 9.7, 10.0, 9.8, 9.7, 9.9, 9.6, 10.09],
};

// Rencana 2027: tiga target yang dikejar keluarga ini.
export const PLANS_2027 = [
  { label: "Dana darurat lunas", detail: "Kurang Rp1.800.000 — sisihkan Rp600.000/bulan, Januari–Maret 2027.", done: "Maret 2027" },
  { label: "Cicilan motor lunas", detail: "Sisa 8 angsuran. Tambah Rp300.000/bulan dan motor lunas Mei 2027, dua bulan lebih cepat.", done: "Juli 2027 (Mei 2027 kalau tambah bayar)" },
  { label: "Tabungan kurban lunas", detail: "Kurang Rp2.400.000 — sisihkan Rp480.000/bulan, Januari–Mei 2027.", done: "Mei 2027" },
];

// Anggaran liburan akhir tahun: Rp900.000 (amplop liburan + hadiah).
export const HOLIDAY = [
  { label: "Trip Pantai Parangtritis", amount: 300000, note: "Bensin, tiket masuk, makan siang sekeluarga" },
  { label: "Makan malam tahun baru", amount: 250000, note: "Bakar ayam di rumah, undang tetangga sebelah" },
  { label: "Hadiah untuk anak", amount: 350000, note: "Sepatu bola Dimas, buku Sinta, mainan Bimo" },
];

export function rupiah(n) {
  return "Rp" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function totalPlanned() {
  return ENVELOPES.reduce((s, e) => s + e.planned, 0);
}

export function totalSpent() {
  return ENVELOPES.reduce((s, e) => s + e.spent, 0);
}

export function totalIncome() {
  return INCOME.items.reduce((s, i) => s + i.amount, 0);
}

export function totalReceived() {
  return INCOME.items.reduce((s, i) => s + i.received, 0);
}
