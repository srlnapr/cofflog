"use client";

import { useState } from "react";
import Link from "next/link";
import { summary } from "@/data/summary";
import { kedai } from "@/data/kedai";
import { log as initialLog, type LogSetoran } from "@/data/log";
import { parameter } from "@/data/parameter";
import { SectionHeader } from "./SectionHeader";
import { WeeklyChart } from "./WeeklyChart";
import { AreaDistributionCard } from "./AreaDistributionCard";
import { KedaiTable } from "./KedaiTable";

type SidebarTab = "overview" | "kedai" | "log" | "produksi";

interface DashboardContentProps {
  isStandalone?: boolean;
}

const SIDEBAR_ITEMS: { id: SidebarTab; label: string; icon: string }[] = [
  { id: "overview", label: "Ringkasan", icon: "grid" },
  { id: "kedai", label: "Kedai Mitra", icon: "store" },
  { id: "log", label: "Log Setoran", icon: "list" },
  { id: "produksi", label: "Produksi Baglog", icon: "layers" },
];

function SidebarIcon({ name }: { name: string }) {
  if (name === "grid") {
    return (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <rect x="2" y="2" width="5" height="5" rx="1" />
        <rect x="9" y="2" width="5" height="5" rx="1" />
        <rect x="2" y="9" width="5" height="5" rx="1" />
        <rect x="9" y="9" width="5" height="5" rx="1" />
      </svg>
    );
  }
  if (name === "store") {
    return (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path d="M2.5 6.5V13.5H13.5V6.5" />
        <path d="M1.5 3.5H14.5L13.5 6.5H2.5L1.5 3.5Z" />
      </svg>
    );
  }
  if (name === "list") {
    return (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <line x1="5" y1="4" x2="14" y2="4" />
        <line x1="5" y1="8" x2="14" y2="8" />
        <line x1="5" y1="12" x2="14" y2="12" />
        <circle cx="2.5" cy="4" r="0.8" fill="currentColor" />
        <circle cx="2.5" cy="8" r="0.8" fill="currentColor" />
        <circle cx="2.5" cy="12" r="0.8" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M8 2L14 5.5L8 9L2 5.5L8 2Z" />
      <path d="M2 8.5L8 12L14 8.5" />
      <path d="M2 11.5L8 15L14 11.5" />
    </svg>
  );
}

export function DashboardContent({ isStandalone = false }: DashboardContentProps) {
  const [activeTab, setActiveTab] = useState<SidebarTab>("overview");
  const [periode, setPeriode] = useState<"Minggu" | "Bulan">("Minggu");
  const [searchQuery, setSearchQuery] = useState("");
  const [logs, setLogs] = useState<LogSetoran[]>(initialLog);

  // Quick simulation form state for Log Setoran tab
  const [newKedai, setNewKedai] = useState(kedai[0].nama);
  const [newKg, setNewKg] = useState("25.0");
  const [newPetugas, setNewPetugas] = useState("Rafi");

  const extraKg = logs
    .slice(0, logs.length - initialLog.length)
    .reduce((acc, item) => acc + item.kg, 0);

  const totalAmpasKg = summary.totalAmpasKg + extraKg;
  const co2eDicegahKg = totalAmpasKg * 1.2;
  const kedaiAktifCount = kedai.length;

  const handleAddSimulatedLog = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedKg = parseFloat(newKg);
    if (Number.isNaN(parsedKg) || parsedKg <= 0) return;

    const entry: LogSetoran = {
      tanggal: "2026-11-29",
      kedai: newKedai,
      kg: parsedKg,
      petugas: newPetugas,
      status: "Terverifikasi",
    };
    setLogs((prev) => [entry, ...prev]);
    setNewKg("25.0");
  };

  const handleDownloadCsv = () => {
    const header = "ID,Kedai,Area,Volume Bulan Ini (kg),CO2e Dicegah (kg),Status\n";
    const rows = kedai
      .map(
        (k) =>
          `${k.id},"${k.nama}","${k.area}",${k.volumeBulanIni},${(
            k.volumeBulanIni * 1.2
          ).toFixed(1)},${k.status}`
      )
      .join("\n");

    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "cofflog-traceability-simulasi.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-[12px] border border-line bg-bg shadow-[0_1px_2px_rgba(0,0,0,0.04)] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-[230px_1fr]">
        {/* SaaS Left Sidebar */}
        <aside className="border-b border-line bg-bg-soft/70 lg:border-b-0 lg:border-r flex flex-col justify-between p-4">
          <div>
            {/* Sidebar Brand */}
            <div className="flex items-center justify-between px-2 pb-4 border-b border-line">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-[5px] bg-accent font-mono text-[11px] font-medium text-white">
                  C
                </span>
                <span className="font-serif text-lg text-text">COFFLOG</span>
              </div>
              <span className="rounded-[4px] border border-warn/40 bg-bg px-1.5 py-0.5 font-mono text-[10px] text-warn">
                Simulasi
              </span>
            </div>

            {/* Navigation */}
            <nav
              aria-label="Menu dasbor traceability"
              className="mt-4 flex flex-row gap-1 overflow-x-auto pb-1 lg:flex-col lg:pb-0"
            >
              {SIDEBAR_ITEMS.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex shrink-0 items-center gap-2.5 rounded-[6px] px-3 py-2 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-accent ${
                      active
                        ? "bg-bg font-medium text-text shadow-[0_1px_2px_rgba(0,0,0,0.04)] border border-line"
                        : "text-text-muted hover:text-text hover:bg-bg/60"
                    }`}
                  >
                    <SidebarIcon name={item.icon} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom SaaS Info Card + Operator Profile */}
          <div className="hidden lg:block space-y-3 pt-6">
            <div className="rounded-[8px] border border-line bg-bg p-3.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                  Siklus Pilot
                </span>
                <span className="font-mono text-[10px] text-text-muted">
                  Aktif
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-text">
                {summary.periode}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-text-muted">
                Seluruh angka merupakan data dummy demonstrasi prototipe.
              </p>
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="mt-3 w-full rounded-[6px] bg-accent px-2.5 py-1.5 text-[11px] font-medium text-white hover:opacity-90 transition-opacity"
              >
                Ekspor Laporan CSV
              </button>
            </div>

            <div className="flex items-center gap-2.5 rounded-[8px] border border-line bg-bg px-3 py-2">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-soft font-mono text-[11px] font-medium text-accent">
                RN
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-text">
                  Rafi &amp; Nadia
                </p>
                <p className="truncate text-[10px] text-text-muted">
                  Operator Lapangan
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main SaaS Workspace */}
        <div className="bg-bg-soft/40 p-4 sm:p-6 space-y-5">
          {/* Top SaaS Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-2xl leading-tight text-text">
                Waste Traceability System
              </h3>
              <p className="text-[12px] text-text-muted">
                Pemantauan setoran ampas kopi kedai mitra &amp; konversi emisi metana
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari kedai atau area..."
                  aria-label="Cari kedai atau area"
                  className="w-44 sm:w-56 rounded-[6px] border border-line bg-bg px-3 py-1.5 text-xs text-text placeholder:text-text-muted focus:border-accent focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={handleDownloadCsv}
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-line bg-bg px-3 py-1.5 text-xs font-medium text-text hover:border-accent hover:text-accent transition-colors"
              >
                Unduh CSV
              </button>

              {!isStandalone && (
                <Link
                  href="/dasbor"
                  className="inline-flex items-center rounded-[6px] bg-accent px-3 py-1.5 text-xs font-medium text-white hover:opacity-90 transition-opacity"
                >
                  Layar Penuh →
                </Link>
              )}
            </div>
          </div>

          {/* 4 SaaS Highlight KPI Cards */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
            {/* KPI 1 */}
            <div className="rounded-[10px] border border-line bg-bg p-4 flex items-end justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-text-muted">
                    Total Ampas
                  </span>
                  <span className="rounded-[4px] bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] text-accent">
                    +12,4%
                  </span>
                </div>
                <p className="mt-2 font-mono text-2xl font-medium text-text">
                  {totalAmpasKg.toLocaleString("id-ID")}
                  <span className="ml-1 text-xs font-normal text-text-muted">
                    kg
                  </span>
                </p>
              </div>
              {/* Mini Bar Sparkline */}
              <svg width="42" height="28" viewBox="0 0 42 28" aria-hidden="true" className="shrink-0">
                <rect x="2" y="18" width="5" height="10" rx="1" fill="#E6EEE9" />
                <rect x="10" y="14" width="5" height="14" rx="1" fill="#E6EEE9" />
                <rect x="18" y="10" width="5" height="18" rx="1" fill="#2E5E4A" fillOpacity="0.5" />
                <rect x="26" y="6" width="5" height="22" rx="1" fill="#2E5E4A" fillOpacity="0.75" />
                <rect x="34" y="2" width="5" height="26" rx="1" fill="#2E5E4A" />
              </svg>
            </div>

            {/* KPI 2 */}
            <div className="rounded-[10px] border border-line bg-bg p-4 flex items-end justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-text-muted">
                    CO₂e Dicegah
                  </span>
                  <span className="rounded-[4px] bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] text-accent">
                    1,2×
                  </span>
                </div>
                <p className="mt-2 font-mono text-2xl font-medium text-accent">
                  {co2eDicegahKg.toLocaleString("id-ID", {
                    maximumFractionDigits: 1,
                  })}
                  <span className="ml-1 text-xs font-normal text-text-muted">
                    kg
                  </span>
                </p>
              </div>
              {/* Mini Line Sparkline */}
              <svg width="46" height="26" viewBox="0 0 46 26" fill="none" aria-hidden="true" className="shrink-0">
                <path
                  d="M2 22 L12 17 L21 19 L32 9 L44 3"
                  stroke="#2E5E4A"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* KPI 3 */}
            <div className="rounded-[10px] border border-line bg-bg p-4 flex items-end justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-text-muted">
                    Kedai Mitra
                  </span>
                  <span className="rounded-[4px] bg-bg-soft border border-line px-1.5 py-0.5 font-mono text-[10px] text-text-muted">
                    Aktif
                  </span>
                </div>
                <p className="mt-2 font-mono text-2xl font-medium text-text">
                  0{kedaiAktifCount}
                  <span className="ml-1.5 text-xs font-normal text-text-muted">
                    kedai
                  </span>
                </p>
              </div>
              {/* Mini Verification Dots */}
              <div className="flex items-center gap-1 pb-1" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                <span className="h-2.5 w-2.5 rounded-full border border-warn bg-bg-soft" />
              </div>
            </div>

            {/* KPI 4 */}
            <div className="rounded-[10px] border border-line bg-bg p-4 flex items-end justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-text-muted">
                    Baglog Terbuat
                  </span>
                  <span className="rounded-[4px] bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] text-accent">
                    75% C/N
                  </span>
                </div>
                <p className="mt-2 font-mono text-2xl font-medium text-text">
                  {summary.baglogDiproduksi.toLocaleString("id-ID")}
                  <span className="ml-1 text-xs font-normal text-text-muted">
                    unit
                  </span>
                </p>
              </div>
              {/* Mini Progress Arc */}
              <svg width="42" height="26" viewBox="0 0 42 26" fill="none" aria-hidden="true" className="shrink-0">
                <path d="M4 22 C12 22, 16 6, 24 6 C30 6, 33 14, 39 10" stroke="#5A3E2B" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Tab-conditional main content */}
          {activeTab === "overview" && (
            <>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <WeeklyChart periode={periode} onPeriodeChange={setPeriode} />
                </div>
                <div className="lg:col-span-4">
                  <AreaDistributionCard />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <KedaiTable searchQuery={searchQuery} />
                </div>
                <div className="lg:col-span-4">
                  <div className="rounded-[10px] border border-line bg-bg overflow-hidden h-full flex flex-col">
                    <div className="flex items-center justify-between border-b border-line px-4 py-3.5">
                      <div>
                        <h4 className="font-medium text-sm text-text">
                          Log Setoran Terbaru
                        </h4>
                        <p className="text-[11px] text-text-muted">
                          Penimbangan harian lapangan
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab("log")}
                        className="font-mono text-[11px] text-accent hover:underline"
                      >
                        + Catat
                      </button>
                    </div>
                    <ul className="divide-y divide-line flex-1">
                      {logs.slice(0, 5).map((entry, idx) => (
                        <li
                          key={`${entry.tanggal}-${entry.kedai}-${idx}`}
                          className="flex items-center justify-between gap-2 px-4 py-2.5 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-medium text-text">
                              {entry.kedai}
                            </p>
                            <p className="font-mono text-[11px] text-text-muted">
                              {entry.tanggal} · {entry.petugas}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="font-mono font-medium text-text">
                              {entry.kg.toFixed(1).replace(".", ",")} kg
                            </p>
                            <span
                              className={`font-mono text-[10px] ${
                                entry.status === "Terverifikasi"
                                  ? "text-accent"
                                  : "text-warn"
                              }`}
                            >
                              {entry.status}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === "kedai" && (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <KedaiTable searchQuery={searchQuery} />
              </div>
              <div className="lg:col-span-4">
                <AreaDistributionCard />
              </div>
            </div>
          )}

          {activeTab === "log" && (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <form
                  onSubmit={handleAddSimulatedLog}
                  className="rounded-[10px] border border-line bg-bg p-5 space-y-4"
                >
                  <div>
                    <h4 className="font-medium text-sm text-text">
                      Catat Setoran (Simulasi)
                    </h4>
                    <p className="text-[12px] text-text-muted">
                      Uji penambahan log setoran untuk melihat pembaruan metrik
                      CO₂e secara langsung.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="sim-kedai"
                      className="block text-xs font-medium text-text mb-1"
                    >
                      Kedai Mitra
                    </label>
                    <select
                      id="sim-kedai"
                      value={newKedai}
                      onChange={(e) => setNewKedai(e.target.value)}
                      className="w-full rounded-[6px] border border-line bg-bg px-3 py-2 text-xs text-text focus:border-accent focus:outline-none"
                    >
                      {kedai.map((k) => (
                        <option key={k.id} value={k.nama}>
                          {k.nama} ({k.area})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="sim-kg"
                        className="block text-xs font-medium text-text mb-1"
                      >
                        Berat (kg)
                      </label>
                      <input
                        id="sim-kg"
                        type="number"
                        step="0.5"
                        min="1"
                        value={newKg}
                        onChange={(e) => setNewKg(e.target.value)}
                        className="w-full rounded-[6px] border border-line bg-bg px-3 py-2 font-mono text-xs text-text focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="sim-petugas"
                        className="block text-xs font-medium text-text mb-1"
                      >
                        Petugas
                      </label>
                      <select
                        id="sim-petugas"
                        value={newPetugas}
                        onChange={(e) => setNewPetugas(e.target.value)}
                        className="w-full rounded-[6px] border border-line bg-bg px-3 py-2 text-xs text-text focus:border-accent focus:outline-none"
                      >
                        <option value="Rafi">Rafi</option>
                        <option value="Nadia">Nadia</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-[6px] bg-accent px-4 py-2 text-xs font-medium text-white hover:opacity-90 transition-opacity"
                  >
                    Tambahkan ke Log Simulasi
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-[10px] border border-line bg-bg overflow-hidden">
                  <div className="border-b border-line px-5 py-3.5">
                    <h4 className="font-medium text-sm text-text">
                      Riwayat Log Setoran ({logs.length} entri)
                    </h4>
                  </div>
                  <ul className="divide-y divide-line">
                    {logs.map((entry, idx) => (
                      <li
                        key={`${entry.tanggal}-${entry.kedai}-${idx}`}
                        className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-xs"
                      >
                        <div>
                          <p className="font-medium text-text">{entry.kedai}</p>
                          <p className="font-mono text-[11px] text-text-muted">
                            {entry.tanggal} · Petugas: {entry.petugas}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-medium text-text">
                            {entry.kg.toFixed(1).replace(".", ",")} kg
                          </span>
                          <span
                            className={`rounded-[4px] px-2 py-0.5 font-mono text-[10px] ${
                              entry.status === "Terverifikasi"
                                ? "bg-accent-soft text-accent"
                                : "bg-bg-soft text-warn border border-line"
                            }`}
                          >
                            {entry.status}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === "produksi" && (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="lg:col-span-7 rounded-[10px] border border-line bg-bg p-5">
                <h4 className="font-medium text-sm text-text">
                  Parameter Kontrol Kualitas Substrat
                </h4>
                <p className="text-[12px] text-text-muted mt-0.5">
                  Standar bioproses sebelum inokulasi bibit F2{" "}
                  <em>Pleurotus ostreatus</em>
                </p>
                <div className="mt-4 divide-y divide-line border-t border-line">
                  {parameter.map((p) => (
                    <div
                      key={p.nama}
                      className="flex items-center justify-between py-2.5 text-xs"
                    >
                      <span className="text-text-muted">{p.nama}</span>
                      <span className="font-mono font-medium text-text">
                        {p.nilai}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-[10px] border border-line bg-bg p-5 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    Status Sirkular Ganda
                  </span>
                  <h4 className="mt-1 font-serif text-xl text-text">
                    Konversi SMS ke Kompos
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-text-muted">
                    Baglog yang telah melewati 3–4 kali panen dipindahkan ke
                    unit pengomposan aerobik untuk menghasilkan pupuk organik
                    kaya humat.
                  </p>
                </div>
                <div className="mt-5 space-y-2 border-t border-line pt-4 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-text-muted">Total Baglog Pilot</span>
                    <span className="text-text">
                      {summary.baglogDiproduksi.toLocaleString("id-ID")} unit
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">Rasio Formula</span>
                    <span className="text-accent">60 : 25 : 13 : 2</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function DashboardPreview() {
  return (
    <section id="dasbor" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <SectionHeader
          number="05 · DASBOR TRACEABILITY"
          title="Setiap kilogram tercatat."
          subtitle="Prototipe antarmuka Waste Traceability System bergaya SaaS. Seluruh angka di bawah adalah data simulasi untuk demonstrasi sistem."
        />
        <DashboardContent />
      </div>
    </section>
  );
}
