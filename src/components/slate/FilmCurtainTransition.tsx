"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useState } from "react";
import { createPortal } from "react-dom";
import CurtainPanel from "@/components/CurtainPanel";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { DURATION } from "@/lib/motion-tokens";

/**
 * Wraps a slate-grid film card's link with hover-lift and a curtain-cover
 * transition before navigating — this is the one "between films"
 * transition that's a genuine route change (slate grid -> an individual
 * film's slate page), not an in-room tab switch. The destination page's
 * own data fetch starts as soon as router.push fires (at the cover
 * animation's duration), so perceived wait is curtain-bound, not
 * data-bound-plus-curtain.
 *
 * Takes already-rendered `children` (e.g. PosterImage, a Server
 * Component) rather than importing them itself — keeps the card's own
 * server-only-dependent image/content out of the client bundle; only
 * this thin interactive shell needs to run on the client.
 */
export default function FilmCurtainTransition({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [covering, setCovering] = useState(false);

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    // Reduced motion: navigate immediately, no cosmetic delay at all —
    // a mandatory few-hundred-ms delay for a purely decorative effect
    // would be a real regression for these users.
    if (prefersReducedMotion) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // open-in-new-tab etc.

    e.preventDefault();
    setCovering(true);
    setTimeout(() => router.push(href), DURATION.curtain * 1000);
  }

  return (
    <>
      <motion.div whileHover={{ y: -4 }} transition={{ duration: DURATION.fast }}>
        <Link href={href} onClick={handleClick} className={className}>
          {children}
        </Link>
      </motion.div>
      {covering &&
        // Portal to <body> — this card's own stagger wrapper (.animate-fade-up,
        // which animates `transform`) would otherwise become the containing
        // block for a position:fixed descendant, trapping the curtain inside
        // the card's own box instead of covering the viewport.
        createPortal(<CurtainPanel state="covered" />, document.body)}
    </>
  );
}
