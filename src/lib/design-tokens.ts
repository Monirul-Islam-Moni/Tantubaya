/**
 * TANTUBAYA — TypeScript mirror of design tokens.
 *
 * CSS custom properties in `src/styles/tokens.css` are the source of truth.
 * This file exposes the same values for code that needs them in JS/TS
 * (e.g. inline styles, runtime calculations, metadata). Keep in sync.
 */

export const colors = {
  background: "#f7f4ee",
  surface: "#fcfaf6",
  foreground: "#1a1815",
  muted: "#ede7dc",
  mutedForeground: "#6b6459",
  border: "#ded7c9",
  borderStrong: "#c6bdae",
  brand: "#8f3a24",
  brandHover: "#752d1b",
  brandForeground: "#f7f4ee",
  inverse: "#1a1815",
  inverseForeground: "#f7f4ee",
  focus: "#8f3a24",
  danger: "#8b2e2e",
  success: "#4a5d43",
} as const;

export const layout = {
  narrow: "45rem",
  content: "80rem",
  wide: "90rem",
  gutter: "clamp(1.25rem, 4vw, 3rem)",
} as const;

export const motion = {
  duration: {
    instant: "80ms",
    fast: "150ms",
    base: "240ms",
    slow: "420ms",
    slower: "700ms",
  },
  stagger: "60ms",
  ease: {
    standard: "cubic-bezier(0.2, 0, 0, 1)",
    entrance: "cubic-bezier(0.16, 1, 0.3, 1)",
    exit: "cubic-bezier(0.4, 0, 1, 1)",
  },
} as const;

/** Geometry policy: TANTUBAYA uses square corners everywhere. */
export const radius = 0;

/** Product imagery ratio (square). */
export const productImageRatio = "1 / 1";

export const fonts = {
  sans: "var(--font-sans-variable)",
  display: "var(--font-display-variable)",
} as const;

export type ColorToken = keyof typeof colors;
export type LayoutToken = keyof typeof layout;
