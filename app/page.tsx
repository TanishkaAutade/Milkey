import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import MilkuIntro from "@/components/sections/MilkuIntro";
import AboutTimeline from "@/components/sections/AboutTimeline";
import WhyMilkey from "@/components/sections/WhyMilkey";
import ProductsShowcase from "@/components/sections/ProductsShowcase";
import MilkuRecommends from "@/components/sections/MilkuRecommends";
import Process from "@/components/sections/Process";
import Gallery from "@/components/sections/Gallery";
import Reviews from "@/components/sections/Reviews";
import InstagramSection from "@/components/sections/InstagramSection";
import StoreLocator from "@/components/sections/StoreLocator";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "MILKEY — Farm To Family | Premium Dairy & Traditional Sweets",
  description:
    "Freshness Crafted with Love. MILKEY brings you premium dairy products and traditional Indian sweets — from farm to your family.",
  openGraph: {
    title: "MILKEY — Farm To Family | Premium Dairy & Traditional Sweets",
    description: "Freshness Crafted with Love. Premium dairy and traditional Indian sweets, crafted from farm to family.",
    url: "https://milkey.in",
    siteName: "MILKEY",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MILKEY — Farm To Family",
    description: "Premium dairy and traditional Indian sweets, crafted from farm to family.",
  },
};

/**
 * Home page — /
 * Phase 2 Part A: Hero, MilkuIntro, AboutTimeline, WhyMilkey sections added.
 * Full section list remaining for Part B+:
 *   Products → Milku Recommends → Process → Gallery → Reviews → Instagram → Store Locator
 */
export default function HomePage() {
  return (
    <div className="pt-18">
      <ScrollReveal><Hero /></ScrollReveal>
      <ScrollReveal><MilkuIntro /></ScrollReveal>
      <ScrollReveal><AboutTimeline /></ScrollReveal>
      <ScrollReveal><WhyMilkey /></ScrollReveal>
      
      <ScrollReveal><ProductsShowcase /></ScrollReveal>
      <ScrollReveal><MilkuRecommends /></ScrollReveal>
      <Process />
      <ScrollReveal><Gallery /></ScrollReveal>
      <ScrollReveal><Reviews /></ScrollReveal>
      <ScrollReveal><InstagramSection /></ScrollReveal>
      <ScrollReveal><StoreLocator /></ScrollReveal>
    </div>
  );
}
