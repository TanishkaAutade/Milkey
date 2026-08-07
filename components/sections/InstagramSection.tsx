export default function InstagramSection() {
  return (
    <section 
      className="py-24"
      style={{ background: "var(--color-milkey-soft-beige)" }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        <div className="flex flex-col items-center text-center mb-16">
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-milkey-primary-blue)" }}
          >
            Follow Us
          </p>
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-6"
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--color-milkey-text-navy)",
            }}
          >
            @MilkeyIndia
          </h2>
        </div>

        {/* Static Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div 
              key={i}
              className="aspect-square rounded-[2rem] bg-gray-200 border-2 border-dashed border-gray-300 flex items-center justify-center relative overflow-hidden group"
            >
              <span className="text-gray-400">Insta Post {i}</span>
              {/* Overlay placeholder */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 9l-6 6"></path>
                  <path d="M9 9l6 6"></path>
                </svg>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
