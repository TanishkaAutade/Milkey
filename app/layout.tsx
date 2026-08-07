import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";

// Poppins — headings (ExtraBold 800)
const poppins = localFont({
  src: [
    {
      path: "./fonts/Poppins-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Poppins-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/Poppins-700.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/Poppins-800.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-heading",
  display: "swap",
});

// Inter — body
const inter = localFont({
  src: [
    {
      path: "./fonts/Inter-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Inter-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/Inter-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/Inter-700.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/Inter-800.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://milkey.in"),
  title: "MILKEY — Farm To Family",
  description:
    "MILKEY is a luxury international dairy brand delivering premium sweets and dairy products made with traditional craftsmanship. Farm To Family.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn("font-sans antialiased", poppins.variable, inter.variable)}
    >
      <body className="flex min-h-screen flex-col" style={{ color: "var(--color-milkey-text-navy)" }}>
        <SmoothScroll>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
