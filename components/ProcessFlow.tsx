"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { CircularDiagram } from "./CircularDiagram";

const STEPS = [
  {
    id: 1,
    code: "TAHAP 01",
    title: "Segregasi di kedai",
    short: "Pemilahan kedap udara & pencatatan bobot awal.",
    detail:
      "Ampas kopi dikumpulkan langsung di kedai mitra menggunakan wadah kedap udara berkapasitas 20 L agar tidak melapuk dan tidak melepas metana. Setiap setoran ditimbang dan dicatat ke sistem traceability.",
    spec: "Wadah kedap udara 20 L · Timbangan digital",
  },
  {
    id: 2,
    code: "TAHAP 02",
    title: "Pra-perlakuan dan sterilisasi",
    short: "Penyetelan kadar air 60–65%, pH 6,2–6,8, dan sterilisasi.",
    detail:
      "Penyetelan kadar air 60–65%, penambahan CaCO₃ untuk menaikkan pH ke rentang 6,2–6,8, pencampuran formula 60:25:13:2 (serbuk gergaji, ampas kopi, dedak halus, kapur), lalu sterilisasi menggunakan autoclave/steamer pada suhu 100–121 °C.",
    spec: "pH 6,2–6,8 · Suhu 100–121 °C",
  },
  {
    id: 3,
    code: "TAHAP 03",
    title: "Inkubasi miselium",
    short: "Inokulasi bibit Pleurotus ostreatus hingga panen.",
    detail:
      "Inokulasi bibit F2 Pleurotus ostreatus ke dalam baglog steril secara aseptis, dilanjutkan inkubasi hingga miselium putih memenuhi seluruh media, lalu panen jamur tiram sebanyak 3–4 kali siklus.",
    spec: "Bibit F2 · 3–4 kali panen",
  },
  {
    id: 4,
    code: "TAHAP 04",
    title: "Pengomposan SMS",
    short: "Konversi baglog bekas menjadi pupuk organik kaya humat.",
    detail:
      "Baglog bekas panen (Spent Mushroom Substrate) dibongkar dan dikomposkan secara aerobik menjadi pupuk organik kaya senyawa humat untuk budidaya hortikultura.",
    spec: "Kompos aerobik · Pupuk hortikultura",
  },
];

export function ProcessFlow() {
  const [selectedId, setSelectedId] = useState<number>(1);
  const prefersReduced = useReducedMotion();
  const activeStep = STEPS.find((s) => s.id === selectedId) ?? STEPS[0];

  return (
    <section
      id="cara-kerja"
      className="bg-bg-soft border-y border-line py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <SectionHeader
          number="04 · CARA KERJA SISTEM"
          title="Empat tahap, satu siklus tertutup."
          subtitle="Klik setiap tahap di bawah untuk melihat spesifikasi proses dan parameter kontrol."
        />

        {/* Flow line + 4 steps */}
        <div className="relative">
          {/* Animated horizontal connecting line on desktop */}
          <div
            className="hidden lg:block absolute top-7 left-[12%] right-[12%] h-[1px] bg-line"
            aria-hidden="true"
          >
            <motion.div
              className="h-full bg-accent origin-left"
              initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => {
              const isSelected = step.id === selectedId;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setSelectedId(step.id)}
                  aria-expanded={isSelected}
                  className={`relative text-left rounded-[8px] border p-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    isSelected
                      ? "border-accent bg-bg shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                      : "border-line bg-bg hover:border-text-muted"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs px-2 py-0.5 rounded-[4px] ${
                        isSelected
                          ? "bg-accent text-white"
                          : "bg-bg-soft text-text-muted"
                      }`}
                    >
                      {step.code}
                    </span>
                    <span className="font-mono text-xs text-text-muted">
                      {isSelected ? "Aktif" : "Detail →"}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl text-text">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-text-muted">
                    {step.short}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detail panel */}
        <div className="mt-6 rounded-[8px] border border-line bg-bg p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
            <div>
              <span className="font-mono text-xs text-accent">
                {activeStep.code}
              </span>
              <h4 className="font-serif text-2xl text-text mt-1">
                {activeStep.title}
              </h4>
            </div>
            <span className="font-mono text-xs rounded-[4px] bg-accent-soft px-2.5 py-1 text-accent">
              {activeStep.spec}
            </span>
          </div>
          <p className="mt-4 text-[16px] leading-[1.7] text-text-muted max-w-3xl">
            {activeStep.detail}
          </p>
        </div>

        <CircularDiagram />
      </div>
    </section>
  );
}
