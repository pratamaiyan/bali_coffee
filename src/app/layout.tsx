import type { Metadata } from "next";
import { Ovo, Quicksand } from "next/font/google";
import Kaki from "@/components/kaki";
import Kepala from "@/components/kepala";
import Transisi from "@/components/transisi";
import { kedai } from "@/lib/kedai";
import "./globals.css";

const ovo = Ovo({
  variable: "--font-ovo",
  weight: "400",
  subsets: ["latin"],
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: kedai.nama,
    template: `%s | ${kedai.nama}`,
  },
  description: kedai.deskripsi,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${ovo.variable} ${quicksand.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Transisi>
          <Kepala />
          <main className="flex-1">{children}</main>
          <Kaki />
        </Transisi>
      </body>
    </html>
  );
}
