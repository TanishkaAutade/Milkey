"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-white/60"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex min-h-[5.5rem] md:min-h-[6.5rem] items-center justify-between py-2 md:py-3">
          {/* ── Logo ──────────────────────────────────── */}
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="flex items-center group pl-2 md:pl-6"
            aria-label="MILKEY home"
          >
            {/* Real logo — wordmark, prominent header anchor */}
            <div 
              className="relative h-[72px] w-[207px] md:h-[80px] md:w-[230px] transition-all duration-300 ease-out group-hover:scale-[1.04] cursor-pointer"
            >
              <Image
                src="/assets/logo/logo-wordmark.png"
                alt="MILKEY logo"
                fill
                className="object-contain object-left transition-all duration-300 ease-out [filter:drop-shadow(0_0_0px_transparent)] group-hover:[filter:drop-shadow(0_0_8px_rgba(79,125,243,0.55))_drop-shadow(0_0_18px_rgba(79,125,243,0.22))]"
                priority
              />
            </div>
          </Link>

          {/* ── Desktop nav ───────────────────────────── */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map(({ label, href }) => {
              const active =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "relative px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200",
                    active
                      ? "text-[var(--color-milkey-primary-blue)]"
                      : "text-[var(--color-milkey-text-navy)] hover:text-[var(--color-milkey-primary-blue)] hover:bg-[var(--color-milkey-light-gray)]"
                  )}
                >
                  {label}
                  {active && (
                    <span
                      className="absolute bottom-0.5 left-4 right-4 h-0.5 rounded-full"
                      style={{ background: "var(--color-milkey-primary-blue)" }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* ── Desktop CTA ───────────────────────────── */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/products"
              id="header-explore-cta"
              className="px-5 py-2 rounded-full text-sm font-semibold text-white shadow-md transition-all duration-200 hover:shadow-lg hover:brightness-110 active:scale-95"
              style={{ background: "var(--color-milkey-primary-blue)" }}
            >
              Explore Products
            </Link>
          </div>

          {/* ── Mobile hamburger ──────────────────────── */}
          <button
            id="mobile-menu-toggle"
            className="md:hidden p-2 rounded-lg transition-colors duration-150 hover:bg-[var(--color-milkey-light-gray)]"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? (
              <X size={22} style={{ color: "var(--color-milkey-text-navy)" }} />
            ) : (
              <Menu size={22} style={{ color: "var(--color-milkey-text-navy)" }} />
            )}
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ─────────────────────────────── */}
      <div
        id="mobile-nav"
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
        aria-hidden={!menuOpen}
      >
        <nav
          className="border-t border-gray-100 bg-white/95 backdrop-blur-md px-6 py-4 flex flex-col gap-1"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map(({ label, href }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center px-4 py-3 rounded-xl text-sm font-semibold transition-colors duration-150",
                  active
                    ? "bg-[var(--color-milkey-light-gray)] text-[var(--color-milkey-primary-blue)]"
                    : "text-[var(--color-milkey-text-navy)] hover:bg-[var(--color-milkey-light-gray)]"
                )}
              >
                {label}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-gray-100 mt-1">
            <Link
              href="/products"
              className="flex items-center justify-center px-5 py-3 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:brightness-110"
              style={{ background: "var(--color-milkey-primary-blue)" }}
            >
              Explore Products
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
