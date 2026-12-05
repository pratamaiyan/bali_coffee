import Image from "next/image";
import Link from "@/components/tautan";
import BarisMenu from "@/components/baris-menu";
import GelasTakaran from "@/components/gelas-takaran";
import IkonKeunggulan from "@/components/ikon-keunggulan";
import LabelFavorit from "@/components/label-favorit";
import TeksBertahap from "@/components/teks-bertahap";
import {
  bingkai,
  fotoKartu,
  judulBagian,
  nadaKategori,
  pilArang,
  pilGarisArang,
  pilPutih,
  tunda,
  urut,
  wadah,
} from "@/lib/gaya";
import { daftarMenu, kedai, keunggulan } from "@/lib/kedai";
import { tautanLuar, tautanWa } from "@/lib/situs";

/** Jumlah menu yang tampil di setiap kartu beranda; sisanya ada di halaman Menu. */
const MENU_PER_KARTU = 4;

const minumanBertakaran = daftarMenu
  .flatMap((k) => k.item)
  .filter((m) => m.takaran);

const caraPesan = [
  {
    judul: "Pesan di website",
    teks: "Pilih menu dan jam ambil, lalu kirim pesanan ke WhatsApp kami. Pesanan disiapkan sebelum Anda tiba.",
    foto: kedai.foto.pesan,
    tombol: (
      <Link href="/pesan" className={pilPutih}>
        Pesan sekarang
      </Link>
    ),
  },
  ...(tautanWa
    ? [
        {
          judul: "Chat langsung",
          teks: "Untuk permintaan khusus atau pesanan dalam jumlah besar, kirim pesan ke kami.",
          foto: kedai.foto.chat,
          tombol: (
            <a href={tautanWa} {...tautanLuar} className={pilPutih}>
              Chat lewat WhatsApp
            </a>
          ),
        },
      ]
    : []),
];

