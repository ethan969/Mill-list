"use client";

import { motion } from "motion/react";
import { DURATION, EASE_CURTAIN } from "@/lib/motion-tokens";

/**
 * Shared full-viewport curtain visual, reused by IntroCurtain (the
 * skippable post-gate intro) and FilmCurtainTransition (slate-grid ->
 * film navigation). Fill color keys off var(--background) so it reads
 * correctly across all 6 themes, including the one light theme.
 */
export default function CurtainPanel({
  state,
  skipLabel,
  onSkip,
}: {
  state: "covered" | "revealed";
  skipLabel?: string;
  onSkip?: () => void;
}) {
  const covered = state === "covered";

  return (
    <motion.div
      aria-hidden={!covered}
      initial={false}
      animate={{ opacity: covered ? 1 : 0 }}
      transition={{ duration: DURATION.curtain, ease: EASE_CURTAIN }}
      style={{ background: "var(--background)" }}
      className={`fixed inset-0 z-50 ${covered ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      {onSkip && covered && (
        <button
          type="button"
          onClick={onSkip}
          className="label-caps absolute bottom-6 right-6 text-muted transition-colors hover:text-foreground"
        >
          {skipLabel ?? "Skip"}
        </button>
      )}
    </motion.div>
  );
}
