import { tim } from "@/data/tim";
import { SectionHeader } from "./SectionHeader";

export function TeamGrid() {
  return (
    <section
      id="tim"
      className="bg-bg-soft border-t border-line py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <SectionHeader
          number="08 · TIM PENGUSUL"
          title="Pengusul gagasan."
          subtitle="Tim lintas disiplin yang merancang formulasi bioproses dan sistem pencatatan karbon."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {tim.map((anggota, index) => (
            <div
              key={anggota.nama}
              className="rounded-[8px] border border-line bg-bg p-6 flex items-start gap-4"
            >
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-bg-soft font-mono text-sm text-text-muted"
                aria-hidden="true"
              >
                0{index + 1}
              </div>
              <div>
                <h3 className="font-serif text-xl text-text">{anggota.nama}</h3>
                <p className="font-mono text-xs text-accent mt-0.5">
                  {anggota.jurusan}
                </p>
                <p className="mt-2 text-sm text-text-muted">{anggota.peran}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
