import Image from "next/image";
import { FadeUp } from "./FadeUp";

const STEPS = [
  {
    num: 1,
    title: "Pisahkan di kedai",
    desc: "Ampas ditampung di wadah kedap udara, ditimbang, lalu dicatat.",
    img: "/images/inovasi-timbang.jpg",
    alt: "Petugas menimbang wadah kedap udara 20 liter berisi ampas kopi di kedai mitra",
  },
  {
    num: 2,
    title: "Stabilkan dan sterilkan",
    desc: "Kadar air disetel, CaCO₃ ditambahkan, campuran 60:25:13:2 disterilkan pada 100–121 °C.",
    img: "/images/proses-sterilisasi.jpg",
    alt: "Pengukuran pH substrat campuran serbuk gergaji dan ampas kopi dengan CaCO₃",
  },
  {
    num: 3,
    title: "Inkubasi miselium",
    desc: "Bibit jamur tiram diinokulasi hingga baglog penuh, lalu dipanen 3–4 kali.",
    img: "/images/proses-inkubasi.jpg",
    alt: "Deretan baglog jamur tiram berkoloni miselium putih di rak inkubasi",
  },
  {
    num: 4,
    title: "Komposkan sisa baglog",
    desc: "Baglog bekas diurai secara aerobik menjadi pupuk organik kaya humat.",
    img: "/images/inovasi-kompos.jpg",
    alt: "Kompos organik kaya humat hasil pengomposan baglog bekas jamur tiram",
  },
];

export function ProcessFlow() {
  return (
    <section id="proses" className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1140px] px-6">
        <FadeUp className="max-w-[640px] mb-14">
          <h2 className="font-serif text-[32px] sm:text-[48px] font-normal leading-[1.08] tracking-[-0.02em] text-text">
            Empat tahap, dari kedai sampai kebun.
          </h2>
        </FadeUp>

        {/* 4 numbered steps */}
        <div className="grid grid-cols-1 lg:grid-cols-4 border-l-2 lg:border-l-0 lg:border-t-2 border-text">
          {STEPS.map((step, idx) => (
            <FadeUp
              key={step.num}
              delay={idx * 0.06}
              className="relative pl-8 pb-8 lg:pl-0 lg:pt-7 lg:pr-6 lg:pb-2"
            >
              <span
                aria-hidden="true"
                className="absolute left-[-17px] top-0 lg:left-0 lg:-top-[17px] grid h-8 w-8 place-items-center rounded-full bg-text text-bg font-semibold text-sm tabular-nums"
              >
                {step.num}
              </span>

              <div className="relative mb-2 aspect-[4/3] rounded-2xl border border-line overflow-hidden">
                <Image
                  src={step.img}
                  alt={step.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>

              <h3 className="mt-3.5 mb-2 font-serif text-[22px] text-text">
                {step.title}
              </h3>
              <p className="text-[15.5px] leading-relaxed text-text-muted">
                {step.desc}
              </p>
            </FadeUp>
          ))}
        </div>

        {/* Closed-loop callout */}
        <FadeUp delay={0.1}>
          <div className="mt-14 rounded-[18px] bg-accent-soft px-6 py-5 flex items-center gap-4">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="shrink-0 text-accent"
              aria-hidden="true"
            >
              <path d="M20 12a8 8 0 1 1-3-6.2M20 4v4h-4" />
            </svg>
            <p className="text-text">
              Kompos kembali ke pertanian, tempat bahan baku media tanam tumbuh.
              Siklus tertutup, bukan garis lurus menuju TPA.
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
