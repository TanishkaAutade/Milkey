"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { COPY } from "@/lib/constants";
import { AnimatePresence, motion } from "framer-motion";

// Milku poses cycled on hover/click
const MILKU_POSES = [
  "/assets/milku/milku-hero.png",
  "/assets/milku/milku-wave.png",
  "/assets/milku/milku-smile.png",
] as const;

type MilkuPose = (typeof MILKU_POSES)[number];

export default function MilkuIntro() {
  const [bubbleIndex, setBubbleIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [activePose, setActivePose] = useState<MilkuPose>(MILKU_POSES[0]);
  const [isHovering, setIsHovering] = useState(false);
  const poseRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleBubble = () => {
    let nextIndex;
    if (COPY.milkuBubbles.length > 1) {
      do {
        nextIndex = Math.floor(Math.random() * COPY.milkuBubbles.length);
      } while (nextIndex === bubbleIndex);
      setBubbleIndex(nextIndex);
    }
  };

  const startPoseCycle = () => {
    setIsHovering(true);
    // Immediately switch to wave
    setActivePose("/assets/milku/milku-wave.png");
    // After 800ms swap to smile, looping between wave and smile
    let toggle = false;
    poseRef.current = setInterval(() => {
      toggle = !toggle;
      setActivePose(
        toggle ? "/assets/milku/milku-smile.png" : "/assets/milku/milku-wave.png"
      );
    }, 900);
  };

  const stopPoseCycle = () => {
    setIsHovering(false);
    if (poseRef.current) {
      clearInterval(poseRef.current);
      poseRef.current = null;
    }
    setActivePose("/assets/milku/milku-hero.png");
  };

  useEffect(() => {
    return () => {
      if (poseRef.current) clearInterval(poseRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 overflow-hidden"
      style={{ background: "var(--color-milkey-milk-white)" }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Milku Illustration */}
        <div className="order-2 lg:order-1 flex justify-center">
          <div
            className={`w-full max-w-md aspect-square rounded-[3rem] flex items-center justify-center relative shadow-sm transition-all duration-1000 ease-out transform ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
            }`}
            style={{ background: "var(--color-milkey-light-gray)" }}
          >
            {/* Speech Bubble */}
            <div
              className="absolute -top-6 -right-6 md:-right-12 p-6 rounded-3xl rounded-bl-sm shadow-xl cursor-pointer z-10 transition-transform duration-300 hover:scale-105 active:scale-95"
              style={{ background: "var(--color-milkey-milk-white)" }}
              onClick={handleBubble}
              onMouseEnter={handleBubble}
            >
              <p
                className="text-lg font-bold"
                style={{ color: "var(--color-milkey-primary-blue)" }}
              >
                {COPY.milkuBubbles[bubbleIndex]}
              </p>
            </div>

            {/* Milku image — AnimatePresence swaps pose on hover */}
            <div
              className="relative w-full h-full p-8 cursor-pointer"
              onMouseEnter={() => { handleBubble(); startPoseCycle(); }}
              onMouseLeave={stopPoseCycle}
              onClick={() => { handleBubble(); }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePose}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: isHovering ? 1.04 : 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={activePose}
                    alt="Milku the MILKEY mascot — a friendly baby calf"
                    fill
                    className="object-contain p-4 drop-shadow-xl"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div
          className={`order-1 lg:order-2 transition-all duration-1000 delay-300 ease-out transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
        >
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-milkey-gold-accent)" }}
          >
            Meet Milku
          </p>
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight"
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--color-milkey-text-navy)",
            }}
          >
            Your Guide to Pure Happiness
          </h2>
          <p
            className="text-lg leading-relaxed mb-8"
            style={{ color: "rgba(30,43,74,0.7)" }}
          >
            Milku isn&apos;t just our mascot; he&apos;s a symbol of the joy and purity we pour into every product.
            From the green pastures to your family&apos;s table, Milku ensures that our promise of premium quality is never compromised.
          </p>
          <button
            className="px-8 py-4 rounded-full text-base font-semibold transition-all duration-200 hover:scale-105 active:scale-95"
            style={{
              background: "var(--color-milkey-text-navy)",
              color: "var(--color-milkey-milk-white)",
            }}
          >
            Read Our Story
          </button>
        </div>

      </div>
    </section>
  );
}
