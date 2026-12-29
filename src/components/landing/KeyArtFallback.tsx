/**
 * What a layout's key-art slot shows when a project has no poster or
 * video yet — a common state for an early-stage deal, not just a test
 * fixture (per PRODUCT.md's deal-by-deal model, materials are often
 * still being gathered). Previously this slot either rendered nothing
 * at all (Centered, FullBleed — a flat, untextured gap) or an ad-hoc
 * rendering of the project title (Split) that duplicated the real
 * hero title shown just below/beside it. One shared, deliberate device
 * instead: the production company's own name, set at a very low,
 * genuinely-background opacity (not the system's tertiary-caption
 * tier, which still reads as competing text at this scale) — present
 * and textured without competing with the actual title.
 */
export default function KeyArtFallback({
  productionCompany,
  position = "center",
}: {
  productionCompany: string;
  /**
   * "top": Centered/FullBleed anchor their real title at the bottom of
   * the same full-bleed frame this fills, so the device sits near the
   * top instead of directly behind that title. "center": Split's image
   * slot is its own bounded box with no title sharing it, so centering
   * here is safe.
   */
  position?: "center" | "top";
}) {
  return (
    <div
      className={`flex h-full w-full overflow-hidden bg-surface px-6 ${
        position === "top"
          ? "items-start justify-center pt-24 sm:pt-32"
          : "items-center justify-center"
      }`}
    >
      <p
        className="text-balance text-center font-display text-display leading-[0.85] text-foreground"
        style={{ opacity: 0.08 }}
      >
        {productionCompany}
      </p>
    </div>
  );
}
