import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/tautan";
import HeroHalaman from "@/components/hero-halaman";
import { DaftarJamBuka, StatusBuka } from "@/components/status-buka";
import { bingkai, fotoKartu, garisTitik, pilArang, pilPutih, wadah } from "@/lib/gaya";
import { zonaKedai } from "@/lib/jam-buka";
import { formatWa, kedai } from "@/lib/kedai";
import { tautanLuar, tautanWa } from "@/lib/situs";

export const metadata: Metadata = {
  title: "Kunjungi kami",
  description: `Alamat, jam buka, dan kontak ${kedai.nama}.`,
};

const kontak = [
  ...(tautanWa ? [{ nama: "WhatsApp", isi: formatWa(kedai.whatsapp), href: tautanWa }] : []),
  ...(kedai.instagram
    ? [{ nama: "Instagram", isi: `@${kedai.instagram}`, href: `https://instagram.com/${kedai.instagram}` }]
    : []),
];

// Id diberi awalan "kunjungi-" karena halaman lain tetap terpasang di latar (lihat CLAUDE.md).
export default function HalamanKunjungi() {
  return (
    <>
      <HeroHalaman judul="Kunjungi kami" foto={kedai.foto.kunjungi} />

      <div className={`${wadah} flex flex-col gap-10 py-16 lg:gap-14 lg:py-24`}>
        {/* Sama seperti kartu kategori arang di halaman Menu: foto di kiri, label di pojok foto. */}
        <section
          aria-labelledby="kunjungi-alamat"
          className={`${bingkai} muncul group grid bg-arang text-white md:grid-cols-[5fr_7fr]`}
        >
          <div className="relative aspect-5/4 overflow-hidden sm:aspect-4/3 md:aspect-auto md:min-h-120">
            <Image
              src={kedai.foto.suasana}
              alt="Suasana di dalam kedai"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className={fotoKartu}
            />
            <StatusBuka />
          </div>
          <div className="flex flex-col justify-center gap-9 px-5 py-10 sm:px-12 lg:px-16 lg:py-16">
            <div>
              <h2 id="kunjungi-alamat" className="font-serif text-5xl leading-none lg:text-6xl">
                Alamat
              </h2>
              <address className="mt-6 text-xl not-italic">{kedai.alamat}</address>
              <p className="mt-4 max-w-lg text-white/70">{kedai.catatanKunjungan}</p>
            </div>
            {kedai.peta && (
              <a href={kedai.peta} {...tautanLuar} className={`${pilPutih} self-start`}>
                Petunjuk arah
              </a>
            )}
          </div>
        </section>

        <div className={`${bingkai} muncul grid bg-krem md:grid-cols-2`}>
          <section aria-labelledby="kunjungi-jam" className="px-5 py-10 sm:px-12 lg:px-16 lg:py-14">
            <h2 id="kunjungi-jam" className="font-serif text-4xl leading-tight">
              Jam buka
            </h2>
            <div className="mt-5">
              <DaftarJamBuka />
            </div>
            {zonaKedai && <p className="mt-5 text-abu">Semua jam memakai waktu setempat ({zonaKedai}).</p>}
          </section>

          <section
            aria-labelledby="kunjungi-kontak"
            className="flex flex-col gap-6 border-t border-arang/15 px-5 py-10 sm:px-12 md:border-t-0 md:border-l lg:px-16 lg:py-14"
          >
            <h2 id="kunjungi-kontak" className="font-serif text-4xl leading-tight">
              Kontak
            </h2>
            {kontak.length > 0 && (
              <ul className="-mt-1 flex flex-col gap-1">
                {kontak.map(({ nama, isi, href }) => (
                  // Di HP sempit, nilai yang tidak muat pindah utuh ke baris berikutnya, rata kanan.
                  // wrap-anywhere hanya dipakai jika nilainya sendiri lebih lebar dari kartu.
                  <li key={nama} className="flex flex-wrap items-baseline-last gap-x-2 py-2.5">
                    <span>{nama}</span>
                    <span aria-hidden="true" className={garisTitik} />
                    <a
                      href={href}
                      {...tautanLuar}
                      className="ml-auto min-w-0 text-right underline underline-offset-4 wrap-anywhere hover:no-underline"
                    >
                      {isi}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-auto flex flex-col gap-4">
              <p className="text-abu">Pesan dulu lewat website, pesanan disiapkan sebelum Anda tiba.</p>
              <Link href="/pesan" className={`${pilArang} self-start`}>
                Pesan sekarang
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
