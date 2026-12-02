"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { weekly } from "@/data/weekly";

interface WeeklyChartProps {
  periode: "Minggu" | "Bulan";
  onPeriodeChange?: (p: "Minggu" | "Bulan") => void;
}

export function WeeklyChart({ periode, onPeriodeChange }: WeeklyChartProps) {
  const monthlyData = [
    { label: "Sep 2026", kg: weekly[0].kg + weekly[1].kg + weekly[2].kg },
    { label: "Okt 2026", kg: weekly[3].kg + weekly[4].kg + weekly[5].kg },
    { label: "Nov 2026", kg: weekly[6].kg + weekly[7].kg },
  ];

  const chartData =
    periode === "Minggu"
      ? weekly.map((w) => ({ label: w.minggu, kg: w.kg }))
      : monthlyData;

  return (
    <div className="rounded-[10px] border border-line bg-bg p-5 h-full flex flex-col">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h4 className="font-medium text-sm text-text">
            Ringkasan Volume Ampas
          </h4>
          <p className="text-[12px] text-text-muted">
            Tren pengumpulan ampas kopi terverifikasi (kg)
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {onPeriodeChange && (
            <div
              className="inline-flex rounded-[6px] border border-line bg-bg-soft p-0.5"
              role="group"
              aria-label="Filter periode grafik"
            >
              {(["Minggu", "Bulan"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => onPeriodeChange(p)}
                  className={`rounded-[4px] px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    periode === p
                      ? "bg-bg text-text shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                      : "text-text-muted hover:text-text"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="h-[230px] w-full flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 12, left: -8, bottom: 0 }}
          >
            <CartesianGrid
              stroke="#E7E5E0"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="label"
              tick={{ fill: "#6B6963", fontSize: 11 }}
              axisLine={{ stroke: "#E7E5E0" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#6B6963", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={48}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                borderColor: "#E7E5E0",
                borderRadius: "8px",
                boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                fontSize: "12px",
              }}
              formatter={(value) => [
                `${Number(value).toLocaleString("id-ID")} kg`,
                "Volume Ampas",
              ]}
            />
            <Area
              type="monotone"
              dataKey="kg"
              stroke="#2E5E4A"
              strokeWidth={2}
              fill="#2E5E4A"
              fillOpacity={0.1}
              dot={{
                r: 3,
                fill: "#2E5E4A",
                stroke: "#FFFFFF",
                strokeWidth: 1.5,
              }}
              activeDot={{ r: 5, fill: "#2E5E4A", stroke: "#FFFFFF", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
