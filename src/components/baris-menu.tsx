import { garisTitik } from "@/lib/gaya";
import { formatHarga, type Menu } from "@/lib/kedai";

// Satu baris ala buku menu: nama, garis titik-titik, harga, lalu keterangan di bawahnya.
// `redup` adalah warna teks keterangan, mengikuti warna kartunya (lihat `nadaKategori`).
export default function BarisMenu({ menu, redup }: { menu: Menu; redup: string }) {
  return (
    <li>
      {/* Harga sejajar dengan baris terakhir nama, jadi nama yang panjang boleh turun baris. */}
      <div className="flex items-baseline-last gap-2 font-medium">
        <span>{menu.nama}</span>
        <span aria-hidden="true" className={garisTitik} />
        <span className="whitespace-nowrap tabular-nums">{formatHarga(menu.harga)}</span>
      </div>
      <p className={`mt-0.5 text-sm ${redup}`}>{menu.keterangan}</p>
    </li>
  );
}
