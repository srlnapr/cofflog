import type { Metadata } from "next";
import { Instrument_Serif, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "COFFLOG — Rekayasa Biokonversi Limbah Ampas Kopi Berbasis Sistem Zero-Methane",
  description:
    "Showcase gagasan inovasi EcoFest FMIPA UI: mengubah ampas kopi kedai menjadi substrat baglog jamur tiram (Pleurotus ostreatus) dan kompos organik dengan Waste Traceability System.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${instrumentSerif.variable} ${dmSans.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-bg text-text font-sans antialiased selection:bg-accent-soft selection:text-accent">
        {children}
      </body>
    </html>
  );
}
