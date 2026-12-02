"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <header
      id="top"
      className="relative w-full min-h-[calc(100svh-64px)] flex flex-col justify-between overflow-hidden"
      style={{
        background:
          "radial-gradient(70% 70% at 78% 12%, #4F9270 0%, transparent 62%), linear-gradient(180deg, #1B4533 0%, #245A43 58%, #FFFFFF 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1140px] px-6 pt-10 pb-12 sm:pt-14 sm:pb-16 flex-1 flex items-center">
        <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 items-center">
          {/* Left Copy */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <h1 className="font-serif text-[42px] sm:text-[62px] lg:text-[72px] leading-[1.06] tracking-[-0.02em] font-normal text-white">
              Ampas kopi yang tadinya dibuang, kini menjadi media tanam jamur.
            </h1>
            <p className="mt-6 mb-8 max-w-[480px] text-[18px] sm:text-[19px] leading-[1.55] text-white/85">
              COFFLOG menstabilkan ampas kopi kedai, meraciknya menjadi substrat
              jamur tiram, lalu mengomposkan baglog bekasnya. Setiap kilogram
              dicatat agar emisi metana yang dicegah bisa dihitung.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="#inovasi"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4EC7A] border border-[#D4EC7A] px-6 py-3 text-[15px] font-semibold text-[#16301F] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4EC7A]"
              >
                Pelajari inovasinya
              </Link>
              <Link
                href="#proses"
                className="inline-flex items-center gap-2 rounded-full bg-transparent border border-white/45 px-6 py-3 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Lihat cara kerja
              </Link>
            </div>

            {/* Proof avatars */}
            <div className="mt-10 flex items-center gap-3.5 max-w-[380px] text-[14px] leading-snug text-white/85">
              <div className="flex shrink-0">
                <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#245A43] bg-[#D4EC7A] text-[13px] font-semibold text-[#16301F]">
                  K
                </span>
                <span className="-ml-2.5 grid h-9 w-9 place-items-center rounded-full border-2 border-[#245A43] bg-[#9FCFB4] text-[13px] font-semibold text-[#16301F]">
                  R
                </span>
                <span className="-ml-2.5 grid h-9 w-9 place-items-center rounded-full border-2 border-[#245A43] bg-[#E9D9C4] text-[13px] font-semibold text-[#16301F]">
                  L
                </span>
                <span className="-ml-2.5 grid h-9 w-9 place-items-center rounded-full border-2 border-[#245A43] bg-white text-[13px] font-semibold text-[#16301F]">
                  T
                </span>
              </div>
              <span>
                Disimulasikan pada 8 kedai mitra di Purwokerto dan sekitarnya
              </span>
            </div>
          </motion.div>

          {/* Right Real Editorial Photo + Floating Cards */}
          <motion.div
            className="relative"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
          >
            <div className="relative aspect-[4/5] max-h-[540px] w-full rounded-2xl border border-white/25 overflow-hidden shadow-[0_12px_32px_rgba(0,0,0,0.22)]">
              <Image
                src="/images/hero-baglog.jpg"
                alt="Tangan memegang baglog jamur tiram berbahan ampas kopi dengan tubuh buah Pleurotus ostreatus"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>

            {/* Floating Card Top Right */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.22, ease: EASE }}
              className="absolute right-2.5 sm:-right-4 top-6 sm:top-8 w-[168px] rounded-2xl bg-bg text-text p-3.5 sm:p-4 shadow-[0_10px_28px_rgba(0,0,0,0.18)] text-[13px] leading-snug"
            >
              <small className="text-text-muted block">CO₂e dicegah</small>
              <b className="block font-serif text-[28px] font-normal leading-[1.1] mt-1 mb-0.5 tabular-nums">
                1,2 ton
              </b>
              <small className="text-text-muted block">setiap 1 ton ampas</small>
            </motion.div>

            {/* Floating Card Bottom Left */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3, ease: EASE }}
              className="absolute left-2.5 sm:-left-8 bottom-6 sm:bottom-8 w-[200px] rounded-2xl bg-bg text-text p-3.5 sm:p-4 shadow-[0_10px_28px_rgba(0,0,0,0.18)] text-[13px] leading-snug"
            >
              <small className="text-text-muted block">pH substrat</small>
              <b className="block font-serif text-[28px] font-normal leading-[1.1] mt-1 mb-0.5 tabular-nums">
                5,5 → 6,5
              </b>
              <small className="text-text-muted block">
                setelah stabilisasi CaCO₃
              </small>
              <div className="mt-2 flex gap-1">
                <span className="h-1.5 flex-1 rounded-full bg-accent" />
                <span className="h-1.5 flex-1 rounded-full bg-accent" />
                <span className="h-1.5 flex-1 rounded-full bg-accent" />
                <span className="h-1.5 flex-1 rounded-full bg-line" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* 3-stat strip */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.18, ease: EASE }}
        className="mx-auto w-full max-w-[1140px] px-6 pb-8 pt-2"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 text-center gap-5 sm:gap-0 rounded-2xl bg-bg/95 border border-line py-5 px-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <div className="px-4 py-1">
            <b className="block font-serif text-[36px] sm:text-[48px] font-normal leading-[1.05] tracking-[-0.03em] text-text tabular-nums">
              113.000 t
            </b>
            <span className="text-sm text-text-muted">
              ampas kopi nasional per tahun
            </span>
          </div>
          <div className="px-4 py-1 border-t sm:border-t-0 sm:border-l border-line pt-4 sm:pt-1">
            <b className="block font-serif text-[36px] sm:text-[48px] font-normal leading-[1.05] tracking-[-0.03em] text-text tabular-nums">
              350–800 kg
            </b>
            <span className="text-sm text-text-muted">
              per hari di kedai Purwokerto
            </span>
          </div>
          <div className="px-4 py-1 border-t sm:border-t-0 sm:border-l border-line pt-4 sm:pt-1">
            <b className="block font-serif text-[36px] sm:text-[48px] font-normal leading-[1.05] tracking-[-0.03em] text-text tabular-nums">
              3–4 panen
            </b>
            <span className="text-sm text-text-muted">
              sebelum baglog dikomposkan
            </span>
          </div>
        </div>
      </motion.div>
    </header>
  );
}
