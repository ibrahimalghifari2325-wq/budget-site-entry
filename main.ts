// Satu Atap — pengantar entri untuk bounty situs budget rumah tangga.
//
// Tugas program ini ada tiga:
//   1. Menyalin situs statis (app/) dan tangkapan layarnya (screenshots/)
//      ke direktori keluaran, apa adanya.
//   2. Meminta pustaka buildDossier dari kit untuk menulis dossier.json
//      dari isi direktori keluaran itu.
//   3. Keluar dengan kode 0 bila semuanya beres.
//
// Program ini tidak memakai jaringan dan hanya memakai pustaka standar
// Node plus pembantu buildDossier yang ikut di vendor/.
//
// Tentang jalur: penilai menjalankan program sebagai `node /bot/main.ts`
// dari direktori kerja yang BUKAN repositori, jadi situs tidak boleh
// dicari dari direktori kerja. Direktori repositori diambil dari
// lokasi berkas ini sendiri, atau dari $MAKEFUN_BOT_DIR bila diset.

import { cpSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoDir = process.env.MAKEFUN_BOT_DIR || dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./output";

// Menyalin satu pohon direktori dengan nama entri terurut, supaya
// hasilnya sama pada setiap jalan.
function copySorted(src, dst) {
  mkdirSync(dst, { recursive: true });
  for (const name of readdirSync(src).sort()) {
    const from = join(src, name);
    const to = join(dst, name);
    if (statSync(from).isDirectory()) {
      copySorted(from, to);
    } else {
      cpSync(from, to);
    }
  }
}

mkdirSync(outDir, { recursive: true });
copySorted(join(repoDir, "app"), join(outDir, "app"));
copySorted(join(repoDir, "screenshots"), join(outDir, "screenshots"));

// buildDossier mengembalikan byte dossier secara langsung: tulis
// byte itu apa adanya. Dossier harus sama persis dengan yang ditulis
// pustaka, jadi jangan diurai lalu ditulis ulang.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log("wrote", join(outDir, "dossier.json"), dossier.length, "bytes");
