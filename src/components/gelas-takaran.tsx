"use client";

import { useState, type ReactNode } from "react";
import { bahan, formatHarga, type Menu } from "@/lib/kedai";

// Mengisi dua kolom pita gelap: kiri teks dan pilihan, kanan gambar gelas.
export default function GelasTakaran({
  minuman,
  children,
}: {
  minuman: Menu[];
  children: ReactNode;
}) {
  const [dipilih, setDipilih] = useState(0);
  const aktif = minuman[dipilih];

  // Label ditulis dari permukaan ke dasar, sama seperti yang terlihat di gelas.
  const isi = bahan.filter((b) => aktif.takaran?.[b.id]).reverse();

  return (
    <>
      <div className="flex flex-col items-start justify-center gap-7 py-16 md:py-24 md:pr-14">
        {children}

        <fieldset className="flex flex-wrap gap-3">
          <legend className="sr-only">Pilih minuman untuk melihat takarannya</legend>
          {minuman.map((m, i) => (
            <label
              key={m.nama}
              className="cursor-pointer rounded-full border-2 border-white/70 px-5 py-2 hover:border-white has-checked:border-white has-checked:bg-white has-checked:text-arang has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-fokus"
            >
              <input
                type="radio"
                name="minuman"
                className="sr-only"
                checked={i === dipilih}
                onChange={() => setDipilih(i)}
              />
              {m.nama}
            </label>
          ))}
        </fieldset>

        <p aria-live="polite" className="min-h-20">
          <span className="block font-serif text-2xl">
            {aktif.nama}, {formatHarga(aktif.harga)}
          </span>
          <span className="mt-1 block text-white/75">{aktif.keterangan}</span>
        </p>
      </div>

      {/* flex-wrap: di HP yang sangat sempit, daftar bahan turun ke bawah gelas. */}
      <div className="mb-16 flex flex-wrap items-end justify-center gap-6 rounded-lg bg-krem px-6 py-14 text-arang md:mb-0 md:rounded-none md:py-20">
        <div aria-hidden="true" className="relative shrink-0">
          {!aktif.es && (
            <svg
              viewBox="0 0 120 60"
              className="absolute bottom-full left-1/2 mb-1 w-36 -translate-x-1/2 text-arang/40"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            >
              <path d="M40 56c-8-10 8-18 0-28s8-18 0-26" />
              <path d="M60 56c-8-10 8-18 0-28s8-18 0-26" />
              <path d="M80 56c-8-10 8-18 0-28s8-18 0-26" />
            </svg>
          )}
          <div className="relative h-72 w-44 bg-arang/30 [clip-path:polygon(0_0,100%_0,86%_100%,14%_100%)] sm:h-96 sm:w-60">
            <div className="absolute inset-x-[3px] top-0 bottom-[10px] flex flex-col-reverse overflow-hidden bg-krem [clip-path:polygon(0_0,100%_0,86.5%_100%,13.5%_100%)]">
              {bahan.map((b, i) => (
                <div
                  key={b.id}
                  className="w-full shrink-0 transition-[height] duration-500 ease-out motion-reduce:transition-none"
                  style={{
                    height: `${aktif.takaran?.[b.id] ?? 0}%`,
                    backgroundColor: b.warna,
                    // Lapisan bawah berubah lebih dulu, seperti sedang dituang.
                    transitionDelay: `${i * 70}ms`,
                  }}
                />
              ))}
              {aktif.es && (
                <div className="absolute inset-0">
                  <span className="absolute top-[22%] left-[22%] size-12 rotate-12 rounded-lg border-2 border-white/60 bg-white/25 sm:size-14" />
                  <span className="absolute top-[34%] left-[52%] size-11 -rotate-[18deg] rounded-lg border-2 border-white/60 bg-white/25 sm:size-13" />
                  <span className="absolute top-[50%] left-[30%] size-10 rotate-[34deg] rounded-lg border-2 border-white/60 bg-white/25 sm:size-12" />
                </div>
              )}
            </div>
          </div>
        </div>

        <ul className="flex w-28 flex-col gap-2 pb-3" aria-label="Isi gelas">
          {isi.map((b) => (
            <li key={b.id} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-3 shrink-0 rounded-full ring-1 ring-arang/25"
                style={{ backgroundColor: b.warna }}
              />
              {b.nama}
            </li>
          ))}
          {aktif.es && (
            <li className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-3 shrink-0 rounded-sm border border-arang/60"
              />
              Es batu
            </li>
          )}
        </ul>
      </div>
    </>
  );
}
