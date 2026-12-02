"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { FadeUp } from "./FadeUp";
import { SectionHeader } from "./SectionHeader";

const comparisonData = [
  {
    jalur: "TPA Konvensional",
    emisiKg: 1200,
    biomassaKg: 0,
    fill: "#B4532A",
    catatan: "Terurai anaerob menghasilkan CH₄",
  },
  {
    jalur: "Sistem COFFLOG",
    emisiKg: 140,
    biomassaKg: 950,
    fill: "#2E5E4A",
    catatan: "Biokonversi terkendali + kompos SMS",
  },
];

export function MasalahSection() {
  return (
    <section
      id="masalah"
      className="bg-bg-soft border-y border-line py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <SectionHeader
          number="02 · MASALAH"
          title="Dari kedai ke TPA, lalu menjadi metana."
          subtitle="Limbah organik kaya air dari industri kopi sering berakhir di tempat pembuangan akhir tanpa pemilahan."
        />

        {/* 3 large data blocks */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <FadeUp>
            <div className="h-full rounded-[8px] border border-line bg-bg p-6">
              <p className="font-mono text-2xl sm:text-3xl font-medium text-text">
                113.000 ton/tahun
              </p>
              <p className="mt-2.5 text-[15px] leading-relaxed text-text-muted">
                Estimasi timbulan ampas kopi nasional per tahun yang sebagian
                besar belum dimanfaatkan secara terstruktur.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.05}>
            <div className="h-full rounded-[8px] border border-line bg-bg p-6">
              <p className="font-mono text-2xl sm:text-3xl font-medium text-coffee">
                350–800 kg/hari
              </p>
              <p className="mt-2.5 text-[15px] leading-relaxed text-text-muted">
                Akumulasi ampas kopi harian dari kedai-kedai kopi skala lokal
                (studi kasus Purwokerto) yang langsung dibuang ke TPS/TPA.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="h-full rounded-[8px] border border-line bg-bg p-6">
              <p className="font-mono text-2xl sm:text-3xl font-medium text-warn">
                CH₄ (Metana)
              </p>
              <p className="mt-2.5 text-[15px] leading-relaxed text-text-muted">
                Ampas basah yang menumpuk di TPA terurai anaerob dan melepas
                metana, gas rumah kaca dengan daya pemanasan jauh di atas CO₂.
              </p>
            </div>
          </FadeUp>
        </div>

        {/* Supporting paragraph + Bar chart */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <FadeUp className="lg:col-span-5">
            <h3 className="font-serif text-2xl leading-snug text-text">
              Mengapa ampas kopi mentah gagal menjadi media tanam?
            </h3>
            <p className="mt-4 text-[16px] leading-[1.7] text-text-muted">
              Di sisi hulu, pembudidaya jamur tiram lokal menghadapi krisis
              bahan baku karena harga serbuk gergaji kayu makin mahal. Ampas
              kopi sebenarnya tersedia melimpah dan kaya nitrogen, namun
              bersifat asam (<span className="font-mono text-warn">pH 5,2–5,8</span>)
              serta berkadar air tinggi. Bila dipakai mentah, substrat cepat
              terkontaminasi kapang liar{" "}
              <em className="italic text-text">Trichoderma</em> sp. yang
              menghambat pertumbuhan miselium.
            </p>
          </FadeUp>

          <FadeUp delay={0.08} className="lg:col-span-7">
            <div className="rounded-[8px] border border-line bg-bg p-6">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-medium text-sm text-text">
                  Perbandingan Emisi Setara CO₂ per Ton Ampas Kopi
                </h4>
                <span className="font-mono text-[11px] text-text-muted">
                  kg CO₂e / ton ampas (indikatif)
                </span>
              </div>

              <div className="h-[220px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={comparisonData}
                    layout="vertical"
                    margin={{ top: 8, right: 24, left: 16, bottom: 8 }}
                  >
                    <CartesianGrid
                      stroke="#E7E5E0"
                      strokeDasharray="3 3"
                      horizontal={false}
                    />
                    <XAxis
                      type="number"
                      tick={{ fill: "#6B6963", fontSize: 12 }}
                      axisLine={{ stroke: "#E7E5E0" }}
                      tickLine={false}
                    />
                    <YAxis
                      type="category"
                      dataKey="jalur"
                      width={135}
                      tick={{ fill: "#161616", fontSize: 13 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: "#F7F6F3" }}
                      contentStyle={{
                        backgroundColor: "#FFFFFF",
                        borderColor: "#E7E5E0",
                        borderRadius: "6px",
                        fontSize: "13px",
                      }}
                      formatter={(value) => [`${value} kg CO₂e`, "Estimasi Emisi"]}
                    />
                    <Bar dataKey="emisiKg" radius={[0, 4, 4, 0]} barSize={32}>
                      {comparisonData.map((entry) => (
                        <Cell key={entry.jalur} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <p className="mt-3 border-t border-line pt-3 text-[12px] text-text-muted">
                Catatan: Data indikatif berdasarkan asumsi konversi awal 1 ton
                ampas di TPA menghasilkan ~1,2 ton CO₂e dibandingkan proses
                biokonversi aerobik-terkendali COFFLOG.
              </p>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
