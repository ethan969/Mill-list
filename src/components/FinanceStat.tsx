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
  divider = "top",
}: {
  label: string;
  value?: string;
  numericValue?: number;
  kind?: CountUpKind;
  currencySymbol?: string;
  icon?: StatIconKind;
  /**
   * "top" (default): each tile gets its own top rule, laid out in a grid —
   * the shape used by strips that always carry 3-4 real stats (finance tab,
   * slate finance overview, slate film page). "left": a vertical hairline
   * between items in a full-height flex strip with no rule before the
   * first item, per DESIGN.md §7 — for a strip that can structurally hold
   * fewer items than a fixed grid's column count (e.g. room Overview).
   */
  divider?: "top" | "left";
}) {
  return (
    <div
      className={
        divider === "left"
          ? "border-l border-border pl-4 first:border-l-0 first:pl-0"
          : "border-t border-border pt-3"
      }
    >
      <StatIcon kind={icon ?? (kind === "percent" ? "percent" : kind ? "money" : "generic")} />
      <dl>
        <dt className="label-caps mt-2 text-muted">{label}</dt>
        <dd className="mt-1 font-display text-section leading-tight">
          {numericValue !== undefined && kind ? (
            <CountUpValue value={numericValue} kind={kind} currencySymbol={currencySymbol} />
          ) : (
            value
          )}
        </dd>
      </dl>
    </div>
  );
}
