import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/tautan";
import BarisMenu from "@/components/baris-menu";
import HeroHalaman from "@/components/hero-halaman";
import LabelFavorit from "@/components/label-favorit";
import NavKategori from "@/components/nav-kategori";
import { bingkai, fotoKartu, nadaKategori, pilArang, pilGarisArang, pilPutih, wadah } from "@/lib/gaya";
import { daftarMenu, kedai } from "@/lib/kedai";

export const metadata: Metadata = {
  title: "Menu",
  description: `Menu kopi, minuman lain, makanan, dan camilan di ${kedai.nama}, lengkap dengan harga.`,
};

export default function HalamanMenu() {
  return (
    <>
      <HeroHalaman judul="Menu kami" foto={kedai.foto.menu} />

      <div className={`${wadah} flex flex-col gap-10 py-16 lg:gap-14 lg:py-24`}>
        <NavKategori awalan="menu" />
        {daftarMenu.map(({ id, kategori, pengantar, foto, item }, i) => {
          const { gelap, latar, redup } = nadaKategori(i);
          const andalan = item.find((m) => m.andalan);
          const kolom = !foto ? "" : gelap ? "md:grid-cols-[5fr_7fr]" : "md:grid-cols-[7fr_5fr]";

          return (
            <section
              key={id}
              id={`menu-${id}`}
              aria-labelledby={`judul-menu-${id}`}
              // scroll-mt lebih besar karena efek `muncul` masih menggeser kartu saat browser menggulir ke sini.
              className={`${bingkai} muncul group grid scroll-mt-10 ${kolom} ${latar}`}
            >
              <div className="flex flex-col gap-9 px-5 py-10 sm:px-12 lg:px-16 lg:py-16">
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 id={`judul-menu-${id}`} className="font-serif text-5xl leading-none lg:text-6xl">
                      {kategori}
                    </h2>
                    <p className={`whitespace-nowrap text-sm tabular-nums ${redup}`}>{item.length} menu</p>
                  </div>
                  <p className="mt-5 max-w-lg text-lg">{pengantar}</p>
                </div>

                <ul className="flex flex-col gap-5">
                  {item.map((m) => (
                    <BarisMenu key={m.nama} menu={m} redup={redup} />
                  ))}
                </ul>

                <Link href={`/pesan#pesan-${id}`} className={`${gelap ? pilPutih : pilArang} self-start`}>
                  Pesan sekarang
                </Link>
              </div>

              {foto && (
                <div
                  className={`relative order-first aspect-5/4 overflow-hidden sm:aspect-4/3 md:aspect-auto md:min-h-120 ${gelap ? "" : "md:order-last"}`}
                >
                  <Image src={foto} alt="" fill sizes="(min-width: 768px) 45vw, 100vw" className={fotoKartu} />
                  {andalan && <LabelFavorit menu={andalan} besar />}
                </div>
              )}
            </section>
          );
        })}

        <div className="text-center">
          <Link href="/#isi-gelas" className={pilGarisArang}>
            Lihat isi gelasnya
          </Link>
        </div>
      </div>
    </>
  );
}
