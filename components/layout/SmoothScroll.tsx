"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();
  
  const options = {
    lerp: 0.1,
    duration: 1.5,
    smoothWheel: !shouldReduceMotion, // disable smooth scroll for prefers-reduced-motion
  };

  return (
    <ReactLenis root options={options}>
      {children}
    </ReactLenis>
  );
}
