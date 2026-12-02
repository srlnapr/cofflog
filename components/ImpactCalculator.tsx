"use client";

import { useState } from "react";
import { SectionHeader } from "./SectionHeader";

export function ImpactCalculator() {
  const [ampasPerHari, setAmpasPerHari] = useState<number>(350);
  const [bobotBaglog, setBobotBaglog] = useState<number>(1.0);

  const safeBobot = bobotBaglog > 0 ? bobotBaglog : 1.0;
  const ampasPerTahunTon = (ampasPerHari * 365) / 1000;
  const emisiDicegahTon = ampasPerTahunTon * 1.2;
  const baglogPerHari = Math.round(ampasPerHari / 0.25 / safeBobot);
  const baglogPerTahun = baglogPerHari * 365;
  const bebanTpaBerkurangTon = ampasPerTahunTon;

  return (
    <section
      id="dampak"
      className="bg-bg-soft border-y border-line py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <SectionHeader
          number="06 · DAMPAK LINGKUNGAN"
          title="Hitung dampaknya."
          subtitle="Simulasikan skala pengumpulan ampas kopi harian dan lihat proyeksi reduksi emisi metana serta kapasitas produksi baglog."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="lg:col-span-5 rounded-[8px] border border-line bg-bg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="ampas-slider"
                  className="text-sm font-medium text-text"
                >
                  Ampas kopi per hari (kg)
                </label>
                <span className="font-mono text-2xl font-medium text-accent">
                  {ampasPerHari} kg/hari
                </span>
              </div>

              <input
                id="ampas-slider"
                type="range"
                min={50}
                max={800}
                step={10}
                value={ampasPerHari}
                onChange={(e) => setAmpasPerHari(Number(e.target.value))}
                className="cofflog-range mt-5"
              />

              <div className="mt-2 flex justify-between font-mono text-[11px] text-text-muted">
                <span>50 kg</span>
                <span>350 kg (default)</span>
                <span>800 kg</span>
              </div>

              {/* Explicit editable assumption */}
              <div className="mt-8 border-t border-line pt-6">
                <div className="flex items-center justify-between gap-4">
                  <label
                    htmlFor="bobot-baglog"
                    className="text-sm text-text-muted"
                  >
                    Asumsi bobot per baglog (kg)
                  </label>
                  <input
                    id="bobot-baglog"
                    type="number"
                    min={0.5}
                    max={2.5}
                    step={0.1}
                    value={bobotBaglog}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      if (!Number.isNaN(val) && val > 0) {
                        setBobotBaglog(val);
                      }
                    }}
                    className="w-24 rounded-[6px] border border-line bg-bg-soft px-3 py-1.5 text-right font-mono text-sm text-text focus:border-accent focus:outline-none"
                  />
                </div>
                <p className="mt-2 text-[12px] text-text-muted">
                  Komposisi ampas kopi dalam formula substrat adalah 25% (0,25)
                  dari total bobot baglog.
                </p>
              </div>
            </div>
          </div>

          {/* Real-time Outputs */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-[8px] border border-line bg-bg p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                Ampas Terkelola per Tahun
              </p>
              <p className="mt-3 font-mono text-3xl font-medium text-text">
                {ampasPerTahunTon.toLocaleString("id-ID", {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                })}{" "}
                <span className="text-base font-normal text-text-muted">ton/thn</span>
              </p>
              <p className="mt-2 text-[13px] text-text-muted">
                Rumus: kg/hari × 365 / 1.000
              </p>
            </div>

            <div className="rounded-[8px] border border-line bg-bg p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                Emisi Metana Dicegah
              </p>
              <p className="mt-3 font-mono text-3xl font-medium text-accent">
                {emisiDicegahTon.toLocaleString("id-ID", {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                })}{" "}
                <span className="text-base font-normal text-text-muted">
                  ton CO₂e/thn
                </span>
              </p>
              <p className="mt-2 text-[13px] text-text-muted">
                Rumus: ton ampas × 1,2 faktor emisi
              </p>
            </div>

            <div className="rounded-[8px] border border-line bg-bg p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                Estimasi Baglog Diproduksi
              </p>
              <p className="mt-3 font-mono text-3xl font-medium text-text">
                {baglogPerHari.toLocaleString("id-ID")}{" "}
                <span className="text-base font-normal text-text-muted">
                  unit/hari
                </span>
              </p>
              <p className="mt-2 font-mono text-[12px] text-accent">
                ≈ {baglogPerTahun.toLocaleString("id-ID")} baglog/tahun
              </p>
            </div>

            <div className="rounded-[8px] border border-line bg-bg p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                Pengurangan Beban Sampah TPA
              </p>
              <p className="mt-3 font-mono text-3xl font-medium text-text">
                {bebanTpaBerkurangTon.toLocaleString("id-ID", {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                })}{" "}
                <span className="text-base font-normal text-text-muted">
                  ton/thn
                </span>
              </p>
              <p className="mt-2 text-[13px] text-text-muted">
                Volume limbah organik basah teralihkan dari TPA
              </p>
            </div>
          </div>
        </div>

        {/* Methodology note */}
        <p className="mt-6 rounded-[6px] border border-line bg-bg px-5 py-3.5 text-[13px] text-text-muted">
          <strong className="font-medium text-text">Catatan metodologi:</strong>{" "}
          Faktor konversi 1 ton ampas kopi = 1,2 ton CO₂e berasal dari asumsi
          gagasan awal dan perlu disitasi ke literatur faktor emisi TPA
          (misalnya metode IPCC First Order Decay) sebelum penulisan proposal
          final.
        </p>
      </div>
    </section>
  );
}
