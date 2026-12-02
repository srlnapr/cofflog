"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { substrat } from "@/data/substrat";
import { parameter } from "@/data/parameter";

const OPACITY_COLORS = [
  "#2E5E4A",
  "rgba(46, 94, 74, 0.72)",
  "rgba(46, 94, 74, 0.45)",
  "rgba(46, 94, 74, 0.22)",
];

export function SubstrateDonut() {
  return (
    <div className="mt-6 grid grid-cols-1 gap-6 rounded-[8px] border border-line bg-bg-soft p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-5 flex flex-col items-center">
        <div className="h-[220px] w-full max-w-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={substrat}
                dataKey="persen"
                nameKey="bahan"
                cx="50%"
                cy="50%"
                innerRadius={56}
                outerRadius={88}
                paddingAngle={2}
                stroke="#FFFFFF"
                strokeWidth={2}
              >
                {substrat.map((entry, idx) => (
                  <Cell
                    key={entry.bahan}
                    fill={OPACITY_COLORS[idx % OPACITY_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  borderColor: "#E7E5E0",
                  borderRadius: "6px",
                  fontSize: "13px",
                  maxWidth: "240px",
                }}
                formatter={(_value, _name, props) => {
                  const item = props?.payload as (typeof substrat)[number] | undefined;
                  if (!item) return ["", ""];
                  return [`${item.persen}% — ${item.peran}`, item.bahan];
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <p className="font-mono text-[11px] text-text-muted text-center">
          Arahkan kursor ke segmen untuk melihat peran tiap bahan
        </p>
      </div>

      <div className="lg:col-span-7 space-y-4">
        <div>
          <h4 className="font-serif text-xl text-text">
            Formulasi Substrat 60 : 25 : 13 : 2
          </h4>
          <ul className="mt-3 space-y-2.5">
            {substrat.map((item, idx) => (
              <li
                key={item.bahan}
                className="flex items-start justify-between gap-3 border-b border-line pb-2 last:border-b-0 last:pb-0"
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 inline-block h-2.5 w-2.5 shrink-0 rounded-[2px]"
                    style={{
                      backgroundColor: OPACITY_COLORS[idx % OPACITY_COLORS.length],
                    }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-medium text-text">{item.bahan}</p>
                    <p className="text-[13px] text-text-muted">{item.peran}</p>
                  </div>
                </div>
                <span className="font-mono text-sm font-medium text-accent shrink-0">
                  {item.persen}%
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-line pt-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted mb-2">
            Parameter Operasi Bioproses
          </p>
          <div className="grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
            {parameter.map((p) => (
              <div key={p.nama} className="flex justify-between gap-2 text-[13px]">
                <span className="text-text-muted">{p.nama}</span>
                <span className="font-mono text-text shrink-0">{p.nilai}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
