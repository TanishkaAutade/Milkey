"use client";

import Link from "next/link";
import Image from "next/image";
import { COPY } from "@/lib/constants";
import { useState, useEffect, useRef } from "react";
import RippleButton from "@/components/ui/RippleButton";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

const CAROUSEL_ITEMS = [
  {
    src: "/assets/hero/bottle.png",
    label: "MILKEY PREMIUM MILK",
    glow: "rgba(79,125,243,0.22)",
    rim: "rgba(79,125,243,0.35)",
  },
  {
    src: "/assets/products/rasmalai.png",
    label: "MILKEY RASMALAI",
    glow: "rgba(212,175,55,0.18)",
    rim: "rgba(212,175,55,0.30)",
  },
  {
    src: "/assets/products/gulab-jamun.png",
    label: "MILKEY GULAB JAMUN",
    glow: "rgba(200,90,60,0.16)",
    rim: "rgba(200,90,60,0.28)",
  },
  {
    src: "/assets/products/kalakand.png",
    label: "MILKEY KALAKAND",
    glow: "rgba(212,175,55,0.18)",
    rim: "rgba(212,175,55,0.28)",
  },
  {
    src: "/assets/products/peda.png",
    label: "MILKEY PEDA",
    glow: "rgba(79,125,243,0.18)",
    rim: "rgba(123,169,255,0.32)",
  },
] as const;

const INTERVAL_MS = 4500;

export default function Hero() {
  const [isMounted, setIsMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 25 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);

  useEffect(() => {
    setIsMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    intervalRef.current = setInterval(() => {
      setActiveIndex((i) => (i + 1) % CAROUSEL_ITEMS.length);
    }, INTERVAL_MS);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (prefersReducedMotion) return;
    // Only apply tilt on pointer-fine devices (desktop)
    if (window.matchMedia("(pointer: fine)").matches) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const current = CAROUSEL_ITEMS[activeIndex];

  return (
    <section
      className="relative flex min-h-[90vh] items-center overflow-hidden"
      style={{ background: "var(--color-milkey-warm-cream)" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Text Content */}
        <div
          className={`flex flex-col items-start pt-20 lg:pt-0 z-10 transition-all duration-1000 ease-out transform ${
            isMounted ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
        >
          <p
            className="text-sm md:text-base font-semibold uppercase tracking-[0.2em] mb-4"
            style={{ color: "var(--color-milkey-primary-blue)" }}
          >
            {COPY.hero.subheading}
          </p>
          <h1
            className="text-5xl md:text-7xl font-extrabold mb-8 leading-[1.1]"
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--color-milkey-text-navy)",
            }}
          >
            {COPY.hero.headline}
          </h1>

          <div className="flex flex-col sm:flex-row gap-4">
            <RippleButton
              href="/products"
              className="px-8 py-4 rounded-full text-base font-semibold text-white shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-105 active:scale-95 text-center"
              style={{ background: "var(--color-milkey-primary-blue)" }}
            >
              {COPY.hero.cta.primary}
            </RippleButton>
            <RippleButton
              href="/store-locator"
              className="px-8 py-4 rounded-full text-base font-semibold transition-all duration-200 hover:bg-white active:scale-95 text-center"
              style={{
                color: "var(--color-milkey-text-navy)",
                border: "2px solid var(--color-milkey-soft-beige)",
              }}
            >
              {COPY.hero.cta.secondary}
            </RippleButton>
          </div>
        </div>

        {/* Animated Product Carousel */}
        <div
          className="relative h-[400px] md:h-[600px] w-full flex flex-col items-center justify-center"
          style={{ perspective: "1000px" }}
        >
          {/* Soft radial gradient backdrop */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 70% 60% at 50% 55%, rgba(79,125,243,0.13) 0%, rgba(255,255,255,0) 80%)",
            }}
          />

          {/* 3D tilt wrapper — desktop only via spring */}
          <motion.div
            style={{ rotateX, rotateY }}
            className={`w-full max-w-md h-full relative transition-all duration-1000 delay-300 ease-out transform ${
              isMounted ? "translate-x-0 opacity-100" : "translate-x-24 opacity-0"
            }`}
          >
            {/* AnimatePresence carousel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.88, rotate: -3 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, scale: 1, rotate: 0 }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.92, rotate: 2 }
                }
                transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
                className="absolute inset-0 flex flex-col items-center"
              >
                {/* Float animation wrapper */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? {}
                      : { y: [0, -15, 0] }
                  }
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                    ease: "easeInOut",
                  }}
                  className="relative w-full h-[330px] md:h-[490px] top-4"
                  style={{
                    filter: `drop-shadow(0 24px 40px ${current.glow}) drop-shadow(0 0 1px ${current.rim})`,
                  }}
                >
                  <Image
                    src={current.src}
                    alt={current.label}
                    fill
                    className="object-contain"
                    priority={activeIndex === 0}
                  />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Product label — fades with carousel change */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`label-${activeIndex}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="absolute bottom-2 md:bottom-6 text-xs font-bold uppercase tracking-[0.22em] text-center z-20"
              style={{ color: "var(--color-milkey-primary-blue)", opacity: 0.75 }}
            >
              {current.label}
            </motion.p>
          </AnimatePresence>

          {/* Dot indicators */}
          <div className="absolute bottom-8 md:bottom-12 flex gap-2 z-20">
            {CAROUSEL_ITEMS.map((_, i) => (
              <button
                key={i}
                aria-label={`Show ${CAROUSEL_ITEMS[i].label}`}
                onClick={() => {
                  setActiveIndex(i);
                  if (intervalRef.current) clearInterval(intervalRef.current);
                  if (!prefersReducedMotion) {
                    intervalRef.current = setInterval(() => {
                      setActiveIndex((prev) => (prev + 1) % CAROUSEL_ITEMS.length);
                    }, INTERVAL_MS);
                  }
                }}
                className="w-2 h-2 rounded-full transition-all duration-300"
                style={{
                  background:
                    i === activeIndex
                      ? "var(--color-milkey-primary-blue)"
                      : "rgba(79,125,243,0.25)",
                  transform: i === activeIndex ? "scale(1.4)" : "scale(1)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
