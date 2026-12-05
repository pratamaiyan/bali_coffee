import type { Metadata } from "next";
import Link from "@/components/tautan";
import { pilArang, pilGarisArang, wadah } from "@/lib/gaya";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
};

export default function TidakDitemukan() {
  return (
    <section className={`${wadah} flex flex-col items-center gap-6 py-24 text-center lg:py-32`}>
      <h1 className="font-serif text-5xl leading-tight sm:text-6xl">Halaman tidak ditemukan</h1>
      <p className="max-w-md text-lg">
        Alamat yang Anda buka tidak ada di website ini. Lihat menu kami atau kembali ke beranda.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/menu" className={pilArang}>
          Lihat menu
        </Link>
        <Link href="/" className={pilGarisArang}>
          Ke beranda
        </Link>
      </div>
    </section>
  );
}
