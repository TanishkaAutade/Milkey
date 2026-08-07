import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import AboutTimeline from "@/components/sections/AboutTimeline";

export const metadata: Metadata = {
  title: "Our Story | MILKEY",
  description:
    "Discover the MILKEY story — a legacy of traditional craftsmanship, pure ingredients, and a passion for bringing farm-fresh dairy to every family.",
  openGraph: {
    title: "Our Story | MILKEY",
    description: "Discover the MILKEY story — traditional craftsmanship, pure ingredients, and a passion for farm-fresh dairy.",
    url: "https://milkey.in/about",
    siteName: "MILKEY",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Story | MILKEY",
    description: "Traditional craftsmanship, pure ingredients, farm-fresh dairy. This is the MILKEY story.",
  },
};

const PHILOSOPHY = [
  {
    icon: "🌾",
    title: "Farm First",
    desc: "Every product begins with healthy cattle on green pastures. No shortcuts, no compromises — the farm is our foundation.",
  },
  {
    icon: "🤲",
    title: "Crafted with Hands",
    desc: "Generations-old recipes passed down through families. We cook with patience, tradition, and genuine love for the craft.",
  },
  {
    icon: "✨",
    title: "Premium, Always",
    desc: "We don't make sweets. We create memories. Every bite is designed to transport you to something warm and familiar.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--color-milkey-warm-cream)" }}>

      {/* Hero Banner */}
      <section
        className="relative pt-32 pb-24 overflow-hidden"
        style={{ background: "var(--color-milkey-text-navy)" }}
      >
        {/* Decorative gradient orb */}
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(circle, var(--color-milkey-primary-blue), transparent 70%)", transform: "translate(30%, -30%)" }}
        />
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <p
              className="text-sm font-bold uppercase tracking-[0.25em] mb-5"
              style={{ color: "var(--color-milkey-gold-accent)" }}
            >
              Our Story
            </p>
            <h1
              className="text-5xl md:text-7xl font-extrabold leading-[1.05] mb-8"
              style={{ fontFamily: "var(--font-heading)", color: "#fff" }}
            >
              We Are Selling<br />
              <span style={{ color: "var(--color-milkey-gold-accent)" }}>Memories,</span><br />
              Not Sweets.
            </h1>
            <p className="text-lg leading-relaxed max-w-md" style={{ color: "rgba(255,255,255,0.65)" }}>
              MILKEY was born from a simple belief — that great dairy starts with respect for the farm,
              reverence for tradition, and an uncompromising eye for quality.
            </p>
          </div>

          {/* Milku beside hero text */}
          <div className="relative h-[380px] md:h-[460px] w-full flex items-end justify-center lg:justify-end">
            <div className="w-full max-w-sm h-full relative">
              <Image
                src="/assets/milku/milku-hero.png"
                alt="Milku the Mascot"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Emotional Arc */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6 text-sm font-semibold uppercase tracking-widest" style={{ color: "rgba(30,43,74,0.35)" }}>
              {["Fresh Farm", "Pure Milk", "Traditional Craftsmanship", "Premium Sweets", "Happy Families"].map((step, i, arr) => (
                <span key={step} className="flex items-center gap-3 md:gap-6">
                  <span style={{ color: i % 2 === 0 ? "var(--color-milkey-primary-blue)" : "var(--color-milkey-gold-accent)" }}>{step}</span>
                  {i < arr.length - 1 && <span className="text-gray-300 text-lg">→</span>}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Brand Philosophy Pillars */}
      <section className="py-24" style={{ background: "var(--color-milkey-warm-cream)" }}>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: "var(--color-milkey-primary-blue)" }}>
                Our Philosophy
              </p>
              <h2
                className="text-4xl md:text-5xl font-extrabold"
                style={{ fontFamily: "var(--font-heading)", color: "var(--color-milkey-text-navy)" }}
              >
                What We Stand For
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PHILOSOPHY.map((pillar, i) => (
              <ScrollReveal key={pillar.title} delay={i * 0.12}>
                <div
                  className="group p-10 rounded-[2rem] transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-gray-100"
                  style={{ background: "#fff" }}
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: "var(--color-milkey-light-gray)" }}
                  >
                    {pillar.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: "var(--color-milkey-text-navy)" }}>
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(30,43,74,0.6)" }}>
                    {pillar.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline — reusing existing section component */}
      <ScrollReveal>
        <AboutTimeline />
      </ScrollReveal>

    </div>
  );
}
