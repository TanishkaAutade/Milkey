import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PRODUCTS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Our Products | MILKEY",
  description:
    "Explore MILKEY's range of premium dairy products and traditional Indian sweets — Rasmalai, Kalakand, Milk Cake, Malai Peda, Gulab Jamun, and more.",
  openGraph: {
    title: "Our Products | MILKEY",
    description: "Explore MILKEY's full range — Rasmalai, Kalakand, Milk Cake, Malai Peda, Gulab Jamun, and more premium dairy sweets.",
    url: "https://milkey.in/products",
    siteName: "MILKEY",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Products | MILKEY",
    description: "Explore MILKEY's full range of premium dairy sweets and dairy products.",
  },
};

/**
 * Products listing page — /products
 * Full product grid — all 12 products from PRODUCTS constant, each linked to detail page.
 */
export default function ProductsPage() {
  return (
    <div className="pt-18">
      <section
        className="mx-auto max-w-7xl px-6 lg:px-8 py-20"
        style={{ minHeight: "70vh" }}
      >
        <header className="mb-12">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-3"
            style={{ color: "var(--color-milkey-primary-blue)" }}
          >
            Our Collection
          </p>
          <h1
            className="text-4xl md:text-5xl font-extrabold leading-tight"
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--color-milkey-text-navy)",
            }}
          >
            Every Bite, a Memory
          </h1>
          <p
            className="mt-4 text-base max-w-xl"
            style={{ color: "rgba(30,43,74,0.55)" }}
          >
            From silky Rasmalai to hand-crafted Kalakand — explore our full range of premium dairy sweets.
          </p>
        </header>

        {/* Full Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => (
            <Link
              href={`/products/${product.slug}`}
              key={product.slug}
              className="group flex flex-col rounded-[2rem] overflow-hidden bg-white shadow-sm transition-all duration-300 border border-gray-100 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
            >
              {/* Product Image Area */}
              <div
                className="aspect-square relative flex items-center justify-center p-6"
                style={{ background: "var(--color-milkey-light-gray)", perspective: "1000px" }}
              >
                {product.image ? (
                  <>
                    <div className="relative z-10 w-full h-full transition-transform duration-500 ease-out group-hover:[transform:translateY(-12px)_rotateX(15deg)_rotateY(-15deg)]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                    {/* Product shadow */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-0 w-[85%] h-[40px] transition-all duration-500 ease-out group-hover:scale-75 group-hover:opacity-40 group-hover:blur-md">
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
                <h2
                  className="text-xl font-bold mb-2 transition-colors group-hover:text-blue-600"
                  style={{ color: "var(--color-milkey-text-navy)" }}
                >
                  {product.name}
                </h2>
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
      </section>
    </div>
  );
}
