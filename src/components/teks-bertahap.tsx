import { Fragment, type CSSProperties } from "react";

// Teks yang muncul kata per kata saat halaman dibuka. Animasinya ada di globals.css.
export default function TeksBertahap({ teks }: { teks: string }) {
  const kata = teks.split(" ");
  return (
    <>
      {kata.map((k, i) => (
        <Fragment key={i}>
          <span className="kata-masker">
            <span className="kata-isi" style={{ "--i": i } as CSSProperties}>
              {k}
            </span>
          </span>
          {i < kata.length - 1 && " "}
        </Fragment>
      ))}
    </>
  );
}
