"use client";

import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-24" style={{ background: "var(--color-milkey-warm-cream)" }}>
      <section className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Form Column */}
          <div>
            <ScrollReveal>
              <p
                className="text-sm font-bold uppercase tracking-[0.2em] mb-4"
                style={{ color: "var(--color-milkey-primary-blue)" }}
              >
                Say Hello
              </p>
              <h1
                className="text-4xl md:text-5xl font-extrabold leading-tight mb-4"
                style={{ fontFamily: "var(--font-heading)", color: "var(--color-milkey-text-navy)" }}
              >
                Let&apos;s Talk Dairy
              </h1>
              <p className="text-base mb-10" style={{ color: "rgba(30,43,74,0.55)" }}>
                Have a question, a catering inquiry, or just want to say hi? We&apos;re happy to hear from you.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              {submitted ? (
                <div
                  className="rounded-[2rem] p-12 text-center border border-gray-100 shadow-sm"
                  style={{ background: "#fff" }}
                >
                  <div className="text-5xl mb-4">🎉</div>
                  <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--color-milkey-text-navy)", fontFamily: "var(--font-heading)" }}>
                    Message Sent!
                  </h2>
                  <p style={{ color: "rgba(30,43,74,0.55)" }}>
                    Milku will make sure it reaches the right hands. We&apos;ll be in touch shortly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-[2rem] p-8 md:p-12 space-y-6 border border-gray-100 shadow-sm"
                  style={{ background: "#fff" }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--color-milkey-text-navy)" }}>
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        className="px-4 py-3 rounded-xl border text-sm outline-none transition-all duration-200 focus:ring-2"
                        style={{
                          borderColor: "var(--color-milkey-soft-beige)",
                          background: "var(--color-milkey-light-gray)",
                          color: "var(--color-milkey-text-navy)",
                        }}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--color-milkey-text-navy)" }}>
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="px-4 py-3 rounded-xl border text-sm outline-none transition-all duration-200 focus:ring-2"
                        style={{
                          borderColor: "var(--color-milkey-soft-beige)",
                          background: "var(--color-milkey-light-gray)",
                          color: "var(--color-milkey-text-navy)",
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--color-milkey-text-navy)" }}>
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="How can we help?"
                      className="px-4 py-3 rounded-xl border text-sm outline-none transition-all duration-200 focus:ring-2"
                      style={{
                        borderColor: "var(--color-milkey-soft-beige)",
                        background: "var(--color-milkey-light-gray)",
                        color: "var(--color-milkey-text-navy)",
                      }}
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--color-milkey-text-navy)" }}>
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell us everything..."
                      className="px-4 py-3 rounded-xl border text-sm outline-none transition-all duration-200 focus:ring-2 resize-none"
                      style={{
                        borderColor: "var(--color-milkey-soft-beige)",
                        background: "var(--color-milkey-light-gray)",
                        color: "var(--color-milkey-text-navy)",
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full text-base font-semibold text-white shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-[1.02] active:scale-95"
                    style={{ background: "var(--color-milkey-primary-blue)" }}
                  >
                    Send Message
                  </button>
                </form>
              )}
            </ScrollReveal>
          </div>

          {/* Milku + Contact Info Column */}
          <ScrollReveal delay={0.15}>
            <div className="flex flex-col items-center gap-8">
              {/* Milku with speech bubble */}
              <div className="relative w-full max-w-xs">
                {/* Speech bubble */}
                <div
                  className="absolute -top-14 left-1/2 -translate-x-1/2 z-10 px-5 py-3 rounded-2xl text-sm font-semibold shadow-md whitespace-nowrap"
                  style={{
                    background: "#fff",
                    color: "var(--color-milkey-text-navy)",
                    border: "1.5px solid var(--color-milkey-soft-beige)",
                  }}
                >
                  We&apos;d love to hear from you! 🌾
                  {/* Bubble tail */}
                  <span
                    className="absolute -bottom-[8px] left-1/2 -translate-x-1/2 w-4 h-4 rotate-45"
                    style={{ background: "#fff", border: "1.5px solid var(--color-milkey-soft-beige)", borderTop: "none", borderLeft: "none" }}
                  />
                </div>
                <div className="relative h-[340px]">
                  <Image
                    src="/assets/milku/milku-wave.png"
                    alt="Milku waving hello"
                    fill
                    className="object-contain drop-shadow-xl"
                    priority
                  />
                </div>
              </div>

              {/* Contact Info Cards */}
              <div className="w-full space-y-4">
                {[
                  { icon: "📍", label: "Visit Us", value: "123 Farm Lane, Dairy District, India" },
                  { icon: "📞", label: "Call Us", value: "+91 98765 43210" },
                  { icon: "📧", label: "Email Us", value: "hello@milkey.in" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 p-5 rounded-2xl border border-gray-100 shadow-sm"
                    style={{ background: "#fff" }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: "var(--color-milkey-light-gray)" }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest mb-0.5" style={{ color: "var(--color-milkey-gold-accent)" }}>
                        {item.label}
                      </p>
                      <p className="text-sm" style={{ color: "var(--color-milkey-text-navy)" }}>
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

        </div>
      </section>
    </div>
  );
}
