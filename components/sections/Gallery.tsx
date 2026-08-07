import Image from "next/image";

function GalleryItem({ className, src, alt }: { className: string; src: string; alt: string }) {
  return (
    <div className={`${className} rounded-[2rem] bg-gray-200 relative group overflow-hidden cursor-pointer shadow-sm transition-shadow hover:shadow-xl`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 50vw, 25vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-white/20 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
        <span className="text-white font-bold tracking-widest uppercase drop-shadow-lg">View</span>
      </div>
    </div>
  );
}

export default function Gallery() {
  return (
    <section 
      className="py-24"
      style={{ background: "var(--color-milkey-warm-cream)" }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-milkey-primary-blue)" }}
          >
            Aesthetic Purity
          </p>
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-6"
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--color-milkey-text-navy)",
            }}
          >
            Gallery
          </h2>
        </div>

        {/* Masonry Grid with real images and hover zoom */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="grid gap-4 h-fit">
            <GalleryItem className="h-64" src="/assets/gallery/farm.png" alt="Lush green dairy farm at sunrise" />
            <GalleryItem className="h-80" src="/assets/gallery/milk-pour.png" alt="Fresh milk being poured into a traditional brass vessel" />
          </div>
          <div className="grid gap-4 h-fit">
            <GalleryItem className="h-72" src="/assets/gallery/handcraft.png" alt="Artisan handcrafting traditional sweets" />
            <GalleryItem className="h-56" src="/assets/gallery/sweets-plated.png" alt="Beautifully plated assortment of premium sweets" />
            <GalleryItem className="h-64" src="/assets/gallery/packaging.png" alt="Elegant luxury packaging of Milkey sweets" />
          </div>
          <div className="grid gap-4 h-fit">
            <GalleryItem className="h-64" src="/assets/gallery/happy-family.png" alt="Family enjoying Milkey products together" />
            <GalleryItem className="h-80" src="/assets/gallery/milku-candid.png" alt="Milku mascot interacting with a child" />
            <GalleryItem className="h-48" src="/assets/gallery/store-interior.png" alt="Modern interior of a Milkey retail store" />
          </div>
          <div className="grid gap-4 h-fit">
            <GalleryItem className="h-80" src="/assets/gallery/ingredients.png" alt="Raw premium ingredients like saffron and cardamom" />
            <GalleryItem className="h-64" src="/assets/gallery/celebration.png" alt="Festive celebration featuring Milkey desserts" />
          </div>
        </div>

      </div>
    </section>
  );
}
