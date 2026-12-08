"use client";

import { useEffect, useState } from "react";
import CurtainPanel from "@/components/CurtainPanel";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { DURATION } from "@/lib/motion-tokens";

/**
 * Skippable 1.5s intro curtain shown the first time a room is entered in
 * this browser tab. Rendered alongside `children` in room/layout.tsx, never
 * wrapping them, so it never gates document/data fetching underneath.
 * Gated on sessionStorage (not the 7-day auth cookie) — "have I seen the
 * intro in this tab session" is orthogonal to "am I still authenticated".
 */
export default function IntroCurtain({ slug }: { slug: string }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState<"checking" | "covered" | "revealed" | "done">(
    "checking"
  );

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(`intro_seen_${slug}`) === "1";
    } catch {
      // sessionStorage unavailable (private browsing, blocked storage) — skip the intro.
      seen = true;
    }
    if (seen || prefersReducedMotion) {
      // Reading sessionStorage/matchMedia-derived state must happen
      // post-mount (SSR has neither), so this can't be computed during
      // render — a legitimate one-time sync-with-external-system effect,
      // not a case of derivable state.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhase("done");
      return;
    }
    setPhase("covered");
    const revealTimer = setTimeout(() => setPhase("revealed"), 1500);
    return () => clearTimeout(revealTimer);
  }, [slug, prefersReducedMotion]);

  useEffect(() => {
    if (phase !== "revealed") return;
    try {
      sessionStorage.setItem(`intro_seen_${slug}`, "1");
    } catch {
      // Non-fatal — worst case the intro replays once more this tab.
    }
    const doneTimer = setTimeout(() => setPhase("done"), DURATION.curtain * 1000);
    return () => clearTimeout(doneTimer);
  }, [phase, slug]);

  if (phase === "checking" || phase === "done") return null;

  return (
    <CurtainPanel
      state={phase === "covered" ? "covered" : "revealed"}
      onSkip={() => setPhase("revealed")}
    />
  );
}
