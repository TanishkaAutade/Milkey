import Link from "next/link";

export default function MilkuRecommends() {
  return (
    <section 
      className="py-24"
      style={{ background: "var(--color-milkey-soft-beige)" }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div 
          className="rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12"
          style={{ background: "var(--color-milkey-primary-blue)" }}
        >
          {/* Milku Illustration / 3D Placeholder */}
          <div className="w-full md:w-1/2 flex justify-center order-2 md:order-1">
            <div className="relative w-full max-w-sm aspect-square bg-white/10 rounded-[2rem] border border-white/20 flex flex-col items-center justify-center text-center p-8 backdrop-blur-sm">
              <span className="text-6xl mb-4">🐮</span>
              <p className="text-white/80 text-sm font-semibold uppercase tracking-wider">
                Milku 3D Placeholder
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="w-full md:w-1/2 order-1 md:order-2 text-white">
            <div 
              className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6"
              style={{ 
                background: "var(--color-milkey-gold-accent)",
                color: "var(--color-milkey-text-navy)"
              }}
            >
              Today&apos;s Pick
            </div>
            
            <h2
              className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Milku Recommends:<br/>Classic Rasmalai
            </h2>
            
            <p className="text-lg text-white/90 mb-8 leading-relaxed max-w-md">
              Soft, spongy cottage cheese dumplings soaked in rich, saffron-infused milk. A timeless classic that Milku insists you try today.
            </p>
            
            <Link
              href="/products/rasmalai"
              className="inline-flex px-8 py-4 rounded-full text-base font-semibold bg-white transition-all duration-200 hover:scale-105 active:scale-95"
              style={{ color: "var(--color-milkey-primary-blue)" }}
            >
              Discover Rasmalai
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
