import { kedai } from "@/lib/kedai";

// Lencana bundar berisi nama kedai, dipakai di footer.
export default function Lencana({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`grid size-48 place-items-center rounded-full border-[3px] border-white p-2 text-white ${className}`}
    >
      <div className="grid size-full place-items-center rounded-full border border-white/60 px-6 text-center font-serif text-2xl leading-snug tracking-[0.14em] text-balance uppercase">
        {kedai.nama}
      </div>
    </div>
  );
}
