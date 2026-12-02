import Image from "next/image";
import { FadeUp } from "./FadeUp";

export function PillarList() {
  return (
    <section id="inovasi" className="bg-bg pt-4 pb-16 sm:pb-20">
      <div className="mx-auto max-w-[1140px] px-6">
        <FadeUp className="max-w-[640px] mb-14">
          <h2 className="font-serif text-[32px] sm:text-[48px] font-normal leading-[1.08] tracking-[-0.02em] text-text">
            Empat hal teknis yang membuat ampas kopi layak dipakai.
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-6">
          {/* b1: 4 cols */}
          <FadeUp delay={0.04} className="lg:col-span-4 rounded-[22px] border border-line bg-bg-soft p-7 flex flex-col gap-3.5">
            <h3 className="font-serif text-2xl text-text">
              Substrat dengan rasio C/N 25:1–30:1
            </h3>
            <p className="text-base text-text-muted">
              Komposisi terukur untuk mempercepat kolonisasi miselium{" "}
              <em className="italic">Pleurotus ostreatus</em> hingga 15%.
            </p>

            {/* Stacked composition bar */}
            <div className="mt-auto flex h-11 rounded-xl overflow-hidden text-[13px] font-semibold">
              <div
                className="flex items-center pl-3 text-white whitespace-nowrap overflow-hidden"
                style={{ width: "60%", backgroundColor: "var(--coffee)" }}
              >
                Serbuk gergaji 60%
              </div>
              <div
                className="flex items-center pl-2.5 text-white whitespace-nowrap overflow-hidden"
                style={{ width: "25%", backgroundColor: "var(--accent)" }}
              >
                Ampas 25%
              </div>
              <div
                className="flex items-center pl-2 text-text whitespace-nowrap overflow-hidden"
                style={{ width: "13%", backgroundColor: "var(--accent-soft)" }}
              >
                13%
              </div>
              <div
                style={{ width: "2%", backgroundColor: "var(--text)" }}
                title="Kapur pertanian 2%"
              />
            </div>

            <small className="text-xs text-text-muted">
              Dedak halus 13% dan kapur pertanian 2% melengkapi campuran.
            </small>
          </FadeUp>

          {/* b2: 2 cols */}
          <FadeUp delay={0.08} className="lg:col-span-2 rounded-[22px] border border-accent bg-accent text-white p-7 flex flex-col gap-3.5">
            <div className="font-serif text-[52px] font-normal leading-none tracking-[-0.03em] tabular-nums">
              6,2–6,8
            </div>
            <h3 className="font-serif text-2xl text-white">
              pH netral lewat CaCO₃
            </h3>
            <p className="text-base text-white/85">
              Dari asam 5,2–5,8, dengan kadar air disetel 60–65%.
            </p>
          </FadeUp>

          {/* b3: 3 cols */}
          <FadeUp delay={0.12} className="lg:col-span-3 rounded-[22px] border border-line bg-bg-soft p-7 flex flex-col gap-3.5">
            <div className="relative aspect-video rounded-2xl border border-line overflow-hidden">
              <Image
                src="/images/inovasi-kompos.jpg"
                alt="Kompos organik kaya humat dari baglog bekas jamur tiram"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <h3 className="font-serif text-2xl text-text">Siklus ganda</h3>
            <p className="text-base text-text-muted">
              Setelah 3–4 kali panen, baglog bekas dikomposkan aerobik menjadi
              pupuk kaya humat untuk hortikultura. Tidak ada yang berakhir di
              TPA.
            </p>
          </FadeUp>

          {/* b4: 3 cols */}
          <FadeUp delay={0.16} className="lg:col-span-3 rounded-[22px] border border-line bg-bg-soft p-7 flex flex-col gap-3.5">
            <div className="relative aspect-video rounded-2xl border border-line overflow-hidden">
              <Image
                src="/images/inovasi-timbang.jpg"
                alt="Petugas menimbang wadah kedap udara berisi ampas kopi di kedai mitra"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <h3 className="font-serif text-2xl text-text">
              Pelacakan jejak karbon
            </h3>
            <p className="text-base text-text-muted">
              Prototipe web mencatat volume ampas terverifikasi dari tiap kedai
              dan mengubahnya menjadi estimasi emisi yang dicegah.
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
