import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { PRODUCTS } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import RippleButton from "@/components/ui/RippleButton";

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found | MILKEY" };

  return {
    title: `${product.name} | MILKEY`,
    description: product.desc,
    openGraph: {
      title: `${product.name} | MILKEY`,
      description: product.desc,
      url: `https://milkey.in/products/${product.slug}`,
      siteName: "MILKEY",
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | MILKEY`,
      description: product.desc,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="pt-24 min-h-screen" style={{ background: "var(--color-milkey-warm-cream)" }}>
      <section className="mx-auto max-w-7xl px-6 lg:px-8 py-12 lg:py-20">
        <ScrollReveal>
          <nav
            className="text-xs font-semibold mb-8 flex items-center gap-2 uppercase tracking-wider"
            aria-label="Breadcrumb"
            style={{ color: "rgba(30,43,74,0.45)" }}
          >
            <a href="/" className="hover:text-blue-500 transition-colors" style={{ color: "var(--color-milkey-primary-blue)" }}>Home</a>
            <span>/</span>
            <a href="/products" className="hover:text-blue-500 transition-colors" style={{ color: "var(--color-milkey-primary-blue)" }}>Products</a>
            <span>/</span>
            <span>{product.name}</span>
          </nav>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
          {/* Product Image */}
          <ScrollReveal>
            <div 
              className="aspect-square relative rounded-[3rem] p-12 flex items-center justify-center shadow-sm border border-gray-100 group"
              style={{ background: "var(--color-milkey-light-gray)", perspective: "1000px" }}
            >
              {product.image ? (
                <>
                  <div className="relative z-10 w-full h-full transition-transform duration-500 ease-out group-hover:[transform:translateY(-16px)_rotateX(10deg)_rotateY(-10deg)]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain drop-shadow-xl"
                      priority
                    />
                  </div>
                  <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-0 w-[70%] h-[40px] transition-all duration-500 ease-out group-hover:scale-75 group-hover:opacity-40 group-hover:blur-md">
                    <Image
                      src="/assets/products/shadow.png"
                      alt="Product Shadow"
                      fill
                      className="object-contain opacity-70"
                    />
                  </div>
                </>
              ) : (
                <div 
                  className="w-full h-full rounded-3xl border-2 border-dashed flex flex-col items-center justify-center text-center relative z-10"
                  style={{ borderColor: "var(--color-milkey-soft-beige)" }}
                >
                  <span className="text-4xl mb-4">🥛</span>
                  <span className="text-sm text-gray-400 font-medium uppercase tracking-widest">Image Coming Soon</span>
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Product Details */}
          <ScrollReveal delay={0.2}>
            <div className="flex flex-col items-start">
              <p
                className="text-sm font-bold uppercase tracking-[0.2em] mb-4"
                style={{ color: "var(--color-milkey-gold-accent)" }}
              >
                {product.type}
              </p>
              <h1
                className="text-4xl md:text-6xl font-extrabold mb-6"
                style={{
                  fontFamily: "var(--font-heading)",
                  color: "var(--color-milkey-text-navy)",
                }}
              >
                {product.name}
              </h1>
              <p 
                className="text-lg md:text-xl mb-10 leading-relaxed"
                style={{ color: "rgba(30,43,74,0.7)" }}
              >
                {product.desc}
              </p>

              <div className="w-full space-y-8 mb-12">
                <div>
                  <h3 className="text-lg font-bold mb-2 uppercase tracking-wider text-sm" style={{ color: "var(--color-milkey-text-navy)" }}>Ingredients</h3>
                  <p className="text-base leading-relaxed" style={{ color: "rgba(30,43,74,0.7)" }}>{product.ingredients}</p>
                </div>
                <div className="h-[1px] w-full bg-gray-200"></div>
                <div>
                  <h3 className="text-lg font-bold mb-2 uppercase tracking-wider text-sm" style={{ color: "var(--color-milkey-text-navy)" }}>Nutrition Information</h3>
                  <p className="text-base leading-relaxed" style={{ color: "rgba(30,43,74,0.7)" }}>{product.nutrition}</p>
                </div>
              </div>

              <RippleButton
                href="/store-locator"
                className="px-10 py-4 rounded-full text-base font-semibold text-white shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-105 active:scale-95 text-center"
                style={{ background: "var(--color-milkey-primary-blue)" }}
              >
                Find in Store
              </RippleButton>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mini Gallery Strip (Reusing Gallery styling approach) */}
      <section className="bg-white py-24 rounded-t-[3rem] shadow-[0_-10px_40px_rgba(0,0,0,0.03)] border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal>
            <h2 
              className="text-3xl font-extrabold mb-12 text-center"
              style={{ fontFamily: "var(--font-heading)", color: "var(--color-milkey-text-navy)" }}
            >
              The Craftsmanship
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[1, 2, 3].map((item, i) => (
              <ScrollReveal key={item} delay={i * 0.1}>
                <div 
                  className="aspect-[4/3] rounded-[2rem] relative overflow-hidden group cursor-pointer"
                  style={{ background: "var(--color-milkey-soft-beige)" }}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 text-gray-400">
                    <span className="text-2xl mb-2">📸</span>
                    <span className="text-xs uppercase font-semibold tracking-wider">Process Image {item}</span>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-medium text-sm backdrop-blur-md bg-white/20 px-6 py-2 rounded-full border border-white/30 transition-transform duration-300 scale-90 group-hover:scale-100">
                      View Detail
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
