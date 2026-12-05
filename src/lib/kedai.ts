// Data kedai: nama, cerita, alamat, jam buka, menu, dan foto.
// Nilai di bawah masih CONTOH: ganti dengan data kedai yang sebenarnya.

const alamat = "Jl. Raya Ubud No. 10, Ubud, Gianyar, Bali";

export const kedai = {
  nama: "Bali Coffee",
  deskripsi:
    "Kedai kopi dengan kopi tubruk, es kopi susu gula aren, dan camilan hangat.",
  // Teks di pita krem paling atas. Kosongkan untuk menyembunyikannya.
  pengumuman: "Pesan di kasir, kami antar ke meja",
  tentang:
    "Bali Coffee adalah kedai kopi untuk singgah, mengobrol, dan bekerja. Kami menyeduh kopi tubruk, es kopi susu gula aren, dan minuman hangat lain, ditemani camilan yang digoreng dan dipanggang saat dipesan.",
  catatanKunjungan:
    "Datang untuk mengobrol, mengerjakan tugas, atau sekadar singgah. Pesan di kasir, pilih tempat duduk, dan kami antar ke meja.",
  alamat,
  // Tautan Google Maps untuk tombol "Petunjuk arah". Sementara berupa pencarian
  // alamat; ganti dengan tautan "Bagikan" dari Google Maps agar titiknya tepat.
  // Kosongkan untuk menyembunyikan tombol.
  peta: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(alamat)}`,
  // Format internasional tanpa "+" atau spasi, diawali 62.
  // Kosongkan untuk menyembunyikan tombol WhatsApp.
  whatsapp: "62887667887390",
  // Nama akun tanpa "@". Kosongkan untuk menyembunyikan tautan di footer.
  instagram: "bali_coffee.ubud",
  // Zona waktu kedai (Bali memakai WITA). Dipakai untuk status "Buka sekarang" di halaman Kunjungi.
  zonaWaktu: "Asia/Makassar",
  // hariKe: hari yang termasuk baris itu, 0 = Minggu, 1 = Senin, sampai 6 = Sabtu.
  // jam memakai format "07.00 - 22.00"; jam tutup lewat tengah malam (misalnya "18.00 - 02.00") juga bisa.
  jamBuka: [
    { hari: "Senin sampai Jumat", hariKe: [1, 2, 3, 4, 5], jam: "07.00 - 22.00" },
    { hari: "Sabtu dan Minggu", hariKe: [6, 0], jam: "08.00 - 23.00" },
  ],
  // Tampil di bawah formulir di halaman Pesan & ambil.
  catatanPesan:
    "Kami membalas lewat WhatsApp untuk mengonfirmasi pesanan dan jam ambil. Bayar di kasir saat mengambil pesanan.",
  // Foto sementara dari Unsplash (lisensi bebas pakai). Ganti file di
  // public/foto dengan foto kedai sendiri, memakai nama file yang sama.
  foto: {
    hero: "/foto/hero.jpg",
    suasana: "/foto/suasana.jpg",
    menu: "/foto/menu.jpg",
    pesan: "/foto/pesan.jpg",
    kunjungi: "/foto/kunjungi.jpg",
    chat: "/foto/chat.jpg",
  },
};

export type Ikon = "gelas" | "kerja" | "biji";

export const keunggulan: { ikon: Ikon; judul: string; teks: string }[] = [
  {
    ikon: "gelas",
    judul: "Gula aren asli",
    teks: "Es kopi susu kami dimaniskan dengan gula aren cair, bukan sirup perisa.",
  },
  {
    ikon: "kerja",
    judul: "Nyaman untuk bekerja",
    teks: "Wi-Fi gratis dan colokan listrik di hampir setiap meja.",
  },
  {
    ikon: "biji",
    judul: "Biji kopi Nusantara",
    teks: "Kopi kami diseduh dari biji yang ditanam di kebun-kebun Indonesia.",
  },
];

// Urutan dari dasar gelas ke permukaan.
export const bahan = [
  { id: "ampas", nama: "Ampas kopi", warna: "#24140a" },
  { id: "aren", nama: "Gula aren", warna: "#a4591a" },
  { id: "pandan", nama: "Sirup pandan", warna: "#6f9a4f" },
  { id: "susu", nama: "Susu", warna: "#eadfca" },
  { id: "air", nama: "Air", warna: "#9c6b48" },
  { id: "kopi", nama: "Kopi", warna: "#4a2814" },
  { id: "matcha", nama: "Matcha", warna: "#8fae58" },
  { id: "busa", nama: "Busa susu", warna: "#d9bd91" },
] as const;

export type IdBahan = (typeof bahan)[number]["id"];

export type Menu = {
  nama: string;
  harga: number;
  keterangan: string;
  /** Persentase tinggi gelas per bahan. Jika diisi, tampil di gambar gelas. */
  takaran?: Partial<Record<IdBahan, number>>;
  es?: boolean;
  /** Menu favorit kategori, tampil di atas foto kategori di halaman Menu.
   *  Tandai satu per kategori, sebaiknya menu yang ada di foto itu. */
  andalan?: boolean;
};

export const daftarMenu: {
  /** Dipakai untuk tautan langsung ke kategori, misalnya /pesan#pesan-kopi. */
  id: string;
  kategori: string;
  pengantar: string;
  foto?: string;
  item: Menu[];
}[] = [
  {
    id: "kopi",
    kategori: "Kopi",
    pengantar: "Dari kopi tubruk yang pekat sampai es kopi susu gula aren, panas atau dingin.",
    foto: "/foto/kopi.jpg",
    item: [
      {
        nama: "Es kopi susu gula aren",
        harga: 18000,
        keterangan: "Espresso, susu segar, dan gula aren cair.",
        takaran: { aren: 14, susu: 44, kopi: 30 },
        es: true,
        andalan: true,
      },
      {
        nama: "Kopi tubruk",
        harga: 10000,
        keterangan: "Bubuk kopi diseduh langsung di gelas.",
        takaran: { ampas: 14, kopi: 68 },
      },
      {
        nama: "Kopi hitam americano",
        harga: 15000,
        keterangan: "Espresso yang dipanjangkan dengan air panas.",
        takaran: { air: 54, kopi: 28 },
      },
      {
        nama: "Kopi latte",
        harga: 22000,
        keterangan: "Espresso, susu hangat, dan busa lembut.",
        takaran: { kopi: 24, susu: 48, busa: 16 },
      },
      {
        nama: "Cappuccino",
        harga: 22000,
        keterangan: "Espresso dengan susu dan busa yang lebih tebal.",
        takaran: { kopi: 26, susu: 28, busa: 30 },
      },
      {
        nama: "Es kopi susu pandan",
        harga: 20000,
        keterangan: "Kopi susu dingin dengan sirup pandan yang wangi.",
        takaran: { pandan: 14, susu: 42, kopi: 30 },
        es: true,
      },
      {
        nama: "Manual brew Kintamani",
        harga: 25000,
        keterangan: "Arabika Kintamani diseduh V60, segar dengan rasa jeruk.",
      },
    ],
  },
  {
    id: "bukan-kopi",
    kategori: "Bukan kopi",
    pengantar: "Pilihan hangat dan segar untuk yang sedang tidak ingin kopi.",
    foto: "/foto/bukan-kopi.jpg",
    item: [
      { nama: "Cokelat panas", harga: 18000, keterangan: "Cokelat pekat dengan susu.", andalan: true },
      {
        nama: "Matcha latte",
        harga: 24000,
        keterangan: "Matcha dengan susu segar, panas atau dingin.",
        takaran: { susu: 44, matcha: 26, busa: 12 },
      },
      { nama: "Teh tarik", harga: 14000, keterangan: "Teh hitam dan susu kental, berbusa." },
      { nama: "Wedang jahe", harga: 12000, keterangan: "Jahe bakar, serai, dan gula batu." },
      { nama: "Loloh cemcem", harga: 15000, keterangan: "Minuman daun cemcem khas Bali, segar dan sedikit asam." },
      { nama: "Es teh lemon", harga: 12000, keterangan: "Teh melati dingin dengan perasan lemon." },
    ],
  },
  {
    id: "makanan",
    kategori: "Makanan",
    pengantar: "Hidangan mengenyangkan, dari sarapan sampai makan siang.",
    foto: "/foto/makanan.jpg",
    item: [
      {
        nama: "Nasi goreng kampung",
        harga: 35000,
        keterangan: "Dengan telur mata sapi, acar, dan kerupuk.",
        andalan: true,
      },
      { nama: "Nasi campur Bali", harga: 42000, keterangan: "Ayam suwir, sate lilit, sayur urap, dan sambal matah." },
      { nama: "Mie goreng", harga: 32000, keterangan: "Dengan sayuran, telur, dan bawang goreng." },
      { nama: "Smoothie bowl", harga: 40000, keterangan: "Pisang, buah naga, granola, dan kelapa." },
    ],
  },
  {
    id: "camilan",
    kategori: "Camilan",
    pengantar: "Digoreng dan dipanggang saat dipesan, untuk teman minum.",
    foto: "/foto/camilan.jpg",
    item: [
      { nama: "Pisang goreng", harga: 15000, keterangan: "Tiga potong, renyah di luar." },
      { nama: "Roti bakar", harga: 16000, keterangan: "Isi cokelat, keju, atau srikaya." },
      { nama: "Tahu cabai garam", harga: 17000, keterangan: "Tahu goreng dengan bawang dan cabai." },
      { nama: "Singkong goreng", harga: 15000, keterangan: "Singkong empuk dengan sambal matah." },
      { nama: "Banana bread", harga: 18000, keterangan: "Roti pisang lembut, disajikan hangat.", andalan: true },
      { nama: "Klepon", harga: 14000, keterangan: "Isi gula aren cair, dengan taburan kelapa parut." },
    ],
  },
];

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export const formatHarga = (harga: number) => rupiah.format(harga);

// Nomor WhatsApp dalam format lokal, misalnya 62887667887390 -> 0887-6678-87390.
export const formatWa = (nomor: string) => {
  const lokal = `0${nomor.slice(2)}`;
  return [lokal.slice(0, 4), lokal.slice(4, 8), lokal.slice(8)].filter(Boolean).join("-");
};
