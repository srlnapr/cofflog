"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { kedai } from "@/data/kedai";
import { summary } from "@/data/summary";
import { weekly } from "@/data/weekly";
import { FadeUp } from "./FadeUp";

export function DashboardPreview() {
  const maxWeekly = Math.max(...weekly.map((w) => w.kg));
  const previewKedai = kedai.slice(0, 5);
  const prefersReduced = useReducedMotion();

  return (
    <section id="dasbor" className="bg-bg-soft py-16 sm:py-20">
      <div className="mx-auto max-w-[1140px] px-6">
        <FadeUp className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div className="max-w-[640px]">
            <h2 className="font-serif text-[32px] sm:text-[48px] font-normal leading-[1.08] tracking-[-0.02em] text-text">
              Setiap kilogram tercatat.
            </h2>
            <p className="mt-4 text-text-muted">
              Pratinjau prototipe Waste Traceability System. Seluruh angka di
              bawah adalah data simulasi untuk demonstrasi antarmuka.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/dasbor?role=admin"
              className="rounded-full border border-line bg-bg px-4 py-2 text-xs font-medium text-text hover:border-accent hover:text-accent transition-colors"
            >
              Admin Hub
            </Link>
            <Link
              href="/dasbor?role=kedai"
              className="rounded-full border border-line bg-bg px-4 py-2 text-xs font-medium text-text hover:border-accent hover:text-accent transition-colors"
            >
              Kedai Kopi
            </Link>
            <Link
              href="/dasbor?role=petani"
              className="rounded-full border border-line bg-bg px-4 py-2 text-xs font-medium text-text hover:border-accent hover:text-accent transition-colors"
            >
              Pembudidaya Jamur
            </Link>
            <Link
              href="/dasbor"
              className="rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white hover:opacity-90 transition-opacity"
            >
              Buka dasbor penuh →
            </Link>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.25fr_1fr]">
          {/* Left Card: 2 KPIs + Table */}
          <div className="rounded-[18px] border border-line bg-bg p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <div className="rounded-[14px] bg-bg-soft p-4">
                <b className="block font-serif text-[34px] font-normal leading-[1.1] text-text tabular-nums">
                  {summary.totalAmpasKg.toLocaleString("id-ID")} kg
                </b>
                <span className="text-[13px] text-text-muted">
                  Ampas terkumpul, {summary.periode}
                </span>
              </div>
              <div className="rounded-[14px] bg-bg-soft p-4">
                <b className="block font-serif text-[34px] font-normal leading-[1.1] text-accent tabular-nums">
                  {(summary.co2eDicegahKg / 1000)
                    .toFixed(2)
                    .replace(".", ",")}{" "}
                  t
                </b>
                <span className="text-[13px] text-text-muted">
                  CO₂e dicegah (estimasi)
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[15px]">
                <thead>
                  <tr className="border-b border-line text-[13px] text-text-muted">
                    <th className="py-2.5 px-2 text-left font-medium">Kedai</th>
                    <th className="py-2.5 px-2 text-right font-medium">
                      Volume (kg)
                    </th>
                    <th className="py-2.5 px-2 text-right font-medium">
                      CO₂e (kg)
                    </th>
                    <th className="py-2.5 px-2 text-left font-medium">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {previewKedai.map((k) => (
                    <tr key={k.id} className="border-b border-line last:border-b-0">
                      <td className="py-2.5 px-2 text-text">{k.nama}</td>
                      <td className="py-2.5 px-2 text-right tabular-nums text-text">
                        {k.volumeBulanIni.toLocaleString("id-ID")}
                      </td>
                      <td className="py-2.5 px-2 text-right tabular-nums text-text">
                        {(k.volumeBulanIni * 1.2).toLocaleString("id-ID", {
                          maximumFractionDigits: 0,
                        })}
                      </td>
                      <td className="py-2.5 px-2 text-text">
                        <span
                          className={`inline-block h-2 w-2 rounded-full mr-1.5 ${
                            k.status === "Terverifikasi"
                              ? "bg-accent"
                              : "bg-[#D9B35B]"
                          }`}
                          aria-hidden="true"
                        />
                        {k.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Card: Weekly Spark Bars */}
          <div className="rounded-[18px] border border-line bg-bg p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] flex flex-col justify-between">
            <div>
              <h3 className="font-sans text-[20px] font-semibold text-text">
                Volume mingguan
              </h3>
              <small className="text-[13px] text-text-muted">
                Delapan minggu terakhir, kg ampas
              </small>

              <div className="mt-4 flex h-[130px] items-end gap-2">
                {weekly.map((w, idx) => {
                  const pct = Math.round((w.kg / maxWeekly) * 100);
                  const isLast = idx === weekly.length - 1;
                  return (
                    <motion.div
                      key={w.minggu}
                      title={`${w.minggu}: ${w.kg} kg`}
                      initial={prefersReduced ? { height: `${pct}%` } : { height: "0%" }}
                      whileInView={{ height: `${pct}%` }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`flex-1 rounded-t-[6px] rounded-b-[2px] ${
                        isLast ? "bg-accent" : "bg-accent-soft"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="mt-2 flex justify-between text-xs text-text-muted">
                <span>M1</span>
                <span>M8</span>
              </div>
            </div>

            <div className="mt-6 border-t border-line pt-4">
              <p className="text-[13px] text-text-muted">
                Setoran terbaru: Rumah Sangrai Harmoni, 48,5 kg, terverifikasi.
              </p>
              <Link
                href="/dasbor"
                className="mt-3 inline-flex text-sm font-semibold text-accent hover:underline"
              >
                Kelola 3 peran di dasbor penuh →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
