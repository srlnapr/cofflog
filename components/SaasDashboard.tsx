"use client";

import { useState } from "react";
import Link from "next/link";
import { summary } from "@/data/summary";
import { kedai } from "@/data/kedai";
import { log as initialLog, type LogSetoran } from "@/data/log";
import { parameter } from "@/data/parameter";
import {
  batchBaglog as initialBatches,
  jadwalJemputKedai,
  type BatchBaglog,
} from "@/data/petani";
import { WeeklyChart } from "./WeeklyChart";
import { AreaDistributionCard } from "./AreaDistributionCard";
import { KedaiTable } from "./KedaiTable";

export type UserRole = "admin" | "kedai" | "petani";

const ROLE_META: Record<
  UserRole,
  { label: string; badge: string; user: string; sub: string; initials: string }
> = {
  admin: {
    label: "Admin Hub",
    badge: "Pusat bioproses",
    user: "Rafi & Nadia",
    sub: "Operator traceability",
    initials: "AH",
  },
  kedai: {
    label: "Kedai Kopi",
    badge: "Penyetor ampas",
    user: "Kopi Sudut Alun",
    sub: "Purwokerto Timur",
    initials: "KK",
  },
  petani: {
    label: "Pembudidaya Jamur",
    badge: "Mitra inkubasi",
    user: "Kelompok Tani Tiram",
    sub: "Baturraden · Pleurotus",
    initials: "PJ",
  },
};

const NEXT_FASE: Record<BatchBaglog["fase"], BatchBaglog["fase"]> = {
  Sterilisasi: "Inkubasi Miselium",
  "Inkubasi Miselium": "Panen Aktif",
  "Panen Aktif": "Pengomposan SMS",
  "Pengomposan SMS": "Pengomposan SMS",
};

interface SaasDashboardProps {
  initialRole?: UserRole;
  embedded?: boolean;
}

