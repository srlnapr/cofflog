import Link from "next/link";
import { FadeUp } from "./FadeUp";

const FAQS = [
  {
    q: "Mengapa ampas kopi perlu diberi kalsium karbonat?",
    a: "Ampas segar bersifat asam. CaCO₃ menaikkan pH ke kisaran netral sehingga miselium jamur tiram unggul dibanding kapang liar.",
  },
  {
    q: "Apakah ini platform jual beli?",
    a: "Bukan. Ini gagasan rekayasa bioproses. Dasbor hanya prototipe pencatat volume dan estimasi emisi.",
  },
  {
    q: "Apakah angka di dasbor hasil uji lapangan?",
    a: "Bukan. Semua angka dasbor adalah data simulasi untuk memperlihatkan cara kerja antarmuka.",
  },
];

export function FaqSection() {
  return (
    <>
      <section className="pt-4 pb-14">
        <div className="mx-auto max-w-[760px] px-6">
          <h2 className="mb-6 font-serif text-[32px] sm:text-[48px] font-normal leading-[1.08] tracking-[-0.02em] text-text">
            Pertanyaan umum
          </h2>

          <div>
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group border-b border-line py-5.5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-2xl leading-snug text-text">
                  <span>{item.q}</span>
                  <span
                    aria-hidden="true"
                    className="font-sans text-2xl transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-[640px] text-text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-0 pb-16">
        <div className="mx-auto max-w-[1140px] px-6">
          <FadeUp>
            <div
              className="relative overflow-hidden rounded-[28px] border border-[#2F6B4F]/30 px-7 py-12 sm:px-12 sm:py-14 text-white"
              style={{
                background:
                  "radial-gradient(65% 90% at 90% 10%, #4F9270 0%, transparent 65%), linear-gradient(135deg, #163829 0%, #1E4A36 55%, #245A43 100%)",
              }}
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                {/* Left Copy & Actions */}
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs text-[#D4EC7A] mb-3">
                    Siklus tertutup · Zero-Methane
                  </p>
                  <h2 className="font-serif text-[34px] sm:text-[48px] font-normal leading-[1.06] tracking-[-0.02em] text-white">
                    Limbah kopi punya jalur yang lebih baik.
                  </h2>
                  <p className="mt-4 mb-7 max-w-[500px] text-[16px] leading-relaxed text-white/85">
                    Dari ampas kedai ber-pH asam menjadi media tanam jamur
                    tiram dan pupuk humat hortikultura—setiap kilogramnya
                    tercatat dan terukur.
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href="/dasbor"
                      className="inline-flex items-center gap-2 rounded-full bg-[#D4EC7A] border border-[#D4EC7A] px-6 py-3 text-[15px] font-semibold text-[#16301F] transition-opacity duration-150 hover:opacity-90"
                    >
                      Buka dasbor 3 peran →
                    </Link>
                    <Link
                      href="#proses"
                      className="inline-flex items-center gap-2 rounded-full bg-transparent border border-white/35 px-6 py-3 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-white/10"
                    >
                      Ulangi alur kerja
                    </Link>
                  </div>
                </div>

                {/* Right Summary Loop Card */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                      <span className="font-mono text-xs text-white/80">
                        Ringkasan siklus COFFLOG
                      </span>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#D4EC7A"
                        strokeWidth="1.6"
                        aria-hidden="true"
                      >
                        <path d="M20 12a8 8 0 1 1-3-6.2M20 4v4h-4" />
                      </svg>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-white/80">Stabilisasi substrat</span>
                        <span className="font-mono tabular-nums text-[#D4EC7A]">
                          pH 6,2–6,8
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-white/80">Reduksi emisi TPA</span>
                        <span className="font-mono tabular-nums text-white">
                          1,2 t CO₂e / ton
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-white/80">Siklus produktif</span>
                        <span className="font-mono tabular-nums text-white">
                          3–4 panen → kompos
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-white/15">
                        <span className="text-white/80">Residu ke TPA</span>
                        <span className="font-mono tabular-nums font-medium text-[#D4EC7A]">
                          0% (siklus tertutup)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
