import { Inter, Bebas_Neue } from "next/font/google";

// Two families only, per DESIGN.md §3 — Bebas Neue (condensed display
// grotesk placeholder) for every headline/hero/numeral, Inter for
// everything else. Both applied globally on <html> (see layout.tsx):
// there's no more per-project font picker to gate either behind.

export const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: ["400"],
});
