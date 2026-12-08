import CountUpValue, { type CountUpKind } from "@/components/CountUpValue";

/**
 * Shared stat tile for a single financial figure, used on the slate
 * finance overview, a standalone project's finance room tab, and a
 * slate film's own page — previously three near-identical inline
 * helpers. Pass `numericValue`/`kind` to count up to the figure on
 * mount, or a plain `value` string for a non-numeric fallback (e.g.
 * "Contact us", "—").
 */
export default function FinanceStat({
  label,
  value,
  numericValue,
  kind,
  currencySymbol,
}: {
  label: string;
  value?: string;
  numericValue?: number;
  kind?: CountUpKind;
  currencySymbol?: string;
}) {
  return (
    <div className="rounded-md border border-border bg-background/40 p-3">
      <p className="label-caps text-muted">{label}</p>
      <p className="mt-1 font-figure text-sm font-medium">
        {numericValue !== undefined && kind ? (
          <CountUpValue value={numericValue} kind={kind} currencySymbol={currencySymbol} />
        ) : (
          value
        )}
      </p>
    </div>
  );
}
