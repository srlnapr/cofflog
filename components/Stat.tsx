"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface StatProps {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
  accent?: boolean;
  warn?: boolean;
}

export function Stat({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  label,
  accent = false,
  warn = false,
}: StatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView || prefersReduced) return;

    const duration = 750;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value, prefersReduced]);

  const shownValue = prefersReduced ? value : displayValue;
  const formatted = shownValue.toLocaleString("id-ID", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  const colorClass = warn
    ? "text-warn"
    : accent
    ? "text-accent"
    : "text-text";

  return (
    <div ref={ref}>
      <p className={`font-mono tabular-nums text-2xl sm:text-3xl font-medium tracking-tight ${colorClass}`}>
        {prefix}
        {formatted}
        {suffix}
      </p>
      <p className="mt-2 text-[13px] leading-snug text-text-muted">{label}</p>
    </div>
  );
}
