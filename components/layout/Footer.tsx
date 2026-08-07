"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const PRODUCT_LINKS = [
  { label: "Rasmalai", href: "/products/rasmalai" },
  { label: "Kalakand", href: "/products/kalakand" },
  { label: "Milk Cake", href: "/products/milk-cake" },
  { label: "Malai Peda", href: "/products/malai-peda" },
  { label: "Gulab Jamun", href: "/products/gulab-jamun" },
  { label: "Paneer & Ghee", href: "/products/paneer-ghee" },
];

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "#",
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    href: "#",
    icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer
      className="relative border-t"
      style={{
        background: "var(--color-milkey-text-navy)",
        borderColor: "rgba(255,255,255,0.08)",
      }}
    >
      {/* ── Main footer grid ─────────────────────────── */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Col 1 — Brand */}
          <div className="lg:col-span-1 flex flex-col gap-5">
            {/* Real logo — full version for footer brand column */}
            <Link href="/" className="group" aria-label="MILKEY home">
              <div className="relative h-14 w-[160px] transition-opacity duration-200 group-hover:opacity-75">
                <Image
                  src="/assets/logo/logo-full.png"
                  alt="MILKEY — Farm To Family"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              Farm To Family. Crafted with love, delivered with care — premium dairy and traditional sweets straight from the source.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3" aria-label="Social media links">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="h-9 w-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.6)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "var(--color-milkey-primary-blue)";
                    (e.currentTarget as HTMLElement).style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "rgba(255,255,255,0.08)";
                    (e.currentTarget as HTMLElement).style.color =
                      "rgba(255,255,255,0.6)";
                  }}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h3
              className="text-xs font-semibold uppercase tracking-widest mb-5"
              style={{ color: "var(--color-milkey-gold-accent)" }}
            >
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm transition-colors duration-150"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = "#fff")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.color =
                        "rgba(255,255,255,0.55)")
                    }
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Products */}
          <div>
            <h3
              className="text-xs font-semibold uppercase tracking-widest mb-5"
              style={{ color: "var(--color-milkey-gold-accent)" }}
            >
              Our Products
            </h3>
            <ul className="flex flex-col gap-3">
              {PRODUCT_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm transition-colors duration-150"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = "#fff")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.color =
                        "rgba(255,255,255,0.55)")
                    }
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact + Newsletter */}
          <div className="flex flex-col gap-6">
            <div>
              <h3
                className="text-xs font-semibold uppercase tracking-widest mb-5"
                style={{ color: "var(--color-milkey-gold-accent)" }}
              >
                Contact
              </h3>
              <ul className="flex flex-col gap-3">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    size={15}
                    className="mt-0.5 shrink-0"
                    style={{ color: "var(--color-milkey-primary-blue)" }}
                  />
                  <span className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
                    123 Dairy Lane, Pune, Maharashtra 411001
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone
                    size={15}
                    className="shrink-0"
                    style={{ color: "var(--color-milkey-primary-blue)" }}
                  />
                  <a
                    href="tel:+919999999999"
                    className="text-sm transition-colors duration-150"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = "#fff")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.color =
                        "rgba(255,255,255,0.55)")
                    }
                  >
                    +91 99999 99999
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail
                    size={15}
                    className="shrink-0"
                    style={{ color: "var(--color-milkey-primary-blue)" }}
                  />
                  <a
                    href="mailto:hello@milkey.in"
                    className="text-sm transition-colors duration-150"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = "#fff")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.color =
                        "rgba(255,255,255,0.55)")
                    }
                  >
                    hello@milkey.in
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3
                className="text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ color: "var(--color-milkey-gold-accent)" }}
              >
                Stay Fresh
              </h3>
              <p className="text-xs mb-3" style={{ color: "rgba(255,255,255,0.45)" }}>
                Get the freshest updates delivered to your inbox.
              </p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex gap-2"
                aria-label="Newsletter signup"
              >
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="you@example.com"
                  aria-label="Email address for newsletter"
                  className="flex-1 min-w-0 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    color: "#fff",
                    border: "1px solid rgba(255,255,255,0.12)",
                  }}
                />
                <button
                  type="submit"
                  id="newsletter-submit"
                  className="shrink-0 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 active:scale-95"
                  style={{ background: "var(--color-milkey-primary-blue)" }}
                >
                  Join
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ───────────────────────────────── */}
      <div
        className="border-t px-6 lg:px-8 py-5"
        style={{ borderColor: "rgba(255,255,255,0.08)" }}
      >
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
            © {new Date().getFullYear()} MILKEY. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
            Farm To Family — crafted with love.
          </p>
        </div>
      </div>
    </footer>
  );
}
