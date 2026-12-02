import Image from "next/image";
import { FadeUp } from "./FadeUp";

export function MasalahSection() {
  return (
    <section id="masalah" className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1140px] px-6 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
        <FadeUp>
          <h2 className="font-serif text-[32px] sm:text-[48px] font-normal leading-[1.08] tracking-[-0.02em] text-text">
            Dari meja bar ke TPA, lalu menjadi metana.
          </h2>
          <div className="mt-10 font-serif text-[56px] sm:text-[96px] font-normal leading-none tracking-[-0.04em] text-text tabular-nums">
            113.000
            <small className="ml-2 font-sans text-[17px] font-medium tracking-normal text-text-muted">
              ton ampas kopi per tahun
            </small>
          </div>
        </FadeUp>

        <div>
          <FadeUp delay={0.06}>
            <div className="relative mb-7 aspect-[5/4] rounded-2xl border border-line overflow-hidden">
              <Image
                src="/images/masalah-ampas.jpg"
                alt="Tumpukan ampas kopi basah di wadah stainless kedai kopi"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="border-t border-line py-7">
              <h3 className="font-serif text-2xl text-text">
                350–800 kg setiap hari
              </h3>
              <p className="mt-2 max-w-[440px] text-text-muted">
                Itu volume ampas dari kedai-kedai di Purwokerto saja. Sebagian
                besar langsung masuk tempat sampah.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.14}>
            <div className="border-t border-line py-7">
              <h3 className="font-serif text-2xl text-text">
                Ampas basah melepas metana
              </h3>
              <p className="mt-2 max-w-[440px] text-text-muted">
                Menumpuk di TPA, ampas terurai tanpa oksigen dan menghasilkan CH₄,
                gas rumah kaca yang jauh lebih kuat dari CO₂.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.18}>
            <div className="border-t border-line py-7">
              <h3 className="font-serif text-2xl text-text">
                Tidak bisa langsung jadi media tanam
              </h3>
              <p className="mt-2 max-w-[440px] text-text-muted">
                pH 5,2–5,8 dan kadar air tinggi mengundang kapang liar. Petani
                jamur pun makin sulit mendapat serbuk gergaji.
              </p>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
