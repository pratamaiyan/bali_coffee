import Link from "@/components/tautan";
import Lencana from "@/components/lencana";
import { wadah } from "@/lib/gaya";
import { formatWa, kedai } from "@/lib/kedai";
import { navigasi, tautanLuar, tautanWa } from "@/lib/situs";

const garisBawah = "underline underline-offset-4 hover:no-underline";

// Footer dan tombol kembali ke atas, dipakai di semua halaman.
export default function Kaki() {
  return (
    <>
      <footer className="bg-arang text-white">
        <div className={`${wadah} grid gap-12 py-16 md:grid-cols-3 lg:py-20`}>
          <div className="flex justify-center md:justify-start">
            <Lencana />
          </div>

          <div>
            <h2 className="font-serif text-[1.75rem]">Lokasi &amp; jam buka</h2>
            <div className="mt-5 flex flex-col gap-5">
              <div>
                <h3 className="font-bold">Alamat</h3>
                <address className="not-italic">{kedai.alamat}</address>
                {tautanWa && (
                  <p>
                    WhatsApp{" "}
                    <a href={tautanWa} {...tautanLuar} className={garisBawah}>
                      {formatWa(kedai.whatsapp)}
                    </a>
                  </p>
                )}
              </div>
              <div>
                <h3 className="font-bold">Jam buka</h3>
                <ul>
                  {kedai.jamBuka.map(({ hari, jam }) => (
                    <li key={hari}>
                      {hari}: <span className="tabular-nums">{jam}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-[1.75rem]">Tautan</h2>
            <ul className="mt-5 flex flex-col gap-2">
              {navigasi.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className={garisBawah}>
                    {label}
                  </Link>
                </li>
              ))}
              {kedai.instagram && (
                <li>
                  <a href={`https://instagram.com/${kedai.instagram}`} {...tautanLuar} className={garisBawah}>
                    Instagram @{kedai.instagram}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/15">
          <p className={`${wadah} py-6`}>&copy; {kedai.nama}</p>
        </div>
      </footer>

      <a
        href="#top"
        aria-label="Kembali ke atas"
        className="ke-atas fixed right-5 bottom-5 z-10 grid size-11 place-items-center rounded-full border border-arang/30 bg-white text-arang"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 15 6-6 6 6" />
        </svg>
      </a>
    </>
  );
}
