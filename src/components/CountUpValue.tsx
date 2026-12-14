"use client";

import { useEffect, useRef } from "react";
import { animate } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { DURATION } from "@/lib/motion-tokens";
import { formatMoneyMinorToMajor, groupMoneyDigits } from "@/lib/money";

export type CountUpKind = "money" | "moneyFrom" | "percent";

// A plain serializable "kind" rather than a format function prop — a
// Server Component can't pass a closure across the RSC boundary into
// this Client Component, so formatting happens here from primitives
// (kind/currencySymbol) instead.
function formatValue(kind: CountUpKind, n: number, currencySymbol: string): string {
  switch (kind) {
    case "money":
      return `${currencySymbol}${groupMoneyDigits(formatMoneyMinorToMajor(n))}`;
    case "moneyFrom":
      return `From ${currencySymbol}${groupMoneyDigits(formatMoneyMinorToMajor(n))}`;
    case "percent":
      return `${n.toFixed(1)}%`;
  }
}

/**
 * Animates a financial figure counting up from 0 to its real value on
 * mount, driving the number directly via the DOM (not React state) so
 * the tween doesn't trigger a re-render on every frame. Renders the
 * final formatted value as static fallback content (SSR, no-JS, and the
 * instant before the effect runs), so there's no flash of "0".
 */
export default function CountUpValue({
  value,
  kind,
  currencySymbol = "",
}: {
  value: number;
  kind: CountUpKind;
  currencySymbol?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion) return;

    node.textContent = formatValue(kind, 0, currencySymbol);
    const controls = animate(0, value, {
      duration: DURATION.slow,
      ease: "easeOut",
      onUpdate: (latest) => {
        node.textContent = formatValue(kind, latest, currencySymbol);
      },
    });
    return () => controls.stop();
  }, [value, kind, currencySymbol, prefersReducedMotion]);

  return <span ref={ref}>{formatValue(kind, value, currencySymbol)}</span>;
}
