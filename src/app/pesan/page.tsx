import type { Metadata } from "next";
import FormPesanan from "@/components/form-pesanan";
import HeroHalaman from "@/components/hero-halaman";
import { wadah } from "@/lib/gaya";
import { kedai } from "@/lib/kedai";

export const metadata: Metadata = {
  title: "Pesan & ambil",
  description: `Pesan kopi dan camilan ${kedai.nama} lebih dulu lewat WhatsApp, lalu ambil di kedai.`,
};

export default function HalamanPesan() {
  return (
    <>
      <HeroHalaman judul="Pesan & ambil" foto={kedai.foto.pesan}>
        Pilih menu, tentukan jam ambil, lalu kirim pesanan ke WhatsApp kami.
      </HeroHalaman>
      <div className={`${wadah} py-16 lg:py-24`}>
        <FormPesanan />
      </div>
    </>
  );
}