export function SaasDashboard({
  initialRole = "admin",
  embedded = false,
}: SaasDashboardProps) {
  const [role, setRole] = useState<UserRole>(initialRole);
  const [periode, setPeriode] = useState<"Minggu" | "Bulan">("Minggu");
  const [searchQuery, setSearchQuery] = useState("");

  // Shared interactive simulation states
  const [logs, setLogs] = useState<LogSetoran[]>(initialLog);
  const [batches, setBatches] = useState<BatchBaglog[]>(initialBatches);

  // Kedai role: selected cafe & new pickup request state
  const [selectedKedaiId, setSelectedKedaiId] = useState(kedai[0].id);
  const [pickupKg, setPickupKg] = useState("34.5");

  const activeKedai =
    kedai.find((k) => k.id === selectedKedaiId) ?? kedai[0];

  const extraKg = logs
    .slice(0, Math.max(0, logs.length - initialLog.length))
    .reduce((acc, item) => acc + item.kg, 0);

  const totalAmpasKg = summary.totalAmpasKg + extraKg;
  const co2eDicegahKg = totalAmpasKg * 1.2;
  const verifiedKedaiCount = kedai.filter((k) => k.status === "Terverifikasi").length;

  const handleVerifyLog = (index: number) => {
    setLogs((prev) =>
      prev.map((item, idx) =>
        idx === index ? { ...item, status: "Terverifikasi" } : item
      )
    );
  };

  const handleKedaiSubmitPickup = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(pickupKg);
    if (Number.isNaN(val) || val <= 0) return;

    const newEntry: LogSetoran = {
      tanggal: "2026-11-30",
      kedai: activeKedai.nama,
      kg: val,
      petugas: "Rafi",
      status: "Menunggu",
    };
    setLogs((prev) => [newEntry, ...prev]);
    setPickupKg("30.0");
  };

  const handleAdvanceBatch = (kode: string) => {
    setBatches((prev) =>
      prev.map((b) =>
        b.kode === kode ? { ...b, fase: NEXT_FASE[b.fase] } : b
      )
    );
  };

  const handleDownloadCsv = () => {
    const header =
      "ID,Kedai,Area,Volume Bulan Ini (kg),CO2e Dicegah (kg),Status\n";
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
    link.download = `cofflog-${role}-simulasi.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const meta = ROLE_META[role];

  return (
    <div
      className={
        embedded
          ? "rounded-2xl border border-line bg-bg shadow-[0_1px_2px_rgba(0,0,0,0.04)] overflow-hidden"
          : "min-h-screen w-full bg-bg-soft/40 flex flex-col lg:flex-row"
      }
    >
      {/* Left SaaS Sidebar */}
      <aside
        className={`border-b border-line bg-bg lg:border-b-0 lg:border-r flex flex-col justify-between p-4 sm:p-5 ${
          embedded
            ? "lg:w-[248px] shrink-0"
            : "lg:w-[264px] lg:sticky lg:top-0 lg:h-screen shrink-0"
        }`}
      >
        <div>
          {/* Brand + Simulation label */}
          <div className="flex items-center justify-between border-b border-line pb-4">
            <Link
              href="/"
              className="flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-accent font-mono text-xs font-medium text-white">
                C
              </span>
              <span className="font-serif text-xl tracking-[-0.02em] text-text">
                COFFLOG
              </span>
            </Link>
            <span className="rounded-md border border-warn/40 bg-bg-soft px-2 py-0.5 font-mono text-xs text-warn">
              Simulasi
            </span>
          </div>

          {/* 3-User Role Switcher */}
          <div className="mt-6">
            <p className="px-2 font-mono text-xs text-text-muted mb-2">
              Peran pengguna
            </p>
            <div
              className="flex flex-row gap-1 overflow-x-auto pb-1 lg:flex-col lg:pb-0"
              role="tablist"
              aria-label="Pilih peran pengguna dasbor"
            >
              {(["admin", "kedai", "petani"] as const).map((r) => {
                const isSelected = role === r;
                const item = ROLE_META[r];
                return (
                  <button
                    key={r}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setRole(r)}
                    className={`flex shrink-0 items-center justify-between gap-2 rounded-lg px-3 py-2 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent ${
                      isSelected
                        ? "bg-accent text-white"
                        : "bg-bg-soft/70 text-text-muted hover:bg-bg-soft hover:text-text"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium leading-tight">
                        {item.label}
                      </p>
                      <p
                        className={`text-xs mt-0.5 ${
                          isSelected ? "text-white/80" : "text-text-muted"
                        }`}
                      >
                        {item.badge}
                      </p>
                    </div>
                    <span
                      className={`font-mono text-xs px-1.5 py-0.5 rounded-md ${
                        isSelected
                          ? "bg-white/15 text-white"
                          : "bg-bg text-text-muted border border-line"
                      }`}
                    >
                      {item.initials}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Role Context Info */}
          <div className="hidden lg:block mt-6 rounded-xl border border-line bg-bg-soft/60 p-4">
            <p className="font-mono text-xs text-accent">
              Siklus aktif
            </p>
            <p className="mt-1 text-sm font-medium text-text">
              {summary.periode}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
              {role === "admin" &&
                "Verifikasi setoran kedai, pantau tren mingguan, dan ekspor data karbon."}
              {role === "kedai" &&
                "Laporkan volume ampas kedap udara dan lacak jadwal kurir penjemputan."}
              {role === "petani" &&
                "Pantau batch baglog 60:25:13:2, fase inkubasi, dan konversi kompos SMS."}
            </p>
          </div>
        </div>

        {/* Bottom User Profile & Back Link */}
        <div className="hidden lg:block space-y-3 pt-6">
          <div className="flex items-center gap-3 rounded-xl border border-line bg-bg-soft/50 px-3 py-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft font-mono text-xs font-medium text-accent">
              {meta.initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-text">
                {role === "kedai" ? activeKedai.nama : meta.user}
              </p>
              <p className="truncate text-xs text-text-muted">
                {role === "kedai" ? activeKedai.area : meta.sub}
              </p>
            </div>
          </div>

          {!embedded && (
            <Link
              href="/"
              className="flex h-9 w-full items-center justify-center rounded-lg border border-line bg-bg px-3 text-xs font-medium text-text-muted hover:border-text hover:text-text transition-colors duration-150"
            >
              ← Kembali ke showcase
            </Link>
          )}
        </div>
      </aside>

      {/* Main Full-Width SaaS Workspace */}
      <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Workspace Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <div>
            <p className="font-mono text-xs text-accent">
              {meta.label} · {meta.badge}
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl leading-tight text-text">
              {role === "admin" && "Pusat kendali traceability dan emisi"}
              {role === "kedai" && `Portal kedai mitra — ${activeKedai.nama}`}
              {role === "petani" && "Portal pembudidaya jamur dan kompos SMS"}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {role === "admin" && (
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kedai atau area"
                aria-label="Cari kedai atau area"
                className="h-9 w-44 sm:w-56 rounded-lg border border-line bg-bg px-3 text-xs text-text placeholder:text-text-muted focus:border-accent focus:outline-none"
              />
            )}

            {role === "kedai" && (
              <select
                value={selectedKedaiId}
                onChange={(e) => setSelectedKedaiId(e.target.value)}
                aria-label="Ganti akun kedai simulasi"
                className="h-9 rounded-lg border border-line bg-bg px-3 text-xs text-text focus:border-accent focus:outline-none"
              >
                {kedai.map((k) => (
                  <option key={k.id} value={k.id}>
                    {k.nama} ({k.area})
                  </option>
                ))}
              </select>
            )}

            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-bg px-4 text-xs font-medium text-text hover:border-accent hover:text-accent transition-colors duration-150"
            >
              Unduh CSV
            </button>

            {embedded && (
              <Link
                href={`/dasbor?role=${role}`}
                className="inline-flex h-9 items-center rounded-lg bg-accent px-4 text-xs font-medium text-white hover:opacity-90 transition-colors duration-150"
              >
                Buka dasbor penuh →
              </Link>
            )}
          </div>
        </div>

        {/* ==================== ROLE 1: ADMIN HUB ==================== */}
        {role === "admin" && (
          <>
            {/* 4 Clean Stat Cards (Numbers only, no decorative sparklines) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-xl border border-line bg-bg p-5">
                <p className="text-xs text-text-muted">Total ampas terkumpul</p>
                <p className="mt-2 font-mono tabular-nums text-[28px] leading-none font-medium text-text">
                  {totalAmpasKg.toLocaleString("id-ID")} kg
                </p>
                <p className="mt-2 font-mono text-xs text-accent">
                  +12,4% vs siklus awal
                </p>
              </div>

              <div className="rounded-xl border border-line bg-bg p-5">
                <p className="text-xs text-text-muted">Total CO₂e dicegah</p>
                <p className="mt-2 font-mono tabular-nums text-[28px] leading-none font-medium text-accent">
                  {co2eDicegahKg.toLocaleString("id-ID", {
                    maximumFractionDigits: 1,
                  })}{" "}
                  kg
                </p>
                <p className="mt-2 font-mono text-xs text-text-muted">
                  Faktor konversi 1,2×
                </p>
              </div>

              <div className="rounded-xl border border-line bg-bg p-5">
                <p className="text-xs text-text-muted">Kedai mitra aktif</p>
                <p className="mt-2 font-mono tabular-nums text-[28px] leading-none font-medium text-text">
                  {kedai.length} kedai
                </p>
                <p className="mt-2 font-mono text-xs text-text-muted">
                  {verifiedKedaiCount} terverifikasi, {kedai.length - verifiedKedaiCount} menunggu
                </p>
              </div>

              <div className="rounded-xl border border-line bg-bg p-5">
                <p className="text-xs text-text-muted">Baglog diproduksi</p>
                <p className="mt-2 font-mono tabular-nums text-[28px] leading-none font-medium text-text">
                  {summary.baglogDiproduksi.toLocaleString("id-ID")}
                </p>
                <p className="mt-2 font-mono text-xs text-text-muted">
                  Formula 60:25:13:2
                </p>
              </div>
            </div>

            {/* 1 Hero Chart + 1 Ranked List (not two competing charts) */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <WeeklyChart periode={periode} onPeriodeChange={setPeriode} />
              </div>
              <div className="lg:col-span-4">
                <AreaDistributionCard />
              </div>
            </div>

            {/* Table + Verifiable Log */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <KedaiTable searchQuery={searchQuery} />
              </div>
              <div className="lg:col-span-4">
                <div className="rounded-xl border border-line bg-bg overflow-hidden h-full flex flex-col">
                  <div className="border-b border-line px-5 py-4">
                    <h4 className="font-medium text-sm text-text">
                      Verifikasi log setoran
                    </h4>
                    <p className="text-xs text-text-muted mt-0.5">
                      Klik Verifikasi pada entri yang menunggu
                    </p>
                  </div>
                  <ul className="divide-y divide-line flex-1">
                    {logs.slice(0, 6).map((entry, idx) => (
                      <li
                        key={`${entry.tanggal}-${entry.kedai}-${idx}`}
                        className="flex items-center justify-between gap-2 px-5 py-3 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-medium text-text">
                            {entry.kedai}
                          </p>
                          <p className="font-mono text-xs text-text-muted">
                            {entry.tanggal} · {entry.petugas}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono tabular-nums font-medium text-text">
                            {entry.kg.toFixed(1).replace(".", ",")} kg
                          </span>
                          {entry.status === "Terverifikasi" ? (
                            <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-xs text-accent">
                              Terverifikasi
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleVerifyLog(idx)}
                              className="rounded-md border border-warn/50 bg-bg-soft px-2 py-0.5 font-mono text-xs text-warn hover:bg-accent hover:border-accent hover:text-white transition-colors duration-150"
                            >
                              Verifikasi
                            </button>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </>
        )}

        {/* ==================== ROLE 2: KEDAI KOPI ==================== */}
        {role === "kedai" && (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-line bg-bg p-5">
                <p className="text-xs text-text-muted">Setoran bulan ini</p>
                <p className="mt-2 font-mono tabular-nums text-[28px] leading-none font-medium text-text">
                  {activeKedai.volumeBulanIni.toLocaleString("id-ID")} kg
                </p>
                <p className="mt-2 text-xs text-text-muted">
                  Wadah kedap udara 20 L
                </p>
              </div>

              <div className="rounded-xl border border-line bg-bg p-5">
                <p className="text-xs text-text-muted">
                  Kontribusi CO₂e dicegah
                </p>
                <p className="mt-2 font-mono tabular-nums text-[28px] leading-none font-medium text-accent">
                  {(activeKedai.volumeBulanIni * 1.2).toLocaleString("id-ID", {
                    maximumFractionDigits: 1,
                  })}{" "}
                  kg
                </p>
                <p className="mt-2 text-xs text-text-muted">
                  Emisi metana TPA yang dihindari
                </p>
              </div>

              <div className="rounded-xl border border-line bg-bg p-5">
                <p className="text-xs text-text-muted">Status kemitraan</p>
                <p className="mt-2 font-mono text-[28px] leading-none font-medium text-text">
                  {activeKedai.status}
                </p>
                <p className="mt-2 text-xs text-text-muted">
                  Area {activeKedai.area}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <form
                  onSubmit={handleKedaiSubmitPickup}
                  className="rounded-xl border border-line bg-bg p-5 space-y-4 h-full"
                >
                  <div>
                    <h4 className="font-medium text-sm text-text">
                      Lapor ampas siap jemput (simulasi)
                    </h4>
                    <p className="text-xs text-text-muted mt-1">
                      Catat bobot ampas segar di wadah kedap udara untuk
                      dijadwalkan ke kurir COFFLOG.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="kedai-kg-input"
                      className="block text-xs font-medium text-text mb-1.5"
                    >
                      Estimasi berat ampas (kg)
                    </label>
                    <input
                      id="kedai-kg-input"
                      type="number"
                      step="0.5"
                      min="1"
                      value={pickupKg}
                      onChange={(e) => setPickupKg(e.target.value)}
                      className="h-10 w-full rounded-lg border border-line bg-bg px-3 font-mono tabular-nums text-sm text-text focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div className="rounded-lg bg-bg-soft p-3 text-xs text-text-muted space-y-1.5">
                    <div className="flex justify-between">
                      <span>Proyeksi reduksi emisi</span>
                      <span className="font-mono tabular-nums font-medium text-accent">
                        +
                        {((parseFloat(pickupKg) || 0) * 1.2).toLocaleString(
                          "id-ID",
                          { maximumFractionDigits: 1 }
                        )}{" "}
                        kg CO₂e
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Wadah segregasi</span>
                      <span className="font-mono text-text">
                        Kedap udara 20 L
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="h-10 w-full rounded-lg bg-accent px-4 text-xs font-medium text-white hover:opacity-90 transition-colors duration-150"
                  >
                    Kirim permintaan jemput
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-xl border border-line bg-bg overflow-hidden h-full">
                  <div className="border-b border-line px-5 py-4">
                    <h4 className="font-medium text-sm text-text">
                      Jadwal penjemputan dan riwayat setoran
                    </h4>
                    <p className="text-xs text-text-muted mt-0.5">
                      Penjemputan rutin pagi hari agar ampas tetap segar sebelum
                      sterilisasi
                    </p>
                  </div>
                  <ul className="divide-y divide-line">
                    {jadwalJemputKedai.map((j) => (
                      <li
                        key={j.kode}
                        className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-xs"
                      >
                        <div>
                          <p className="font-medium text-text">
                            {j.tanggal} · {j.jam}
                          </p>
                          <p className="text-xs text-text-muted mt-0.5">
                            {j.petugas} · {j.wadah}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono tabular-nums font-medium text-text">
                            {j.estimasiKg.toFixed(1).replace(".", ",")} kg
                          </span>
                          <span
                            className={`rounded-md px-2 py-0.5 font-mono text-xs ${
                              j.status === "Terverifikasi"
                                ? "bg-accent-soft text-accent"
                                : "bg-bg-soft border border-line text-text-muted"
                            }`}
                          >
                            {j.status}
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

        {/* ==================== ROLE 3: PEMBUDIDAYA JAMUR ==================== */}
        {role === "petani" && (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-line bg-bg p-5">
                <p className="text-xs text-text-muted">Total baglog terkelola</p>
                <p className="mt-2 font-mono tabular-nums text-[28px] leading-none font-medium text-text">
                  {batches
                    .reduce((acc, b) => acc + b.jumlahBaglog, 0)
                    .toLocaleString("id-ID")}{" "}
                  unit
                </p>
                <p className="mt-2 text-xs text-text-muted">
                  Formula 60:25:13:2
                </p>
              </div>

              <div className="rounded-xl border border-line bg-bg p-5">
                <p className="text-xs text-text-muted">Target stabilisasi pH</p>
                <p className="mt-2 font-mono tabular-nums text-[28px] leading-none font-medium text-accent">
                  6,2 – 6,8
                </p>
                <p className="mt-2 text-xs text-text-muted">
                  Dinetralkan dari pH 5,2–5,8 dengan CaCO₃
                </p>
              </div>

              <div className="rounded-xl border border-line bg-bg p-5">
                <p className="text-xs text-text-muted">Potensi kompos SMS</p>
                <p className="mt-2 font-mono tabular-nums text-[28px] leading-none font-medium text-coffee">
                  {batches
                    .reduce((acc, b) => acc + b.estimasiKomposKg, 0)
                    .toLocaleString("id-ID")}{" "}
                  kg
                </p>
                <p className="mt-2 text-xs text-text-muted">
                  Pupuk organik setelah 3–4 siklus panen
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="lg:col-span-8 rounded-xl border border-line bg-bg overflow-hidden">
                <div className="border-b border-line px-5 py-4">
                  <h4 className="font-medium text-sm text-text">
                    Pelacakan batch baglog dan kompos SMS
                  </h4>
                  <p className="text-xs text-text-muted mt-0.5">
                    Klik Lanjut fase untuk mensimulasikan progres siklus
                    bioproses
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-line bg-bg-soft text-xs font-mono text-text-muted">
                        <th className="px-4 py-3 font-medium">Batch</th>
                        <th className="px-4 py-3 font-medium">pH stabil</th>
                        <th className="px-4 py-3 font-medium">Fase</th>
                        <th className="px-4 py-3 font-medium text-right">
                          Baglog
                        </th>
                        <th className="px-4 py-3 font-medium text-right">
                          Aksi
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line text-xs">
                      {batches.map((b) => (
                        <tr key={b.kode} className="hover:bg-bg-soft/50">
                          <td className="px-4 py-3">
                            <p className="font-mono font-medium text-text">
                              {b.kode}
                            </p>
                            <p className="text-xs text-text-muted">
                              {b.sumberKedai}
                            </p>
                          </td>
                          <td className="px-4 py-3 font-mono tabular-nums text-text-muted">
                            {b.phAwal} →{" "}
                            <span className="text-accent font-medium">
                              {b.phStabil}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-block rounded-md px-2 py-0.5 font-mono text-xs ${
                                b.fase === "Pengomposan SMS"
                                  ? "bg-accent-soft text-accent"
                                  : "bg-bg-soft border border-line text-text"
                              }`}
                            >
                              {b.fase}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right font-mono tabular-nums text-text">
                            {b.jumlahBaglog}
                          </td>
                          <td className="px-4 py-3 text-right">
                            {b.fase !== "Pengomposan SMS" ? (
                              <button
                                type="button"
                                onClick={() => handleAdvanceBatch(b.kode)}
                                className="rounded-md border border-accent px-2.5 py-1 font-mono text-xs text-accent hover:bg-accent hover:text-white transition-colors duration-150"
                              >
                                Lanjut fase →
                              </button>
                            ) : (
                              <span className="font-mono text-xs text-accent">
                                Siklus selesai
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-4 rounded-xl border border-line bg-bg p-5">
                <h4 className="font-medium text-sm text-text">
                  Standar parameter substrat
                </h4>
                <p className="text-xs text-text-muted mt-0.5">
                  Acuan kontrol kualitas sebelum inokulasi bibit F2{" "}
                  <span className="text-text">Pleurotus ostreatus</span>
                </p>
                <div className="mt-4 divide-y divide-line border-t border-line">
                  {parameter.map((p) => (
                    <div
                      key={p.nama}
                      className="flex items-center justify-between py-2.5 text-xs"
                    >
                      <span className="text-text-muted">{p.nama}</span>
                      <span className="font-mono tabular-nums font-medium text-text">
                        {p.nilai}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
