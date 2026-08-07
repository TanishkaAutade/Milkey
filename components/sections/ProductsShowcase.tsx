"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { PRODUCTS } from "@/lib/constants";

export default function ProductsShowcase() {
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section 
      className="py-24"
      style={{ background: "var(--color-milkey-warm-cream)" }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: "var(--color-milkey-primary-blue)" }}
            >
              Our Creations
            </p>
            <h2
              className="text-4xl md:text-5xl font-extrabold"
              style={{
                fontFamily: "var(--font-heading)",
                color: "var(--color-milkey-text-navy)",
              }}
            >
              Taste the Tradition
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200"
            style={{ 
              background: "var(--color-milkey-text-navy)",
              color: "var(--color-milkey-milk-white)" 
            }}
          >
            View All Products
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => (
            <Link 
              href={`/products/${product.slug}`}
              key={product.name}
              className="glow-card group flex flex-col rounded-[2rem] overflow-hidden bg-white shadow-sm transition-all duration-300 border border-gray-100 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
              onMouseMove={handleMouseMove}
            >
              {/* Product Image Area */}
              <div 
                className="aspect-square relative flex items-center justify-center p-6"
                style={{ background: "var(--color-milkey-light-gray)", perspective: "1000px" }}
              >
                {product.image ? (
                  <>
                    <div 
                      className="relative z-10 w-full h-full transition-transform duration-500 ease-out group-hover:[transform:translateY(-12px)_rotateX(15deg)_rotateY(-15deg)]"
                    >
                      <Image 
                        src={product.image} 
                        alt={product.name} 
                        fill 
                        className="object-contain" 
                      />
                    </div>
                    {/* Shared product shadow */}
                    <div 
                      className="absolute bottom-4 left-1/2 -translate-x-1/2 z-0 w-[85%] h-[40px] transition-all duration-500 ease-out group-hover:scale-75 group-hover:opacity-40 group-hover:blur-md"
                    >
                      <Image 
                        src="/assets/products/shadow.png" 
                        alt="" 
                        fill 
                        className="object-contain" 
                      />
                    </div>
                  </>
                ) : (
                  <div 
                    className="w-full h-full rounded-2xl border-2 border-dashed flex flex-col items-center justify-center text-center relative z-10 transition-transform duration-500 ease-out group-hover:[transform:translateY(-8px)]"
                    style={{ borderColor: "var(--color-milkey-soft-beige)" }}
                  >
                    <span className="text-3xl mb-2">🥛</span>
                    <span className="text-xs text-gray-400 font-medium">Coming Soon</span>
                  </div>
                )}
              </div>
              
              {/* Product Info */}
              <div className="p-6 flex flex-col flex-1 relative z-10">
                <p 
                  className="text-xs font-bold uppercase tracking-wider mb-2 transition-colors group-hover:text-amber-500"
                  style={{ color: "var(--color-milkey-gold-accent)" }}
                >
                  {product.type}
                </p>
                <h3 
                  className="text-xl font-bold mb-2 transition-colors group-hover:text-blue-600"
                  style={{ color: "var(--color-milkey-text-navy)" }}
                >
                  {product.name}
                </h3>
                <p 
                  className="text-sm line-clamp-2 mb-4"
                  style={{ color: "rgba(30,43,74,0.6)" }}
                >
                  {product.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
