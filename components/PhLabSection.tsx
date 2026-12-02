"use client";

import { useState } from "react";
import { FadeUp } from "./FadeUp";

export function PhLabSection() {
  const [caSlider, setCaSlider] = useState(0);

  const caPercent = caSlider / 10;
  const ph = Math.min(7.4, 5.5 + 0.7 * caPercent);
  const dotLeftPct = ((ph - 4.5) / 3.5) * 100;

  let statusText = "Terlalu asam";
  let badgeBg = "var(--warn)";
  let badgeText = "#ffffff";
  let riskText = "Tinggi";

  if (ph >= 6.2 && ph <= 6.8) {
    statusText = "Dalam target";
    badgeBg = "var(--accent)";
    badgeText = "#ffffff";
    riskText = "Rendah";
  } else if (ph > 6.8) {
    statusText = "Terlalu basa";
    badgeBg = "#D9B35B";
    badgeText = "#14201A";
    riskText = "Sedang";
  }

  return (
    <>
      <section id="lab" className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1140px] px-6 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-14 items-center">
          <FadeUp>
            <h2 className="font-serif text-[32px] sm:text-[48px] font-normal leading-[1.08] tracking-[-0.02em] text-text">
              Kenapa ampas kopi harus distabilkan dulu?
            </h2>
            <p className="mt-4 max-w-[440px] text-text-muted">
              Ampas segar terlalu asam, dan suasana asam disukai kapang liar.
              Geser kalsium karbonat untuk melihat pH naik ke rentang yang
              disukai jamur tiram.
            </p>
          </FadeUp>

          <FadeUp delay={0.08}>
            <div
              className="rounded-[18px] border border-line bg-bg p-6 sm:p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
              aria-label="Simulasi penstabil pH"
            >
            <h3 className="font-sans text-[20px] font-semibold text-text">
              Coba stabilkan ampas kopi
            </h3>
            <small className="text-[13px] text-text-muted">
              Geser jumlah kalsium karbonat (CaCO₃). Simulasi ilustratif.
            </small>

            <div className="mt-4 mb-1.5 flex items-baseline gap-2.5">
              <b className="font-serif text-[64px] font-medium leading-none tracking-[-0.03em] text-text tabular-nums">
                {ph.toFixed(1).replace(".", ",")}
              </b>
              <span
                className="rounded-full px-2.5 py-0.5 text-[13px] font-semibold"
                style={{ backgroundColor: badgeBg, color: badgeText }}
              >
                {statusText}
              </span>
            </div>

            {/* Gradient pH bar */}
            <div
              className="relative my-5 h-3.5 rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, var(--warn), #D9B35B 35%, var(--accent) 60%, #5B8FB5)",
              }}
            >
              {/* Target bracket 6.2 - 6.8 */}
              <div
                className="absolute -top-1.5 -bottom-1.5 rounded-lg border-2 border-text"
                style={{ left: "38.6%", width: "17.1%" }}
                aria-hidden="true"
              />
              {/* Indicator dot */}
              <div
                className="absolute top-1/2 h-5.5 w-5.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-text bg-bg transition-[left] duration-200"
                style={{ left: `${dotLeftPct}%` }}
                aria-hidden="true"
              />
            </div>

            <div className="flex justify-between text-xs text-text-muted">
              <span>pH 4,5</span>
              <span>rentang target 6,2–6,8</span>
              <span>pH 8</span>
            </div>

            <input
              type="range"
              min={0}
              max={20}
              value={caSlider}
              onChange={(e) => setCaSlider(Number(e.target.value))}
              aria-label="Kalsium karbonat"
              className="cofflog-range mt-3 mb-2"
            />

            <div className="flex justify-between text-sm text-text-muted">
              <span>CaCO₃ ditambahkan</span>
              <b className="font-semibold text-text tabular-nums">
                {caPercent.toFixed(1).replace(".", ",")}%
              </b>
            </div>
            <div className="mt-1.5 flex justify-between text-sm text-text-muted">
              <span>Risiko kapang liar Trichoderma</span>
              <b className="font-semibold text-text">{riskText}</b>
            </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Partner strip */}
      <div className="mx-auto max-w-[1140px] px-6 pt-4 pb-2 text-center text-sm text-text-muted">
        <p>Kedai mitra pada simulasi dasbor</p>
        <div className="mt-4 flex flex-wrap justify-center gap-x-10 gap-y-3 font-serif text-[21px] text-text/75">
          <span>Kopi Sudut Alun</span>
          <span>Rumah Sangrai Harmoni</span>
          <span>Kedai Lereng</span>
          <span>Teras Arabika</span>
          <span>Biji &amp; Bumi</span>
        </div>
      </div>
    </>
  );
}
