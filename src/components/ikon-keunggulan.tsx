import type { Ikon } from "@/lib/kedai";

const latar: Record<Ikon, string> = {
  gelas: "#f3dcb8",
  kerja: "#dde8d0",
  biji: "#f1d2c4",
};

// Ilustrasi garis sederhana di atas noda warna, untuk bagian keunggulan.
export default function IkonKeunggulan({
  ikon,
  className,
}: {
  ikon: Ikon;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="#212121"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M62 10c24 2 46 18 47 44s-15 50-42 55-53-9-57-36S36 8 62 10z"
        fill={latar[ikon]}
        stroke="none"
      />

      {ikon === "gelas" && (
        <>
          <path d="M39.1 46H80.9L79.2 64H40.8Z" fill="#4a2814" stroke="none" />
          <path d="M40.8 64H79.2L77.1 86H42.9Z" fill="#eadfca" stroke="none" />
          <path d="M42.9 86H77.1L76 98H44Z" fill="#a4591a" stroke="none" />
          <rect x="45" y="50" width="13" height="13" rx="2.5" transform="rotate(14 51.5 56.5)" fill="#ffffff" fillOpacity={0.55} strokeWidth={2} />
          <rect x="60" y="62" width="12" height="12" rx="2.5" transform="rotate(-16 66 68)" fill="#ffffff" fillOpacity={0.55} strokeWidth={2} />
          <path d="M66 92 74 22l9-5" />
          <path d="M38 34h44l-6 64H44z" />
        </>
      )}

      {ikon === "kerja" && (
        <>
          <rect x="24" y="38" width="54" height="36" rx="3" fill="#ffffff" />
          <path d="M31 47h20M31 54h30M31 61h14" strokeWidth={2.5} />
          <path d="M16 80h70l-5 8H21z" fill="#ffffff" />
          <path d="M88 66h16v14a8 8 0 0 1-16 0z" fill="#4a2814" />
          <path d="M104 70h2a5 5 0 0 1 0 10h-2" />
          <path d="M92 58c-3-4 3-6 0-10M99 58c-3-4 3-6 0-10" strokeWidth={2.5} />
        </>
      )}

      {ikon === "biji" && (
        <>
          <g transform="rotate(-28 50 68)">
            <ellipse cx="50" cy="68" rx="17" ry="25" fill="#4a2814" />
            <path d="M50 44c-7 8 7 16 0 24s7 16 0 24" stroke="#d9bd91" strokeWidth={2.5} />
          </g>
          <g transform="rotate(24 82 60)">
            <ellipse cx="82" cy="60" rx="13" ry="19" fill="#6b3a1c" />
            <path d="M82 42c-5 6 5 12 0 18s5 12 0 18" stroke="#d9bd91" strokeWidth={2.5} />
          </g>
          <path d="M28 34c8-12 24-12 32-4-8 10-24 12-32 4z" fill="#8bb174" />
          <path d="M28 34c10-2 20-3 32-4" strokeWidth={2} />
        </>
      )}
    </svg>
  );
}
