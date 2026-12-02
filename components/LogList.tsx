import { log } from "@/data/log";

export function LogList() {
  return (
    <div className="rounded-[8px] border border-line bg-bg overflow-hidden">
      <div className="border-b border-line px-5 py-4">
        <h4 className="font-medium text-sm text-text">Log Setoran Terbaru</h4>
        <p className="text-[12px] text-text-muted">
          Catatan penimbangan harian oleh petugas lapangan
        </p>
      </div>

      <ul className="divide-y divide-line">
        {log.map((entry, idx) => (
          <li
            key={`${entry.tanggal}-${entry.kedai}-${idx}`}
            className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-sm"
          >
            <div>
              <p className="font-medium text-text">{entry.kedai}</p>
              <p className="font-mono text-[12px] text-text-muted">
                {entry.tanggal} · Petugas: {entry.petugas}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-medium text-text">
                {entry.kg.toFixed(1).replace(".", ",")} kg
              </span>
              <span
                className={`rounded-[4px] px-2 py-0.5 font-mono text-[11px] ${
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
  );
}
