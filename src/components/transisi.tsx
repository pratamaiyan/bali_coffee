"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

// Transisi pindah halaman yang tenang:
//   keluar   : isi halaman lama memudar dan sedikit naik, garis tipis di tepi atas mulai berjalan
//   menunggu : isi tetap tersembunyi selama router memuat halaman baru
//   masuk    : isi halaman baru memudar masuk dari bawah, garis tipis selesai lalu menghilang
// Header dan footer tidak ikut bergerak. Animasinya ada di globals.css;
// durasi di bawah harus sama dengan di sana.

type Fase = "diam" | "keluar" | "menunggu" | "masuk";

const KELUAR_MS = 280;
const MASUK_MS = 800;
/** Jika halaman tidak kunjung berganti, isi ditampilkan lagi supaya tidak hilang. */
const BATAS_TUNGGU_MS = 4000;

/** Mengembalikan true jika transisi dimulai, artinya navigasi bawaan harus dibatalkan. */
const Konteks = createContext<(href: string) => boolean>(() => false);

export const useTransisi = () => useContext(Konteks);

export default function Transisi({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [fase, setFase] = useState<Fase>("diam");
  const [halamanSebelumnya, setHalamanSebelumnya] = useState(pathname);

  // Halaman baru sudah tampil, baik lewat tautan maupun tombol Back browser.
  if (pathname !== halamanSebelumnya) {
    setHalamanSebelumnya(pathname);
    setFase("masuk");
  }

  useEffect(() => {
    if (fase !== "masuk") return;
    const t = setTimeout(() => setFase("diam"), MASUK_MS);
    return () => clearTimeout(t);
  }, [fase, halamanSebelumnya]);

  const mulai = useCallback(
    (href: string) => {
      const tujuan = new URL(href, window.location.href);
      // Lompat ke bagian di halaman yang sama tidak perlu transisi.
      if (tujuan.origin !== window.location.origin || tujuan.pathname === window.location.pathname) {
        return false;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
      // Sedang berpindah: abaikan klik berikutnya sampai halaman berganti.
      if (fase === "keluar" || fase === "menunggu") return true;

      setFase("keluar");
      setTimeout(() => {
        setFase("menunggu");
        router.push(href);
        setTimeout(() => setFase((f) => (f === "menunggu" ? "masuk" : f)), BATAS_TUNGGU_MS);
      }, KELUAR_MS);
      return true;
    },
    [fase, router],
  );

  return (
    <Konteks.Provider value={mulai}>
      <div data-transisi={fase} className="contents">
        {children}
      </div>
      {fase !== "diam" && <div aria-hidden="true" className={`garis-muat garis-muat-${fase}`} />}
    </Konteks.Provider>
  );
}
