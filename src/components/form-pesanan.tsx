"use client";

import Image from "next/image";
import { useId, useRef, useState, type FormEvent } from "react";
import NavKategori from "@/components/nav-kategori";
import { bingkai, garisTitik, nadaKategori, pilArang } from "@/lib/gaya";
import { daftarMenu, formatHarga, kedai } from "@/lib/kedai";

const BATAS_PER_MENU = 20;

const kolomIsian =
  "w-full rounded-lg border-2 border-arang/30 bg-white px-4 py-3 text-base focus-visible:border-arang";

const tombolJumlah =
  "grid size-10 shrink-0 place-items-center rounded-full transition-[scale,background-color] active:scale-90";

// Daftar menu dengan tombol jumlah, ringkasan pesanan, dan pengiriman ke WhatsApp.
export default function FormPesanan() {
  const [jumlah, setJumlah] = useState<Record<string, number>>({});
  const [nama, setNama] = useState("");
  const [jam, setJam] = useState("");
  const [catatan, setCatatan] = useState("");
  const [galat, setGalat] = useState("");
  const [terkirim, setTerkirim] = useState(false);
  // Bertambah setiap kali kiriman ditolak, supaya pesan galat dianimasikan ulang.
  const [percobaan, setPercobaan] = useState(0);
  const kolomNama = useRef<HTMLInputElement>(null);
  const id = useId();

  const dipesan = daftarMenu
    .flatMap((k) => k.item)
    .filter((m) => (jumlah[m.nama] ?? 0) > 0);
  const banyak = dipesan.reduce((s, m) => s + jumlah[m.nama], 0);
  const total = dipesan.reduce((s, m) => s + jumlah[m.nama] * m.harga, 0);

  function ubah(namaMenu: string, selisih: number) {
    setGalat("");
    setTerkirim(false);
    setJumlah((j) => ({
      ...j,
      [namaMenu]: Math.min(BATAS_PER_MENU, Math.max(0, (j[namaMenu] ?? 0) + selisih)),
    }));
  }

  function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (dipesan.length === 0) {
      setGalat("Pilih minimal satu menu dengan tombol + sebelum mengirim pesanan.");
      setPercobaan((n) => n + 1);
      return;
    }
    if (!nama.trim()) {
      setGalat("Tulis nama Anda supaya kami bisa memanggil saat pesanan siap.");
      setPercobaan((n) => n + 1);
      kolomNama.current?.focus();
      return;
    }
    setGalat("");

    const pesan = [
      `Halo ${kedai.nama}, saya mau pesan untuk diambil:`,
      "",
      ...dipesan.map((m) => `${jumlah[m.nama]}x ${m.nama} - ${formatHarga(jumlah[m.nama] * m.harga)}`),
      "",
      `Total: ${formatHarga(total)}`,
      `Nama: ${nama.trim()}`,
      `Jam ambil: ${jam ? jam.replace(":", ".") : "secepatnya"}`,
      ...(catatan.trim() ? [`Catatan: ${catatan.trim()}`] : []),
    ].join("\n");

    window.open(
      `https://wa.me/${kedai.whatsapp}?text=${encodeURIComponent(pesan)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setTerkirim(true);
  }

  return (
    <form onSubmit={kirim} noValidate className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start">
      <div className="flex flex-col gap-8">
        <NavKategori awalan="pesan" />
        {daftarMenu.map(({ id: idKategori, kategori, foto, item }, i) => {
          // Warna kartu sama dengan kartu kategori di beranda dan halaman Menu.
          const { gelap, latar, redup } = nadaKategori(i);
          const tombolKurang = gelap
            ? "border-white text-white hover:bg-white/10 disabled:border-white/25 disabled:text-white/30"
            : "border-arang hover:bg-white disabled:border-arang/20 disabled:text-arang/30";
          const tombolTambah = gelap ? "bg-white text-arang hover:bg-krem" : "bg-arang text-white hover:bg-black";

          return (
            <section
              key={idKategori}
              id={`pesan-${idKategori}`}
              aria-labelledby={`${id}-${idKategori}`}
              className={`${bingkai} scroll-mt-6 ${latar}`}
            >
              <div className="flex items-center gap-4 px-4 py-5 sm:px-8 sm:py-6">
                {foto && (
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-md sm:size-14">
                    <Image src={foto} alt="" fill sizes="56px" className="object-cover" />
                  </div>
                )}
                <h2 id={`${id}-${idKategori}`} className="font-serif text-3xl sm:text-4xl">
                  {kategori}
                </h2>
                <p className={`ml-auto whitespace-nowrap text-sm tabular-nums ${redup}`}>{item.length} menu</p>
              </div>

              <ul className={`divide-y border-t ${gelap ? "divide-white/15 border-white/15" : "divide-arang/15 border-arang/15"}`}>
                {item.map((m) => {
                  const n = jumlah[m.nama] ?? 0;
                  return (
                    <li
                      key={m.nama}
                      // Baris yang sudah dipilih sedikit lebih terang supaya mudah ditemukan lagi.
                      className={`baris-pesan px-4 py-4 transition-colors duration-300 sm:px-8 ${n > 0 ? (gelap ? "bg-white/8" : "bg-white/70") : ""}`}
                    >
                      <p className="font-medium [grid-area:nama]">
                        {m.nama}
                        {m.andalan && (
                          <span
                            className={`ml-2 inline-block rounded-full border px-2 text-xs font-normal ${gelap ? "border-white/35" : "border-arang/25"} ${redup}`}
                          >
                            Favorit
                          </span>
                        )}
                      </p>
                      <span aria-hidden="true" className={`hidden [grid-area:titik] md:block ${garisTitik}`} />
                      <p className="mt-2 whitespace-nowrap tabular-nums [grid-area:harga] md:mt-0">
                        {formatHarga(m.harga)}
                      </p>
                      <p className={`mt-0.5 text-sm [grid-area:ket] ${redup}`}>{m.keterangan}</p>
                      <div className="flex items-center gap-2 [grid-area:aksi] md:ml-4 md:gap-3 md:self-center">
                        <button
                          type="button"
                          onClick={() => ubah(m.nama, -1)}
                          disabled={n === 0}
                          aria-label={`Kurangi ${m.nama}`}
                          className={`${tombolJumlah} border-2 disabled:hover:bg-transparent ${tombolKurang}`}
                        >
                          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                            <path d="M5 12h14" />
                          </svg>
                        </button>
                        <span aria-live="polite" className="w-6 text-center text-lg tabular-nums">
                          <span key={n} className={`ganti inline-block ${n > 0 ? "font-bold" : redup}`}>
                            {n}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => ubah(m.nama, 1)}
                          disabled={n === BATAS_PER_MENU}
                          aria-label={`Tambah ${m.nama}`}
                          className={`${tombolJumlah} disabled:opacity-30 ${tombolTambah}`}
                        >
                          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      <aside
        id="ringkasan"
        aria-labelledby={`${id}-ringkasan`}
        className={`${bingkai} scroll-mt-6 lg:sticky lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto`}
      >
        <div className="flex items-baseline justify-between gap-4 bg-arang px-6 py-5 text-white">
          <h2 id={`${id}-ringkasan`} className="font-serif text-2xl">
            Pesanan Anda
          </h2>
          {banyak > 0 && <p className="text-sm tabular-nums text-white/70">{banyak} item</p>}
        </div>
        <div className="flex flex-col gap-5 p-6">
          {dipesan.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {dipesan.map((m) => (
                <li key={m.nama} className="geser-masuk flex items-baseline-last gap-2">
                  <span>
                    {jumlah[m.nama]}× {m.nama}
                  </span>
                  <span aria-hidden="true" className={garisTitik} />
                  <span className="whitespace-nowrap tabular-nums">
                    {formatHarga(jumlah[m.nama] * m.harga)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-abu">
              Belum ada menu yang dipilih. Tekan tombol + di samping menu untuk menambahkannya.
            </p>
          )}

          <p className="flex justify-between border-t border-arang/15 pt-4 text-lg font-bold">
            <span>Total</span>
            <span key={total} className="ganti inline-block tabular-nums">
              {formatHarga(total)}
            </span>
          </p>

          <label className="flex flex-col gap-1.5">
            <span className="font-medium">Nama</span>
            <input
              ref={kolomNama}
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              autoComplete="given-name"
              aria-invalid={galat !== "" && !nama.trim()}
              className={kolomIsian}
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-medium">
              Jam ambil <span className="font-normal text-abu">(kosongkan jika secepatnya)</span>
            </span>
            <input type="time" value={jam} onChange={(e) => setJam(e.target.value)} className={kolomIsian} />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-medium">
              Catatan <span className="font-normal text-abu">(tidak wajib)</span>
            </span>
            <textarea
              rows={3}
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              placeholder="Misalnya: es sedikit, gula dipisah"
              className={kolomIsian}
            />
          </label>

          {galat && (
            <p key={percobaan} role="alert" className="ganti font-medium text-galat">
              {galat}
            </p>
          )}

          {kedai.whatsapp ? (
            <button type="submit" className={`${pilArang} w-full`}>
              Kirim pesanan lewat WhatsApp
            </button>
          ) : (
            <p className="font-medium">Pemesanan lewat website belum tersedia.</p>
          )}

          {terkirim && (
            <p role="status" className="tampil-lambat rounded-lg bg-krem px-4 py-3">
              WhatsApp sudah terbuka di tab baru. Tekan Kirim di WhatsApp untuk menyelesaikan pesanan.
            </p>
          )}

          <p className="text-sm text-abu">{kedai.catatanPesan}</p>
        </div>
      </aside>

      {banyak > 0 && (
        <>
          <div aria-hidden="true" className="h-12 lg:hidden" />
          <div className="bilah-naik fixed inset-x-0 bottom-0 z-20 bg-arang text-white lg:hidden">
            <div className="flex items-center justify-between gap-4 px-5 py-3">
              <span className="tabular-nums">
                {banyak} item, {formatHarga(total)}
              </span>
              <a href="#ringkasan" className="rounded-full bg-white px-5 py-2 text-arang">
                Lihat pesanan
              </a>
            </div>
          </div>
        </>
      )}
    </form>
  );
}
