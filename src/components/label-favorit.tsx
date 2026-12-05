import { formatHarga, type Menu } from "@/lib/kedai";

// Kartu kecil "Favorit kami" di pojok kiri bawah foto kategori. Induknya harus `relative`.
// `besar` dipakai di halaman Menu, yang fotonya lebih besar daripada di beranda.
export default function LabelFavorit({ menu, besar = false }: { menu: Menu; besar?: boolean }) {
  return (
    <div
      className={`absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-md bg-white px-4 py-3 text-arang ${besar ? "sm:bottom-6 sm:left-6 sm:max-w-xs sm:px-5 sm:py-4" : ""}`}
    >
      <p className="text-sm text-abu">Favorit kami</p>
      <p className={`mt-1 font-serif text-xl leading-tight ${besar ? "sm:text-2xl" : ""}`}>{menu.nama}</p>
      <p className="mt-1 tabular-nums">{formatHarga(menu.harga)}</p>
    </div>
  );
}
