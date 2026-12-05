"use client";

import Link from "@/components/tautan";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Tautan navigasi yang menandai halaman yang sedang dibuka.
export default function TautanNav({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const aktif = usePathname() === href;
  return (
    <Link href={href} aria-current={aktif ? "page" : undefined} className={className}>
      {children}
    </Link>
  );
}
