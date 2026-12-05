"use client";

import { useSyncExternalStore } from "react";
import { garisTitik } from "@/lib/gaya";
import { statusBuka, waktuKedai } from "@/lib/jam-buka";
import { kedai } from "@/lib/kedai";

// Menit sekarang, diperbarui setiap 30 detik. Di server nilainya null, jadi jam hanya dibaca di
// browser dan halaman tetap bisa dibuat statis; status muncul setelah halaman dimuat.
const langganan = (ubah: () => void) => {
  const jeda = setInterval(ubah, 30_000);
  return () => clearInterval(jeda);
};
const menitSekarang = () => Math.floor(Date.now() / 60_000);
const diServer = () => null;

function useWaktuKedai() {
  const menit = useSyncExternalStore(langganan, menitSekarang, diServer);
  return menit === null ? null : waktuKedai(new Date(menit * 60_000));
}

// Kartu kecil di pojok kiri bawah foto: buka atau tutup, menurut jam di kedai. Induknya harus `relative`.
export function StatusBuka() {
  const waktu = useWaktuKedai();
  const status = waktu && statusBuka(waktu);
  if (!waktu || !status) return null;

  return (
    <div className="tampil-lambat absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-md bg-white px-4 py-3 text-arang sm:bottom-6 sm:left-6 sm:max-w-xs sm:px-5 sm:py-4">
      <p className="text-sm text-abu tabular-nums">{waktu.label}</p>
      <p className="mt-1 flex items-center gap-2.5 font-serif text-xl leading-tight sm:text-2xl">
        <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${status.buka ? "bg-buka" : "bg-abu"}`} />
        {status.judul}
      </p>
      <p className="mt-1 tabular-nums">{status.keterangan}</p>
    </div>
  );
}

// Daftar jam buka dengan garis titik-titik; baris yang berlaku hari ini disorot setelah halaman dimuat.
export function DaftarJamBuka() {
  const waktu = useWaktuKedai();

  return (
    <ul className="flex flex-col gap-1">
      {kedai.jamBuka.map(({ hari, hariKe, jam }) => {
        const hariIni = waktu !== null && hariKe.includes(waktu.hari);
        return (
          <li
            key={hari}
            className={`-mx-3 flex items-baseline-last gap-2 rounded-md px-3 py-2.5 transition-colors duration-300 ${hariIni ? "bg-white font-bold" : ""}`}
          >
            <span>
              {hari}
              {hariIni && <span className="sr-only"> (hari ini)</span>}
            </span>
            <span aria-hidden="true" className={garisTitik} />
            <span className="whitespace-nowrap tabular-nums">{jam}</span>
          </li>
        );
      })}
    </ul>
  );
}
