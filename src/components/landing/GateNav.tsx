import BrandMark from "@/components/landing/BrandMark";
import type { LandingProject } from "@/components/landing/types";

/**
 * Minimal translucent nav bar for the pre-auth gate pages — brand mark
 * left, one outlined "Request access" CTA right that scrolls to the
 * password form. No other links: there's nothing else to navigate to
 * before authentication. DESIGN.md §8.
 */
export default function GateNav({ project }: { project: LandingProject }) {
  return (
    <nav className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <BrandMark project={project} className="h-5" />
        <a
          href="#access"
          className="label-caps rounded-full border border-border px-5 py-2.5 text-foreground transition-colors hover:border-foreground/50"
        >
          Request access
        </a>
      </div>
    </nav>
  );
}
