import Link from "next/link";
import { FadeUp } from "./FadeUp";
import { Stat } from "./Stat";

export function HeroSection() {
  return (
    <section className="bg-bg pt-14 pb-20 sm:pt-24 sm:pb-28">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <FadeUp>
              <p className="font-mono text-xs tracking-[0.08em] uppercase text-accent mb-5">
                EcoFest FMIPA UI · Dari Limbah Jadi Solusi
              </p>
              <h1 className="font-serif text-[44px] sm:text-[64px] lg:text-[70px] leading-[1.03] tracking-[-0.025em] text-text">
                Ampas kopi bukan sampah.{" "}
                <span className="italic text-accent">Ia substrat.</span>
              </h1>
              <p className="mt-6 max-w-xl text-[17px] leading-[1.65] text-text-muted">
                COFFLOG merekayasa ampas kopi kedai menjadi media tanam jamur
                tiram yang stabil, lalu menutup siklusnya menjadi kompos, sambil
                mencatat emisi metana yang berhasil dicegah.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="#inovasi"
                  className="inline-flex items-center justify-center rounded-[6px] bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Pelajari Inovasinya
                </Link>
                <Link
                  href="/dasbor"
                  className="inline-flex items-center justify-center rounded-[6px] border border-accent px-5 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Buka Dasbor Prototipe
                </Link>
              </div>
            </FadeUp>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <FadeUp delay={0.1}>
              <div className="w-full max-w-[380px] rounded-[8px] border border-line bg-bg-soft p-6 sm:p-8">
                <svg
                  viewBox="0 0 320 320"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Diagram siklus tertutup COFFLOG: biji kopi menjadi baglog, lalu jamur tiram, lalu kompos organik"
                >
                  {/* Circular guide */}
                  <circle
                    cx="160"
                    cy="160"
                    r="102"
                    fill="none"
                    stroke="#E7E5E0"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  {/* Curved directional arcs */}
                  <path
                    d="M 192 63 A 102 102 0 0 1 257 128"
                    fill="none"
                    stroke="#2E5E4A"
                    strokeWidth="1.5"
                  />
                  <polygon points="259,134 252,126 261,124" fill="#2E5E4A" />

                  <path
                    d="M 257 192 A 102 102 0 0 1 192 257"
                    fill="none"
                    stroke="#2E5E4A"
                    strokeWidth="1.5"
                  />
                  <polygon points="186,259 194,252 196,261" fill="#2E5E4A" />

                  <path
                    d="M 128 257 A 102 102 0 0 1 63 192"
                    fill="none"
                    stroke="#2E5E4A"
                    strokeWidth="1.5"
                  />
                  <polygon points="61,186 68,194 59,196" fill="#2E5E4A" />

                  <path
                    d="M 63 128 A 102 102 0 0 1 128 63"
                    fill="none"
                    stroke="#5A3E2B"
                    strokeWidth="1.5"
                  />
                  <polygon points="134,61 126,68 124,59" fill="#5A3E2B" />

                  {/* Node 1: Top - Biji/Ampas Kopi */}
                  <g transform="translate(160, 56)">
                    <circle cx="0" cy="0" r="26" fill="#FFFFFF" stroke="#5A3E2B" strokeWidth="1.5" />
                    <ellipse cx="0" cy="0" rx="8" ry="11" fill="none" stroke="#5A3E2B" strokeWidth="1.4" transform="rotate(-20)" />
                    <path d="M -3 -9 Q 2 0 -3 9" fill="none" stroke="#5A3E2B" strokeWidth="1.2" transform="rotate(-20)" />
                  </g>
                  <text x="160" y="18" textAnchor="middle" className="fill-coffee font-mono text-[11px]">
                    01 · AMPAS KOPI
                  </text>

                  {/* Node 2: Right - Baglog */}
                  <g transform="translate(264, 160)">
                    <circle cx="0" cy="0" r="26" fill="#FFFFFF" stroke="#2E5E4A" strokeWidth="1.5" />
                    <rect x="-8" y="-10" width="16" height="22" rx="3" fill="none" stroke="#2E5E4A" strokeWidth="1.4" />
                    <line x1="-4" y1="-13" x2="4" y2="-13" stroke="#2E5E4A" strokeWidth="1.4" />
                    <line x1="-8" y1="-4" x2="8" y2="-4" stroke="#2E5E4A" strokeWidth="1" strokeDasharray="2 2" />
                  </g>
                  <text x="264" y="201" textAnchor="middle" className="fill-text font-mono text-[11px]">
                    02 · BAGLOG
                  </text>

                  {/* Node 3: Bottom - Jamur Tiram */}
                  <g transform="translate(160, 264)">
                    <circle cx="0" cy="0" r="26" fill="#FFFFFF" stroke="#2E5E4A" strokeWidth="1.5" />
                    <path d="M -12 0 C -12 -10, 12 -10, 12 0 Z" fill="none" stroke="#2E5E4A" strokeWidth="1.4" />
                    <path d="M -3 0 L -3 11 M 3 0 L 3 11" stroke="#2E5E4A" strokeWidth="1.4" />
                  </g>
                  <text x="160" y="308" textAnchor="middle" className="fill-text font-mono text-[11px]">
                    03 · JAMUR TIRAM
                  </text>

                  {/* Node 4: Left - Kompos */}
                  <g transform="translate(56, 160)">
                    <circle cx="0" cy="0" r="26" fill="#FFFFFF" stroke="#2E5E4A" strokeWidth="1.5" />
                    <path d="M -10 8 L 0 -6 L 10 8 Z" fill="none" stroke="#2E5E4A" strokeWidth="1.4" />
                    <path d="M 0 -6 L 0 -13 M 0 -10 C 4 -14, 8 -12, 7 -8" fill="none" stroke="#2E5E4A" strokeWidth="1.2" />
                  </g>
                  <text x="56" y="201" textAnchor="middle" className="fill-text font-mono text-[11px]">
                    04 · KOMPOS
                  </text>

                  {/* Center label */}
                  <text x="160" y="155" textAnchor="middle" className="fill-text font-serif text-[18px]">
                    Zero-Methane
                  </text>
                  <text x="160" y="174" textAnchor="middle" className="fill-text-muted font-mono text-[10px]">
                    CRADLE-TO-CRADLE
                  </text>
                </svg>
              </div>
            </FadeUp>
          </div>
        </div>

        {/* 3-stat strip */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-line pt-8 sm:grid-cols-3">
          <Stat
            value={113000}
            suffix=" ton"
            label="Timbulan ampas kopi nasional per tahun (data indikatif)"
          />
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-medium tracking-tight text-accent">
              1 ton → 1,2 ton CO₂e
            </p>
            <p className="mt-1.5 text-[13px] leading-snug text-text-muted">
              Potensi reduksi emisi metana yang dicegah dari TPA
            </p>
          </div>
          <Stat
            value={2}
            suffix=" siklus"
            label="Sirkular ganda: pangan (jamur tiram) & pupuk kompos SMS"
          />
        </div>
      </div>
    </section>
  );
}
