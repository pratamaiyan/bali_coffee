// Menghitung apakah kedai sedang buka, dari `kedai.jamBuka` dan `kedai.zonaWaktu`.

import { kedai } from "./kedai";

const namaHari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const SEHARI = 24 * 60;

/** Hari (0 = Minggu) dan menit sejak tengah malam, menurut jam di kedai. */
export type WaktuKedai = { hari: number; menit: number; label: string };

export type StatusBuka = { buka: boolean; judul: string; keterangan: string };

/** "07.00 - 22.00" menjadi menit buka dan tutup. Jam tutup lewat tengah malam dihitung ke hari berikutnya. */
export function bacaJam(jam: string) {
  const m = jam.match(/(\d{1,2})[.:](\d{2})\s*[-–]\s*(\d{1,2})[.:](\d{2})/);
  if (!m) return null;
  const buka = Number(m[1]) * 60 + Number(m[2]);
  let tutup = Number(m[3]) * 60 + Number(m[4]);
  if (tutup <= buka) tutup += SEHARI;
  return { buka, tutup };
}

const jadwalHari = (hari: number) => {
  const baris = kedai.jamBuka.find((j) => j.hariKe.includes(hari));
  return baris ? bacaJam(baris.jam) : null;
};

export const formatMenit = (menit: number) => {
  const m = menit % SEHARI;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}.${String(m % 60).padStart(2, "0")}`;
};

/** Singkatan zona waktu kedai dalam bahasa Indonesia, misalnya "WITA". */
const namaZona = (saat: Date) =>
  new Intl.DateTimeFormat("id-ID", { timeZone: kedai.zonaWaktu, timeZoneName: "short" })
    .formatToParts(saat)
    .find((b) => b.type === "timeZoneName")?.value ?? "";

/** Singkatan zona waktu untuk teks statis. Tanggalnya tetap supaya halaman bisa dibuat statis;
 *  Indonesia tidak memakai jam musim panas, jadi singkatannya tidak berubah. */
export const zonaKedai = namaZona(new Date(Date.UTC(2026, 0, 1)));

/** Mengubah waktu (misalnya `new Date()`) menjadi hari dan menit di zona waktu kedai. */
export function waktuKedai(saat: Date): WaktuKedai {
  const bagian = new Intl.DateTimeFormat("en-US", {
    timeZone: kedai.zonaWaktu,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(saat);
  const ambil = (jenis: string) => bagian.find((b) => b.type === jenis)?.value ?? "";
  const hari = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(ambil("weekday"));
  const menit = Number(ambil("hour")) * 60 + Number(ambil("minute"));
  return { hari, menit, label: `${namaHari[hari]}, ${formatMenit(menit)} ${namaZona(saat)}`.trim() };
}

/** Status kedai pada waktu tertentu, atau null jika jam buka belum bisa dibaca. */
export function statusBuka({ hari, menit }: Pick<WaktuKedai, "hari" | "menit">): StatusBuka | null {
  const terbuka = (sisa: number, tutup: number): StatusBuka =>
    sisa <= 60
      ? { buka: true, judul: "Tutup sebentar lagi", keterangan: `Pukul ${formatMenit(tutup)}` }
      : { buka: true, judul: "Buka sekarang", keterangan: `Sampai pukul ${formatMenit(tutup)}` };
  const tertutup = (keterangan: string): StatusBuka => ({ buka: false, judul: "Sedang tutup", keterangan });

  const ini = jadwalHari(hari);
  if (ini && menit >= ini.buka && menit < ini.tutup) return terbuka(ini.tutup - menit, ini.tutup);

  // Jam buka kemarin yang berlanjut lewat tengah malam.
  const kemarin = jadwalHari((hari + 6) % 7);
  if (kemarin && menit < kemarin.tutup - SEHARI) return terbuka(kemarin.tutup - SEHARI - menit, kemarin.tutup);

  if (ini && menit < ini.buka) return tertutup(`Buka lagi pukul ${formatMenit(ini.buka)}`);
  for (let selisih = 1; selisih <= 7; selisih++) {
    const hariBuka = (hari + selisih) % 7;
    const jadwal = jadwalHari(hariBuka);
    if (jadwal) {
      const kapan = selisih === 1 ? "besok" : namaHari[hariBuka];
      return tertutup(`Buka lagi ${kapan} pukul ${formatMenit(jadwal.buka)}`);
    }
  }
  return null;
}
