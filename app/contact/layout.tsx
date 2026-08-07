import type { Metadata } from "next";
import type { ReactNode } from "react";

/**
 * Contact route layout — provides SEO metadata for /contact.
 * Required because app/contact/page.tsx is a client component ("use client")
 * and cannot export metadata directly per Next.js App Router rules.
 */
export const metadata: Metadata = {
  title: "Contact Us | MILKEY",
  description:
    "Get in touch with MILKEY. Have a question, a catering inquiry, or just want to say hi? We love hearing from our family.",
  openGraph: {
    title: "Contact Us | MILKEY",
    description: "Get in touch with MILKEY — questions, catering inquiries, or just a hello. We love hearing from our family.",
    url: "https://milkey.in/contact",
    siteName: "MILKEY",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | MILKEY",
    description: "Get in touch with MILKEY. We love hearing from our family.",
  },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
