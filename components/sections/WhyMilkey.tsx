"use client";

import React from "react";

const FEATURES = [
  { title: "Fresh Milk", desc: "Sourced daily from our own happy, healthy cattle." },
  { title: "Farm Fresh Ingredients", desc: "No artificial flavors, just pure natural goodness." },
  { title: "Traditional Recipes", desc: "Crafted using generations-old authentic techniques." },
  { title: "Premium Hygiene", desc: "State-of-the-art facilities ensuring absolute purity." },
  { title: "Handcrafted Daily", desc: "Made fresh every morning with meticulous care." },
  { title: "Quality Guaranteed", desc: "A promise of luxury and taste in every single bite." },
];

export default function WhyMilkey() {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section 
      className="py-24"
      style={{ background: "var(--color-milkey-milk-white)" }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-milkey-gold-accent)" }}
          >
            Our Promise
          </p>
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-6"
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--color-milkey-text-navy)",
            }}
          >
            Why Choose Milkey?
          </h2>
          <p className="text-lg" style={{ color: "rgba(30,43,74,0.7)" }}>
            We don&apos;t just make sweets; we craft experiences rooted in purity and tradition.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <div 
              key={feature.title}
              className="glow-card p-8 rounded-[2rem] border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 overflow-hidden"
              style={{ background: "var(--color-milkey-light-gray)" }}
              onMouseMove={handleMouseMove}
            >
              {/* Simple Icon Placeholder */}
              <div 
                className="w-12 h-12 rounded-full mb-6 flex items-center justify-center text-white relative z-10"
                style={{ background: "var(--color-milkey-primary-blue)" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              
              <h3 
                className="text-xl font-bold mb-3 relative z-10"
                style={{ color: "var(--color-milkey-text-navy)" }}
              >
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed relative z-10" style={{ color: "rgba(30,43,74,0.6)" }}>
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
