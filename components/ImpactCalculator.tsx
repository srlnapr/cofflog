"use client";

import { useState } from "react";
import { FadeUp } from "./FadeUp";

export function ImpactCalculator() {
  const [ampasPerHari, setAmpasPerHari] = useState<number>(350);

  const ampasPerTahunTon = (ampasPerHari * 365) / 1000;
  const emisiDicegahTon = ampasPerTahunTon * 1.2;

  const formatId = (val: number) =>
    val.toLocaleString("id-ID", {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    });

  return (
    <section id="dampak" className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1140px] px-6 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-14 items-center">
        <FadeUp>
          <h2 className="font-serif text-[32px] sm:text-[48px] font-normal leading-[1.08] tracking-[-0.02em] text-text">
            Hitung dampak untuk satu kedai.
          </h2>
          <p className="mt-4 mb-7 text-text-muted">
            Geser jumlah ampas harian untuk melihat estimasi pengurangan emisi.
          </p>

          <div className="flex justify-between text-sm text-text-muted">
            <span>Ampas kopi per hari</span>
            <b className="font-semibold text-text tabular-nums">
              {ampasPerHari} kg
            </b>
          </div>

          <input
            type="range"
            min={50}
            max={800}
            step={10}
            value={ampasPerHari}
            onChange={(e) => setAmpasPerHari(Number(e.target.value))}
            aria-label="Ampas per hari"
            className="cofflog-range mt-3 mb-1"
          />

          <p className="mt-3.5 text-[13px] text-text-muted">
            Faktor 1 ton ampas = 1,2 ton CO₂e berasal dari gagasan awal dan akan
            disitasi ke literatur pada proposal.
          </p>
        </FadeUp>

        <FadeUp delay={0.08} className="grid">
          <div className="flex items-baseline justify-between border-b border-line py-4.5">
            <span className="text-[15px] text-text-muted">Ampas per tahun</span>
            <b className="font-serif text-[36px] sm:text-[40px] font-normal leading-none tracking-[-0.02em] text-text tabular-nums">
              {formatId(ampasPerTahunTon)} ton
            </b>
          </div>
          <div className="flex items-baseline justify-between border-b border-line py-4.5">
            <span className="text-[15px] text-text-muted">
              Emisi dicegah per tahun
            </span>
            <b className="font-serif text-[36px] sm:text-[40px] font-normal leading-none tracking-[-0.02em] text-accent tabular-nums">
              {formatId(emisiDicegahTon)} t CO₂e
            </b>
          </div>
          <div className="flex items-baseline justify-between border-b border-line py-4.5">
            <span className="text-[15px] text-text-muted">
              Beban volume TPA berkurang
            </span>
            <b className="font-serif text-[36px] sm:text-[40px] font-normal leading-none tracking-[-0.02em] text-text tabular-nums">
              {formatId(ampasPerTahunTon)} ton
            </b>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
