import { kedai } from "@/data/kedai";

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

  const maxKg = data[0]?.kg ?? 1;

  return (
    <div className="rounded-xl border border-line bg-bg p-5 h-full flex flex-col justify-between">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h4 className="font-medium text-sm text-text">
            Distribusi per area
          </h4>
          <p className="text-xs text-text-muted mt-0.5">
            Kontribusi setoran bulan berjalan
          </p>
        </div>
        <span className="font-mono tabular-nums text-xs text-text-muted">
          {totalKg.toLocaleString("id-ID")} kg
        </span>
      </div>

      <ul className="my-5 space-y-4 flex-1 flex flex-col justify-center">
        {data.map((item, idx) => {
          const widthPct = Math.round((item.kg / maxKg) * 100);
          const isLeader = idx === 0;
          return (
            <li key={item.area} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className={isLeader ? "font-medium text-text" : "text-text-muted"}>
                  {item.area}
                </span>
                <span className="font-mono tabular-nums text-text shrink-0">
                  {item.kg.toLocaleString("id-ID")} kg{" "}
                  <span className="text-text-muted">({item.persen}%)</span>
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-bg-soft overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    isLeader ? "bg-accent" : "bg-text-muted/35"
                  }`}
                  style={{ width: `${widthPct}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>

      <p className="border-t border-line pt-3 text-xs text-text-muted">
        {kedai.length} kedai mitra aktif di 5 kecamatan
      </p>
    </div>
  );
}
