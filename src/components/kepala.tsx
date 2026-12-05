import Link from "@/components/tautan";
import TautanNav from "@/components/tautan-nav";
import { pilGarisPutih, pilPutih, wadah } from "@/lib/gaya";
import { kedai } from "@/lib/kedai";
import { navigasi, tautanLuar } from "@/lib/situs";

// Pita pengumuman dan header, dipakai di semua halaman.
export default function Kepala() {
  return (
    <>
      {kedai.pengumuman && (
        <p className="bg-krem px-5 py-2.5 text-center text-sm tracking-wide uppercase">
          {kedai.pengumuman}
        </p>
      )}

      <header className="bg-arang text-white">
        <div className={`${wadah} flex items-center justify-between gap-6 py-6 sm:py-8`}>
          <Link href="/" className="font-serif text-2xl tracking-[0.14em] uppercase sm:text-[2rem]">
            {kedai.nama}
          </Link>
          <div className="hidden gap-3 sm:flex">
            {kedai.peta && (
              <a href={kedai.peta} {...tautanLuar} className={pilGarisPutih}>
                Petunjuk arah
              </a>
            )}
            <Link href="/pesan" className={pilPutih}>
              Pesan sekarang
            </Link>
          </div>
        </div>
        <nav aria-label="Utama" className="border-t border-white/15">
          <ul className={`${wadah} flex flex-wrap gap-x-5 gap-y-2 py-5 font-medium sm:gap-x-10 sm:text-xl`}>
            {navigasi.map(({ label, href }) => (
              <li key={href}>
                <TautanNav href={href} className="garis-nav">
                  {label}
                </TautanNav>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
