import Image from "next/image";
import type { ReactNode } from "react";
import TeksBertahap from "@/components/teks-bertahap";
import { tunda, wadah } from "@/lib/gaya";

// Banner foto dengan judul di kiri bawah, untuk halaman selain beranda.
export default function HeroHalaman({
  judul,
  foto,
  children,
}: {
  judul: string;
  foto: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate flex min-h-[300px] items-end overflow-hidden text-white sm:min-h-[460px]">
      <Image src={foto} alt="" fill preload sizes="100vw" className="zoom-pelan -z-10 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black/70 via-black/35 to-black/10" />
      <div className={`${wadah} pt-24 pb-12 sm:pb-16`}>
        <h1 className="font-serif text-5xl leading-tight sm:text-6xl lg:text-[4.85rem]">
          <TeksBertahap teks={judul} />
        </h1>
        {children && (
          <p className="tampil-lambat mt-4 max-w-xl text-lg" style={tunda(0.6)}>
            {children}
          </p>
        )}
      </div>
    </section>
  );
}
