"use client";

import { useReducedMotion as useMotionReducedMotion } from "motion/react";

/**
 * Single shared entry point for prefers-reduced-motion across the app —
 * every new animated client component should import this rather than
 * rolling its own matchMedia check, so there's exactly one place this
 * logic lives. Re-exports Motion's own hook (SSR-safe default `false`,
 * hydrates to the real value).
 */
export const usePrefersReducedMotion = useMotionReducedMotion;
