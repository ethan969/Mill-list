/**
 * The one line of copy most tied to "secure" in the gate's brief — was
 * three different treatments (a real <footer> with a top hairline on
 * Centered, a bare unbordered <p> with two different margins on Split
 * and FullBleed). One shared, consistently-styled component now, text
 * unchanged.
 */
export default function ConfidentialityFooter({
  align = "center",
}: {
  /** Split's content column is left-aligned; Centered/FullBleed are centered. */
  align?: "center" | "left";
}) {
  return (
    <footer
      className={`relative mt-12 w-full border-t border-border pb-8 pt-6 text-[11px] tracking-wide text-muted ${
        align === "left" ? "text-left" : "text-center"
      }`}
    >
      For authorized recipients only. Materials are confidential.
    </footer>
  );
}
