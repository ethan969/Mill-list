/**
 * JS-numeric mirror of the motion duration/easing custom properties in
 * globals.css (the --duration-* and --ease-* variables). A JS animation
 * library's numeric props (Motion's `transition.duration`, in seconds)
 * can't read a CSS custom property without an extra getComputedStyle
 * call, so these are kept in sync by hand — update both places together.
 */
export const DURATION = {
  fast: 0.15,
  base: 0.3,
  slow: 0.5,
  curtain: 0.65,
} as const;

export const EASE_STANDARD = [0.22, 1, 0.36, 1] as const;
export const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const;
