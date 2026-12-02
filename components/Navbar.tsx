"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "masalah", label: "Masalah", href: "/#masalah" },
  { id: "inovasi", label: "Inovasi", href: "/#inovasi" },
  { id: "proses", label: "Cara kerja", href: "/#proses" },
  { id: "dasbor", label: "Dasbor", href: "/#dasbor" },
  { id: "dampak", label: "Dampak", href: "/#dampak" },
];

export function Navbar() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const currentActiveId = pathname !== "/" ? "dasbor" : activeId;

  return (
    <header className="sticky top-0 z-40 w-full bg-bg/90 backdrop-blur-md border-b border-line">
      <div className="mx-auto flex h-16 max-w-[1140px] items-center justify-between px-6">
        <Link
          href="/"
          className="font-serif text-2xl font-medium text-text flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {/* Coffee bean mark */}
          <span
            aria-hidden="true"
            className="relative block h-5 w-3.5 bg-coffee"
            style={{ borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%" }}
          >
            <span className="absolute left-1/2 top-[3px] bottom-[3px] w-[1.5px] -translate-x-1/2 rotate-8 bg-bg" />
          </span>
          COFFLOG
        </Link>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = currentActiveId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`text-[15px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                  isActive
                    ? "text-text font-medium"
                    : "text-text-muted hover:text-text"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/dasbor"
            className="inline-flex items-center justify-center rounded-full bg-accent border border-accent px-5 py-2.5 text-[14px] font-semibold text-white transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Lihat prototipe
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            className="inline-flex md:hidden items-center justify-center rounded-full border border-line p-2 text-text hover:bg-bg-soft"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {mobileOpen ? (
                <>
                  <line x1="4" y1="4" x2="14" y2="14" />
                  <line x1="14" y1="4" x2="4" y2="14" />
                </>
              ) : (
                <>
                  <line x1="2.5" y1="5" x2="15.5" y2="5" />
                  <line x1="2.5" y1="9" x2="15.5" y2="9" />
                  <line x1="2.5" y1="13" x2="15.5" y2="13" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-line bg-bg px-6 py-4"
        >
          <ul className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = currentActiveId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-1 text-base ${
                      isActive ? "text-accent font-medium" : "text-text-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
