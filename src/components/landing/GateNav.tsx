import BrandMark from "@/components/landing/BrandMark";
import type { LandingProject } from "@/components/landing/types";

/**
 * Minimal translucent nav bar for the pre-auth gate pages — brand mark
 * left, one outlined CTA right that scrolls to the password form. No
 * other links: there's nothing else to navigate to before
 * authentication. DESIGN.md §8.
 *
 * The CTA reads "Enter password" (matching PasswordGateForm's own
 * field label) rather than "Request access": the control only ever
 * scrolls to the already-visible password field, so the label now
 * describes what it actually does instead of implying a request sent
 * to anyone.
 */
export default function GateNav({ project }: { project: LandingProject }) {
  return (
    <nav className="absolute inset-x-0 top-0 z-20 border-b border-border bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <BrandMark project={project} className="h-5" />
        <a
          href="#access"
          className="label-caps inline-flex min-h-11 items-center rounded-full border border-border px-5 text-foreground transition-colors hover:border-foreground/50"
        >
          Enter password
        </a>
      </div>
    </nav>
  );
}
