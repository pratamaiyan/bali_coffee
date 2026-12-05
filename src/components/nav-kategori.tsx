import { daftarMenu } from "@/lib/kedai";

// Baris pintasan ke setiap kategori menu di halaman yang sama, dengan jumlah itemnya.
// `awalan` mengikuti id bagian di halaman itu, misalnya "menu" untuk #menu-kopi.
export default function NavKategori({ awalan, className = "" }: { awalan: string; className?: string }) {
  return (
    <nav aria-label="Kategori menu" className={className}>
      <ul className="flex flex-wrap gap-2.5">
        {daftarMenu.map(({ id, kategori, item }) => (
          <li key={id}>
            <a
              href={`#${awalan}-${id}`}
              className="inline-flex items-baseline gap-2 rounded-full border-2 border-arang/20 px-5 py-2 transition-colors duration-300 hover:border-arang"
            >
              {kategori}
              <span className="text-sm text-abu tabular-nums">{item.length}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
