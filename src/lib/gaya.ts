// Kelas Tailwind yang dipakai bersama di banyak halaman.

import type { CSSProperties } from "react";

/** Penundaan animasi `tampil-lambat`, dalam detik. */
export const tunda = (detik: number) => ({ "--tunda": `${detik}s` }) as CSSProperties;

/** Urutan elemen `muncul` dalam satu baris, supaya munculnya bergantian. */
export const urut = (ke: number) => ({ "--urut": ke }) as CSSProperties;

/** Foto di dalam bingkai: menyusut saat digulir masuk dan membesar sedikit saat kartunya disorot. */
export const fotoKartu =
  "foto-masuk object-cover motion-safe:transition-[scale] motion-safe:duration-1000 motion-safe:ease-[var(--halus)] motion-safe:group-hover:scale-[1.03]";

/** Warna kartu kategori menu, bergantian arang dan krem. Urutannya sama di beranda dan halaman
 *  Menu, jadi kategori yang sama selalu berwarna sama. Di kartu arang, foto ada di kiri. */
export const nadaKategori = (ke: number) => {
  const gelap = ke % 2 === 0;
  return {
    gelap,
    latar: gelap ? "bg-arang text-white" : "bg-krem",
    redup: gelap ? "text-white/70" : "text-abu",
  };
};

/** Garis titik-titik ala buku menu di antara nama dan harga. Induknya flex atau grid dengan
 *  perataan baseline (`items-baseline-last`), supaya garisnya duduk di garis dasar teks. */
export const garisTitik =
  "min-w-3 flex-1 translate-y-[-0.3em] border-b-2 border-dotted border-current opacity-35";

export const wadah = "mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10";
export const judulBagian = "font-serif text-4xl leading-tight sm:text-[2.65rem]";
export const bingkai = "overflow-hidden rounded-lg border-[3px] border-arang";

const pil =
  "inline-flex items-center justify-center rounded-full px-9 py-3 text-center text-lg transition-[color,background-color,border-color,scale] duration-200 active:scale-[0.97]";
export const pilPutih = `${pil} bg-white text-arang hover:bg-krem`;
export const pilArang = `${pil} bg-arang text-white hover:bg-black`;
export const pilGarisPutih = `${pil} border-2 border-white/80 text-white hover:border-white`;
export const pilGarisArang = `${pil} border-2 border-arang hover:bg-arang hover:text-white`;
