"use client";

import { motion, useReducedMotion } from "framer-motion";

const REVIEWS = [
  { name: "Ananya S.", text: "The Rasmalai is out of this world! It literally melts in your mouth. Best I've ever had." },
  { name: "Vikram R.", text: "You can taste the purity in their Ghee. It reminds me of what my grandmother used to make." },
  { name: "Priya M.", text: "Milkey's Kalakand has become a staple at all our family gatherings. Absolutely luxurious." },
];

export default function Reviews() {
  const shouldReduceMotion = useReducedMotion();
  
  // Create an array with duplicate items for seamless scrolling
  const scrollItems = [...REVIEWS, ...REVIEWS, ...REVIEWS];

  return (
    <section 
      className="py-24 overflow-hidden"
      style={{ background: "var(--color-milkey-milk-white)" }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-16">
        
        <div className="text-center max-w-2xl mx-auto">
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-milkey-gold-accent)" }}
          >
            Family Stories
          </p>
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-6"
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--color-milkey-text-navy)",
            }}
          >
            Loved by Families
          </h2>
        </div>
      </div>

      {/* Auto-scroll Marquee */}
      <div className="relative w-full overflow-hidden flex items-center">
        {/* Fading Edges */}
        <div className="absolute inset-y-0 left-0 w-12 md:w-32 bg-gradient-to-r from-[var(--color-milkey-milk-white)] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-12 md:w-32 bg-gradient-to-l from-[var(--color-milkey-milk-white)] to-transparent z-10 pointer-events-none" />

        <motion.div 
          className="flex gap-6 px-6 cursor-grab active:cursor-grabbing w-max hover:[animation-play-state:paused]"
          animate={shouldReduceMotion ? {} : { x: ["0%", "-33.333333%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
          style={shouldReduceMotion ? { flexWrap: "wrap", justifyContent: "center", width: "100%" } : {}}
        >
          {scrollItems.map((review, i) => (
            <div 
              key={i}
              className={`p-8 rounded-[2rem] border border-gray-100 flex flex-col justify-between shrink-0 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${shouldReduceMotion ? 'w-full md:w-[350px]' : 'w-[350px]'}`}
              style={{ background: "var(--color-milkey-light-gray)" }}
            >
              <div className="mb-6">
                <span className="text-4xl text-gray-300 font-serif leading-none">"</span>
                <p className="text-lg italic" style={{ color: "rgba(30,43,74,0.8)" }}>
                  {review.text}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ background: "var(--color-milkey-primary-blue)" }}
                >
                  {review.name.charAt(0)}
                </div>
                <p className="font-bold" style={{ color: "var(--color-milkey-text-navy)" }}>
                  {review.name}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
