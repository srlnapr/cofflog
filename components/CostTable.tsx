import { bahan, peralatan } from "@/data/biaya";
import { SectionHeader } from "./SectionHeader";

function formatRp(value: number) {
  return `Rp ${value.toLocaleString("id-ID")}`;
}

export function CostTable() {
  const totalPeralatan = peralatan.reduce(
    (sum, row) => sum + row.jumlah * row.rp,
    0
  );
  const totalBahan = bahan.reduce((sum, row) => sum + row.rp, 0);
  const grandTotal = totalPeralatan + totalBahan;

  return (
    <section id="anggaran" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <SectionHeader
          number="07 · ESTIMASI BIAYA SKALA PERCONTOHAN"
          title="Kebutuhan peralatan dan bahan."
          subtitle="Rincian kebutuhan teknis untuk satu siklus uji coba skala percontohan (pilot). Angka bersifat indikatif."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Tabel 1: Peralatan bioproses */}
          <div className="rounded-[8px] border border-line bg-bg overflow-hidden flex flex-col">
            <div className="border-b border-line bg-bg-soft px-5 py-4">
              <h3 className="font-serif text-xl text-text">
                Peralatan Bioproses
              </h3>
            </div>
            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-line text-[11px] font-mono uppercase tracking-wider text-text-muted">
                    <th className="px-5 py-3 font-medium">Item</th>
                    <th className="px-5 py-3 font-medium">Fungsi</th>
                    <th className="px-5 py-3 font-medium text-right">Jml</th>
                    <th className="px-5 py-3 font-medium text-right">
                      Estimasi (Rp)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-sm">
                  {peralatan.map((row) => (
                    <tr key={row.item}>
                      <td className="px-5 py-3 font-medium text-text">
                        {row.item}
                      </td>
                      <td className="px-5 py-3 text-text-muted">{row.fungsi}</td>
                      <td className="px-5 py-3 text-right font-mono text-text">
                        {row.jumlah}
                      </td>
                      <td className="px-5 py-3 text-right font-mono text-text">
                        {formatRp(row.jumlah * row.rp)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-line bg-bg-soft font-mono text-sm">
                    <td colSpan={3} className="px-5 py-3.5 font-medium text-text">
                      Subtotal Peralatan
                    </td>
                    <td className="px-5 py-3.5 text-right font-medium text-accent">
                      {formatRp(totalPeralatan)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Tabel 2: Bahan baku produksi pilot */}
          <div className="rounded-[8px] border border-line bg-bg overflow-hidden flex flex-col">
            <div className="border-b border-line bg-bg-soft px-5 py-4">
              <h3 className="font-serif text-xl text-text">
                Bahan Baku Produksi Pilot
              </h3>
            </div>
            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-line text-[11px] font-mono uppercase tracking-wider text-text-muted">
                    <th className="px-5 py-3 font-medium">Item</th>
                    <th className="px-5 py-3 font-medium">Fungsi</th>
                    <th className="px-5 py-3 font-medium text-right">Jumlah</th>
                    <th className="px-5 py-3 font-medium text-right">
                      Estimasi (Rp)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-sm">
                  {bahan.map((row) => (
                    <tr key={row.item}>
                      <td className="px-5 py-3 font-medium text-text">
                        {row.item}
                      </td>
                      <td className="px-5 py-3 text-text-muted">{row.fungsi}</td>
                      <td className="px-5 py-3 text-right font-mono text-text">
                        {row.jumlah}
                      </td>
                      <td className="px-5 py-3 text-right font-mono text-text">
                        {formatRp(row.rp)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-line bg-bg-soft font-mono text-sm">
                    <td colSpan={3} className="px-5 py-3.5 font-medium text-text">
                      Subtotal Bahan Baku
                    </td>
                    <td className="px-5 py-3.5 text-right font-medium text-accent">
                      {formatRp(totalBahan)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[8px] border border-line bg-bg-soft px-6 py-4">
          <span className="text-sm text-text-muted">
            Total estimasi kebutuhan skala percontohan (simulasi)
          </span>
          <span className="font-mono text-xl font-medium text-accent">
            {formatRp(grandTotal)}
          </span>
        </div>
      </div>
    </section>
  );
}
