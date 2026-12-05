"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useTransisi } from "@/components/transisi";

// Pengganti next/link untuk tautan di dalam situs: memutar transisi pindah halaman
// sebelum berpindah. Ctrl/Cmd+klik dan tautan luar tidak terpengaruh,
// karena onNavigate hanya terpicu untuk navigasi di dalam situs.
export default function Tautan({ onNavigate, ...props }: ComponentProps<typeof NextLink>) {
  const mulai = useTransisi();
  return (
    <NextLink
      {...props}
      onNavigate={(e) => {
        onNavigate?.(e);
        if (typeof props.href === "string" && mulai(props.href)) e.preventDefault();
      }}
    />
  );
}
