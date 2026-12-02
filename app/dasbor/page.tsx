import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DashboardContent } from "@/components/DashboardPreview";

export const metadata: Metadata = {
  title: "Dasbor Traceability — COFFLOG",
  description:
    "Prototipe antarmuka Waste Traceability System COFFLOG untuk pencatatan volume ampas kopi dan reduksi emisi CO₂e.",
};

export default function DasborPage() {
  return (
    <div className="min-h-screen flex flex-col bg-bg-soft/50 text-text">
      <Navbar />
      <main className="flex-1 py-8 sm:py-10">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-accent">
                PROTOTIPE SAAS · TRACEABILITY
              </p>
              <h1 className="font-serif text-[28px] sm:text-[36px] leading-[1.15] tracking-[-0.02em] text-text">
                Dasbor Operasional COFFLOG
              </h1>
            </div>
            <Link
              href="/"
              className="inline-flex items-center rounded-[6px] border border-line bg-bg px-3.5 py-1.5 text-xs font-medium text-text-muted hover:border-text hover:text-text transition-colors"
            >
              ← Kembali ke Showcase
            </Link>
          </div>

          <DashboardContent isStandalone />
        </div>
      </main>
      <Footer />
    </div>
  );
}