export default function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-[480px] items-center justify-center overflow-hidden px-5 py-24 text-center text-white sm:min-h-[660px]">
        <Image
          src={kedai.foto.hero}
          alt=""
          fill
          preload
          sizes="100vw"
          className="zoom-pelan -z-10 object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/45" />
        <div className="flex flex-col items-center gap-9">
          <h1 className="max-w-4xl font-serif text-[2.75rem] leading-[1.15] text-balance sm:text-6xl lg:text-[4.85rem]">
            <TeksBertahap teks={`Selamat datang di ${kedai.nama}`} />
          </h1>
          <Link href="/menu" className={`${pilPutih} tampil-lambat`} style={tunda(0.9)}>
            Lihat menu
          </Link>
        </div>
      </section>

      <section id="tentang" className={`${wadah} py-16 lg:py-24`}>
        <div className="muncul mx-auto max-w-3xl text-center">
          <h2 className={judulBagian}>Tempat singgah yang hangat</h2>
          <p className="mt-6 text-lg leading-relaxed">{kedai.tentang}</p>
        </div>

        <div id="jam-buka" className="mt-14 grid items-center gap-12 md:mt-24 md:grid-cols-2">
          <div className={`${bingkai} muncul group relative aspect-[4/3] bg-krem`}>
            <Image
              src={kedai.foto.suasana}
              alt="Suasana di dalam kedai"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className={fotoKartu}
            />
          </div>

          <div className="muncul flex flex-col items-center gap-8 text-center text-lg" style={urut(1)}>
            <div>
              <p className="font-medium uppercase">{kedai.nama}</p>
              <address className="not-italic uppercase">{kedai.alamat}</address>
            </div>
            <p className="max-w-md">{kedai.catatanKunjungan}</p>
            <div>
              <h3 className="font-medium uppercase">Jam buka</h3>
              <dl className="mt-1 flex flex-col gap-4">
                {kedai.jamBuka.map(({ hari, jam }) => (
                  <div key={hari}>
                    <dt>{hari}</dt>
                    <dd className="tabular-nums">{jam}</dd>
                  </div>
                ))}
              </dl>
            </div>
            {(kedai.peta || tautanWa) && (
              <div className="flex flex-wrap justify-center gap-3">
                {kedai.peta && (
                  <a href={kedai.peta} {...tautanLuar} className={pilArang}>
                    Petunjuk arah
                  </a>
                )}
                {tautanWa && (
                  <a href={tautanWa} {...tautanLuar} className={pilGarisArang}>
                    Chat lewat WhatsApp
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="menu" className={`${wadah} py-16 lg:py-24`}>
        <div className="muncul text-center">
          <h2 className={judulBagian}>Menu kami</h2>
          <p className="mt-4 text-lg">Kopi, minuman lain, makanan, dan camilan hangat.</p>
        </div>
        {/* Versi ringkas kartu halaman Menu: warna dan sisi foto sama, hanya beberapa menu pertama. */}
        <div className="mt-12 grid gap-6 xl:grid-cols-2">
          {daftarMenu.map(({ id, kategori, foto, item }, i) => {
            const { gelap, latar, redup } = nadaKategori(i);
            const andalan = item.find((m) => m.andalan);
            const kolom = !foto ? "" : gelap ? "sm:grid-cols-[3fr_5fr]" : "sm:grid-cols-[5fr_3fr]";

            return (
              <article
                key={id}
                className={`${bingkai} muncul group grid ${kolom} ${latar}`}
                style={urut(i % 2)}
              >
                <div className="flex flex-col gap-6 px-5 py-8 sm:px-8 sm:py-9">
                  <h3 className="font-serif text-[2rem] leading-tight">{kategori}</h3>
                  <ul className="flex flex-col gap-4">
                    {item.slice(0, MENU_PER_KARTU).map((m) => (
                      <BarisMenu key={m.nama} menu={m} redup={redup} />
                    ))}
                  </ul>
                  {item.length > MENU_PER_KARTU && (
                    <Link
                      href={`/menu#menu-${id}`}
                      // py-2 memperbesar area ketuk; -mb-2 menjaga posisi teksnya tetap.
                      className={`mt-auto -mb-2 self-start py-2 text-sm underline underline-offset-4 ${gelap ? "text-white/80 hover:text-white" : "text-arang/80 hover:text-arang"}`}
                    >
                      Lihat {item.length - MENU_PER_KARTU} menu lainnya
                    </Link>
                  )}
                </div>
                {foto && (
                  <div
                    className={`relative order-first aspect-5/4 overflow-hidden sm:aspect-auto sm:min-h-72 ${gelap ? "" : "sm:order-last"}`}
                  >
                    <Image
                      src={foto}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 20vw, (min-width: 640px) 40vw, 100vw"
                      className={fotoKartu}
                    />
                    {andalan && <LabelFavorit menu={andalan} />}
                  </div>
                )}
              </article>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <Link href="/menu" className={pilGarisArang}>
            Lihat menu lengkap
          </Link>
        </div>
      </section>

      <section className={`${wadah} pb-16 lg:pb-24`}>
        <div className="muncul text-center">
          <h2 className={judulBagian}>Pesan dulu, ambil tanpa antre</h2>
          <p className="mt-4 text-lg">Dua cara memesan sebelum datang ke kedai.</p>
        </div>
        <div className={`mt-12 grid gap-6 ${caraPesan.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-2xl"}`}>
          {caraPesan.map(({ judul, teks, foto, tombol }, i) => (
            <article
              key={judul}
              className={`${bingkai} muncul group flex flex-col bg-arang text-white`}
              style={urut(i)}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-krem">
                <Image src={foto} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className={fotoKartu} />
              </div>
              <div className="flex flex-1 flex-col items-center gap-5 px-6 py-10 text-center sm:px-12">
                <h3 className="font-serif text-4xl leading-tight">{judul}</h3>
                <p className="max-w-md">{teks}</p>
                <div className="mt-auto pt-2">{tombol}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="isi-gelas" className="bg-arang text-white">
        <div className={`${wadah} grid grid-cols-1 md:grid-cols-2`}>
          <GelasTakaran minuman={minumanBertakaran}>
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl lg:text-[3.5rem]">
              Lihat isi gelasnya
            </h2>
            <p className="text-lg">Pilih minuman untuk melihat takarannya sebelum memesan.</p>
          </GelasTakaran>
        </div>
      </section>

      <section className={`${wadah} py-16 lg:py-24`}>
        <div className="muncul text-center">
          <h2 className={judulBagian}>Hal kecil yang kami jaga</h2>
          <p className="mt-4 text-lg">Supaya setiap kunjungan terasa nyaman.</p>
        </div>
        <ul className="mt-12 grid gap-14 md:grid-cols-3">
          {keunggulan.map(({ ikon, judul, teks }, i) => (
            <li key={judul} className="muncul group flex flex-col items-center text-center" style={urut(i)}>
              <IkonKeunggulan
                ikon={ikon}
                className="size-40 motion-safe:transition-[translate] motion-safe:duration-700 motion-safe:ease-[var(--halus)] motion-safe:group-hover:-translate-y-1.5"
              />
              <h3 className="mt-6 font-serif text-2xl">{judul}</h3>
              <p className="mt-3 max-w-xs text-abu">{teks}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
