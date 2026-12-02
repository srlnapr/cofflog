import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg py-10">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-serif text-lg text-text">
            COFFLOG — Coffee-Based Bio-Substrate &amp; Carbon Sink
          </p>
          <p className="text-[13px] text-text-muted">
            Rekayasa Biokonversi Limbah Ampas Kopi Berbasis Sistem Zero-Methane · EcoFest FMIPA UI · 2026
          </p>
        </div>
        <div className="flex items-center gap-6 text-[13px] text-text-muted">
          <Link href="/" className="hover:text-text transition-colors">
            Beranda
          </Link>
          <Link href="/dasbor" className="hover:text-accent transition-colors">
            Dasbor Prototipe
          </Link>
        </div>
      </div>
    </footer>
  );
}
