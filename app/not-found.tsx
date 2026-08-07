"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { COPY } from "@/lib/constants";

/**
 * Global 404 page — not-found.tsx
 * Uses COPY.notFound from constants, milku-hero.png, gentle float animation.
 */
export default function NotFound() {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center px-6 pt-24 pb-16"
      style={{ background: "var(--color-milkey-warm-cream)" }}
    >
      {/* Milku floating illustration */}
      <div className="relative w-56 h-56 md:w-72 md:h-72 mb-8">
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="w-full h-full relative"
        >
          <Image
            src="/assets/milku/milku-wave.png"
            alt="Milku searching for the page"
            fill
            className="object-contain drop-shadow-2xl"
            priority
          />
        </motion.div>
      </div>

      {/* Copy */}
      <div className="text-center max-w-md">
        <p
          className="text-xs font-bold uppercase tracking-[0.25em] mb-4"
          style={{ color: "var(--color-milkey-gold-accent)" }}
        >
          Error 404
        </p>

        <h1
          className="text-3xl md:text-5xl font-extrabold mb-5 leading-tight"
          style={{ fontFamily: "var(--font-heading)", color: "var(--color-milkey-text-navy)" }}
        >
          {COPY.notFound}
        </h1>

        <p
          className="text-base mb-10"
          style={{ color: "rgba(30,43,74,0.55)" }}
        >
          It seems what you&apos;re looking for has gone out to pasture. Let&apos;s get you back home.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            id="not-found-home-cta"
            className="px-8 py-4 rounded-full text-sm font-semibold text-white shadow-md transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95"
            style={{ background: "var(--color-milkey-primary-blue)" }}
          >
            Back to Home
          </Link>
          <Link
            href="/products"
            id="not-found-products-cta"
            className="px-8 py-4 rounded-full text-sm font-semibold border transition-all duration-200 hover:shadow-md active:scale-95"
            style={{
              color: "var(--color-milkey-text-navy)",
              borderColor: "var(--color-milkey-soft-beige)",
              background: "#fff",
            }}
          >
            Explore Products
          </Link>
        </div>
      </div>
    </div>
  );
}
