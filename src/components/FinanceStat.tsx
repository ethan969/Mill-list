import CountUpValue, { type CountUpKind } from "@/components/CountUpValue";
import StatIcon, { type StatIconKind } from "@/components/StatIcon";

/**
 * Shared stat tile for a single financial figure, used on the slate
 * finance overview, a standalone project's finance room tab, and a
 * slate film's own page — previously three near-identical inline
 * helpers. Pass `numericValue`/`kind` to count up to the figure on
 * mount, or a plain `value` string for a non-numeric fallback (e.g.
 * "Contact us", "—"). Icon/label/numeral stack per DESIGN.md §7; icon
 * defaults from `kind` since every real stat here is money or a percent.
 */
export default function FinanceStat({
  label,
  value,
  numericValue,
  kind,
  currencySymbol,
  icon,
}: {
  label: string;
  value?: string;
  numericValue?: number;
  kind?: CountUpKind;
  currencySymbol?: string;
  icon?: StatIconKind;
}) {
  return (
    <div className="border-t border-border pt-3">
      <StatIcon kind={icon ?? (kind === "percent" ? "percent" : kind ? "money" : "generic")} />
      <p className="label-caps mt-2 text-muted">{label}</p>
      <p className="mt-1 font-display text-section leading-none">
        {numericValue !== undefined && kind ? (
          <CountUpValue value={numericValue} kind={kind} currencySymbol={currencySymbol} />
        ) : (
          value
        )}
      </p>
    </div>
  );
}
