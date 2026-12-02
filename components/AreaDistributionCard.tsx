"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { kedai } from "@/data/kedai";

const AREA_COLORS = [
  "#2E5E4A",
  "#5A3E2B",
  "rgba(46, 94, 74, 0.55)",
  "rgba(90, 62, 43, 0.45)",
  "rgba(46, 94, 74, 0.25)",
];

export function AreaDistributionCard() {
  const areaTotals = kedai.reduce<Record<string, number>>((acc, item) => {
    acc[item.area] = (acc[item.area] || 0) + item.volumeBulanIni;
    return acc;
  }, {});

  const totalKg = Object.values(areaTotals).reduce((a, b) => a + b, 0);

  const data = Object.entries(areaTotals)
    .map(([area, kg]) => ({
      area,
      kg,
      persen: Math.round((kg / totalKg) * 100),
    }))
    .sort((a, b) => b.kg - a.kg);

  return (
    <div className="rounded-[10px] border border-line bg-bg p-5 h-full flex flex-col justify-between">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h4 className="font-medium text-sm text-text">
            Distribusi per Area
          </h4>
          <p className="text-[12px] text-text-muted">
            Kontribusi setoran bulan berjalan
          </p>
        </div>
        <span className="font-mono text-[11px] text-text-muted">
          {kedai.length} kedai
        </span>
      </div>

      <div className="relative my-2 h-[175px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="kg"
              nameKey="area"
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={76}
              paddingAngle={3}
              stroke="#FFFFFF"
              strokeWidth={2}
            >
              {data.map((entry, idx) => (
                <Cell
                  key={entry.area}
                  fill={AREA_COLORS[idx % AREA_COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                borderColor: "#E7E5E0",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              formatter={(value, _name, props) => {
                const item = props?.payload as (typeof data)[number] | undefined;
                return [
                  `${Number(value).toLocaleString("id-ID")} kg (${item?.persen ?? 0}%)`,
                  item?.area ?? "",
                ];
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[11px] text-text-muted">Bulan Ini</span>
          <span className="font-mono text-lg font-medium text-text">
            {totalKg.toLocaleString("id-ID")} kg
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-line pt-3">
        {data.map((item, idx) => (
          <div key={item.area} className="flex items-center justify-between gap-1.5 text-[11px]">
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: AREA_COLORS[idx % AREA_COLORS.length] }}
                aria-hidden="true"
              />
              <span className="truncate text-text-muted">{item.area}</span>
            </div>
            <span className="font-mono font-medium text-text shrink-0">
              {item.persen}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
