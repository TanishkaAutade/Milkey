"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";

const PROCESS_STEPS = [
  { step: "01", title: "Fresh Farm", desc: "Sourcing milk from our own healthy cattle." },
  { step: "02", title: "Milk Collection", desc: "Hygienic collection preserving natural nutrients." },
  { step: "03", title: "Quality Check", desc: "Rigorous testing for purity and freshness." },
  { step: "04", title: "Sweet Making", desc: "Crafting sweets with traditional recipes." },
  { step: "05", title: "Packaging", desc: "Secure, elegant packaging to lock in freshness." },
  { step: "06", title: "Delivered Fresh", desc: "Straight to your family's table." },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    
    gsap.registerPlugin(ScrollTrigger);
    
    const pinWrap = containerRef.current;
    if (!pinWrap) return;
    
    const pinWrapWidth = pinWrap.offsetWidth;
    // Add extra padding so the last item scrolls fully into view and has some trailing space
    const horizontalScrollLength = pinWrapWidth - window.innerWidth + 100;

    if (horizontalScrollLength > 0) {
      const ctx = gsap.context(() => {
        gsap.to(pinWrap, {
          scrollTrigger: {
            trigger: sectionRef.current,
            pin: true,
            scrub: 1,
            start: "top top",
            end: `+=${pinWrapWidth}`,
          },
          x: -horizontalScrollLength,
          ease: "none"
        });
      });
      return () => ctx.revert();
    }
  }, [shouldReduceMotion]);

  return (
    <section 
      ref={sectionRef}
      className={`py-24 overflow-hidden ${shouldReduceMotion ? "" : "h-screen flex flex-col justify-center"}`}
      style={{ background: "var(--color-milkey-milk-white)" }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-16 shrink-0 w-full">
        
        <div className="text-center max-w-2xl mx-auto">
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-milkey-primary-blue)" }}
          >
            How We Work
          </p>
          <h2
            className="text-4xl md:text-5xl font-extrabold"
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--color-milkey-text-navy)",
            }}
          >
            The Process of Purity
          </h2>
        </div>
      </div>

      <div className="relative w-full flex items-center">
        <div 
          ref={containerRef}
          className={`flex gap-6 px-6 lg:px-8 ${shouldReduceMotion ? "flex-wrap justify-center" : "w-max flex-nowrap"}`}
        >
          {PROCESS_STEPS.map((item) => (
            <div 
              key={item.step}
              className={`p-8 rounded-[2rem] border border-gray-100 flex flex-col ${shouldReduceMotion ? "w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]" : "shrink-0 w-[300px] md:w-[400px]"}`}
              style={{ background: "var(--color-milkey-light-gray)" }}
            >
              <span 
                className="text-5xl font-extrabold opacity-20 mb-6"
                style={{ color: "var(--color-milkey-primary-blue)" }}
              >
                {item.step}
              </span>
              <h3 
                className="text-xl font-bold mb-3"
                style={{ color: "var(--color-milkey-text-navy)" }}
              >
                {item.title}
              </h3>
              <p className="text-sm" style={{ color: "rgba(30,43,74,0.6)" }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
