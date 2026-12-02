import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg-soft/60 pt-16 pb-12 text-sm text-text-muted">
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-line">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-serif text-2xl font-medium text-text"
            >
              <span
                aria-hidden="true"
                className="relative block h-5 w-3.5 bg-coffee"
                style={{ borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%" }}
              >
                <span className="absolute left-1/2 top-[3px] bottom-[3px] w-[1.5px] -translate-x-1/2 rotate-8 bg-bg" />
              </span>
              COFFLOG
            </Link>
            <p className="mt-3 max-w-sm leading-relaxed text-text-muted">
              Rekayasa bioproses ampas kopi kedai menjadi substrat jamur tiram
              (<em>Pleurotus ostreatus</em>) dan kompos organik dengan sistem
              pencatatan jejak karbon.
            </p>
          </div>

          {/* Section Links */}
          <div className="md:col-span-3">
            <p className="font-medium text-text mb-3">Navigasi</p>
            <ul className="space-y-2.5">
              <li>
                <Link href="/#masalah" className="hover:text-text transition-colors">
                  Urgensi
                </Link>
              </li>
              <li>
                <Link href="/#inovasi" className="hover:text-text transition-colors">
                  Inovasi teknis
                </Link>
              </li>
              <li>
                <Link href="/#proses" className="hover:text-text transition-colors">
                  Cara kerja
                </Link>
              </li>
              <li>
                <Link href="/#dampak" className="hover:text-text transition-colors">
                  Kalkulator dampak
                </Link>
              </li>
            </ul>
          </div>

          {/* Dashboard Links */}
          <div className="md:col-span-4">
            <p className="font-medium text-text mb-3">Prototipe Dasbor (3 Peran)</p>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/dasbor?role=admin"
                  className="hover:text-accent transition-colors"
                >
                  Admin Hub — Pusat Traceability
                </Link>
              </li>
              <li>
                <Link
                  href="/dasbor?role=kedai"
                  className="hover:text-accent transition-colors"
                >
                  Kedai Kopi — Penyetor Ampas
                </Link>
              </li>
              <li>
                <Link
                  href="/dasbor?role=petani"
                  className="hover:text-accent transition-colors"
                >
                  Pembudidaya Jamur — Mitra Inkubasi
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-wrap items-center justify-between gap-4 text-xs">
          <span>COFFLOG · Sistem Biokonversi Limbah Ampas Kopi · 2026</span>
          <span>Seluruh angka dasbor pada halaman ini adalah data simulasi.</span>
        </div>
      </div>
    </footer>
  );
}
