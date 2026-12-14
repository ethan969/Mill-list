/**
 * The "thin icon above label" mark on a stat tile (DESIGN.md §7) — a
 * tiny set of hand-drawn hairline glyphs, not an icon library dependency,
 * since there are only ever three shapes a financial stat needs here.
 */
export type StatIconKind = "money" | "percent" | "calendar" | "generic";

export default function StatIcon({ kind }: { kind: StatIconKind }) {
  const shared = {
    width: 16,
    height: 16,
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1,
    "aria-hidden": true as const,
  };

  if (kind === "money") {
    return (
      <svg {...shared}>
        <circle cx={8} cy={8} r={6.5} />
        <path d="M8 4.5v7M10 6.2c0-.9-.9-1.7-2-1.7s-2 .6-2 1.5c0 1.9 4 1 4 2.9 0 .9-.9 1.6-2 1.6s-2-.7-2-1.6" />
      </svg>
    );
  }

  if (kind === "percent") {
    return (
      <svg {...shared}>
        <path d="M3 13 13 3" />
        <circle cx={4.5} cy={4.5} r={1.5} />
        <circle cx={11.5} cy={11.5} r={1.5} />
      </svg>
    );
  }

  if (kind === "calendar") {
    return (
      <svg {...shared}>
        <rect x={2} y={3.5} width={12} height={10} rx={1} />
        <path d="M2 6.5h12M5 2v3M11 2v3" />
      </svg>
    );
  }

  return (
    <svg {...shared}>
      <path d="M2 11.5 6 5.5 9.5 9l4.5-6.5" />
    </svg>
  );
}
