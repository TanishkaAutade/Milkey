// lib/animation-configs.ts — Framer Motion / GSAP animation presets
// Phase 4+ only. Populate when motion layer is added.

// Placeholder — do not import Framer Motion or GSAP here until Phase 4.

export const ANIMATION_DURATION = {
  fast: 0.2,
  normal: 0.4,
  slow: 0.8,
  cinematic: 1.2,
} as const;

export const EASING = {
  smooth: [0.25, 0.1, 0.25, 1],
  spring: [0.34, 1.56, 0.64, 1],
  cinematic: [0.76, 0, 0.24, 1],
} as const;
