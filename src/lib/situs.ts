import { kedai } from "./kedai";

// Tautan di baris navigasi header dan di footer.
export const navigasi = [
  { label: "Tentang", href: "/#tentang" },
  { label: "Menu", href: "/menu" },
  { label: "Pesan & ambil", href: "/pesan" },
  { label: "Kunjungi", href: "/kunjungi" },
];

export const tautanWa = kedai.whatsapp ? `https://wa.me/${kedai.whatsapp}` : "";

export const tautanLuar = { target: "_blank", rel: "noopener noreferrer" } as const;
