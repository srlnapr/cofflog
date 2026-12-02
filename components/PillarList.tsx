import { FadeUp } from "./FadeUp";
import { SectionHeader } from "./SectionHeader";
import { SubstrateDonut } from "./SubstrateDonut";

const PILLARS = [
  {
    num: "01",
    title: "Pra-perlakuan dan stabilisasi ampas kopi.",
    desc: "Kadar air disetel ke 60–65% dan ditambah kalsium karbonat (CaCO₃) untuk menyangga keasaman alami ampas kopi sehingga menekan risiko kontaminasi kapang kompetitor.",
    metric: "pH 5,2–5,8 → 6,2–6,8",
  },
  {
    num: "02",
    title: "Formulasi rasio C/N optimal.",
    desc: "Pencampuran terukur serbuk gergaji 60%, ampas kopi terstabilisasi 25%, dedak halus 13%, dan kapur pertanian 2% menghasilkan rasio karbon-nitrogen ideal (C/N 25:1–30:1).",
    metric: "kolonisasi miselium hingga 15% lebih cepat",
    hasDonut: true,
  },
  {
    num: "03",
    title: "Sirkular ganda (cradle-to-cradle).",
    desc: "Setelah 3–4 kali siklus panen jamur tiram, baglog bekas atau Spent Mushroom Substrate (SMS) dikomposkan secara aerobik menjadi pupuk organik kaya humat untuk hortikultura.",
    metric: "3–4 panen → kompos",
  },
  {
    num: "04",
    title: "Sistem pelacakan jejak karbon.",
    desc: "Prototipe web Waste Traceability System mencatat volume ampas terverifikasi dari tiap kedai mitra dan mengonversinya secara otomatis menjadi estimasi reduksi emisi metana.",
    metric: "kg ampas → kg CO₂e",
  },
];

export function PillarList() {
  return (
    <section id="inovasi" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <SectionHeader
          number="03 · INOVASI"
          title="Empat pilar teknis."
          subtitle="Pendekatan bioproses dan pencatatan terukur untuk mengubah limbah asam menjadi media tanam produktif."
        />

        <div className="divide-y divide-line border-y border-line">
          {PILLARS.map((pillar, index) => (
            <FadeUp key={pillar.num} delay={index * 0.04}>
              <div className="py-8 sm:py-10">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline">
                  <div className="md:col-span-1">
                    <span className="font-mono text-sm text-accent">
                      {pillar.num}
                    </span>
                  </div>
                  <div className="md:col-span-7">
                    <h3 className="font-serif text-2xl sm:text-[28px] leading-[1.2] text-text">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-[16px] leading-[1.65] text-text-muted">
                      {pillar.desc}
                    </p>
                  </div>
                  <div className="md:col-span-4 md:text-right">
                    <span className="inline-block rounded-[6px] bg-accent-soft px-3 py-1.5 font-mono text-xs sm:text-sm font-medium text-accent">
                      {pillar.metric}
                    </span>
                  </div>
                </div>

                {pillar.hasDonut && (
                  <div className="md:pl-[8.333333%]">
                    <SubstrateDonut />
                  </div>
                )}
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
