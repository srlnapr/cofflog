"use client";

import { useMemo, useState } from "react";
import { kedai, type KedaiItem } from "@/data/kedai";

type SortKey = "nama" | "volumeBulanIni" | "co2e" | "status";
type SortDir = "asc" | "desc";
type StatusFilter = "Semua" | "Terverifikasi" | "Menunggu";

interface KedaiTableProps {
  searchQuery?: string;
}

export function KedaiTable({ searchQuery = "" }: KedaiTableProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("Semua");
  const [sortKey, setSortKey] = useState<SortKey>("volumeBulanIni");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "nama" || key === "status" ? "asc" : "desc");
    }
  };

  const rows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = kedai.filter((item) => {
      const matchesStatus =
        statusFilter === "Semua" || item.status === statusFilter;
      const matchesQuery =
        q === "" ||
        item.nama.toLowerCase().includes(q) ||
        item.area.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });

    return [...filtered].sort((a: KedaiItem, b: KedaiItem) => {
      let cmp = 0;
      if (sortKey === "nama") {
        cmp = a.nama.localeCompare(b.nama, "id");
      } else if (sortKey === "status") {
        cmp = a.status.localeCompare(b.status, "id");
      } else if (sortKey === "volumeBulanIni") {
        cmp = a.volumeBulanIni - b.volumeBulanIni;
      } else if (sortKey === "co2e") {
        cmp = a.volumeBulanIni * 1.2 - b.volumeBulanIni * 1.2;
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [statusFilter, sortKey, sortDir, searchQuery]);

  const sortIndicator = (key: SortKey) => {
    if (sortKey !== key) return "↕";
    return sortDir === "asc" ? "↑" : "↓";
  };

  return (
    <div className="rounded-[10px] border border-line bg-bg overflow-hidden h-full flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <div>
          <h4 className="font-medium text-sm text-text">Daftar Kedai Mitra</h4>
          <p className="text-[12px] text-text-muted">
            {rows.length} kedai ditampilkan · klik kolom untuk urutkan
          </p>
        </div>

        <div
          className="flex items-center gap-1"
          role="group"
          aria-label="Filter status verifikasi"
        >
          {(["Semua", "Terverifikasi", "Menunggu"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-[6px] px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                statusFilter === status
                  ? "bg-accent text-white"
                  : "bg-bg-soft text-text-muted hover:text-text"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-line bg-bg-soft text-[11px] font-mono uppercase tracking-wider text-text-muted">
              <th className="px-5 py-2.5 font-medium">
                <button
                  type="button"
                  onClick={() => handleSort("nama")}
                  className="inline-flex items-center gap-1 hover:text-text"
                >
                  Kedai <span>{sortIndicator("nama")}</span>
                </button>
              </th>
              <th className="px-5 py-2.5 font-medium text-right">
                <button
                  type="button"
                  onClick={() => handleSort("volumeBulanIni")}
                  className="inline-flex items-center gap-1 hover:text-text"
                >
                  Volume (kg) <span>{sortIndicator("volumeBulanIni")}</span>
                </button>
              </th>
              <th className="px-5 py-2.5 font-medium text-right">
                <button
                  type="button"
                  onClick={() => handleSort("co2e")}
                  className="inline-flex items-center gap-1 hover:text-text"
                >
                  CO₂e Dicegah (kg) <span>{sortIndicator("co2e")}</span>
                </button>
              </th>
              <th className="px-5 py-2.5 font-medium text-right">
                <button
                  type="button"
                  onClick={() => handleSort("status")}
                  className="inline-flex items-center gap-1 hover:text-text"
                >
                  Status <span>{sortIndicator("status")}</span>
                </button>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-sm">
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-5 py-8 text-center text-sm text-text-muted"
                >
                  Tidak ada kedai yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
                </td>
              </tr>
            ) : (
              rows.map((item) => {
                const co2e = item.volumeBulanIni * 1.2;
                return (
                  <tr
                    key={item.id}
                    className="hover:bg-bg-soft/60 transition-colors"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-2 w-2 rounded-full shrink-0 ${
                            item.status === "Terverifikasi"
                              ? "bg-accent"
                              : "bg-warn"
                          }`}
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-medium text-text text-[13px]">
                            {item.nama}
                          </p>
                          <p className="text-[11px] text-text-muted">
                            {item.area}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-right font-mono text-[13px] text-text">
                      {item.volumeBulanIni.toLocaleString("id-ID")}
                    </td>
                    <td className="px-5 py-3 text-right font-mono text-[13px] text-accent">
                      {co2e.toLocaleString("id-ID", {
                        minimumFractionDigits: 1,
                        maximumFractionDigits: 1,
                      })}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <span
                        className={`inline-block rounded-[4px] px-2 py-0.5 font-mono text-[11px] ${
                          item.status === "Terverifikasi"
                            ? "bg-accent-soft text-accent"
                            : "bg-bg-soft text-warn border border-line"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
