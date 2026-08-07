const TIMELINE_STEPS = [
  { title: "Fresh Farm", desc: "Green pastures and healthy cattle" },
  { title: "Milk Collection", desc: "Pure, unadulterated raw milk" },
  { title: "Preparation", desc: "Gentle pasteurization & churning" },
  { title: "Craftsmanship", desc: "Generations-old sweet recipes" },
  { title: "Packaging", desc: "Premium hygiene and sealing" },
  { title: "Your Family", desc: "Delivered fresh to your table" },
];

export default function AboutTimeline() {
  return (
    <section 
      className="py-24"
      style={{ background: "var(--color-milkey-soft-beige)" }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-milkey-primary-blue)" }}
          >
            The Journey
          </p>
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-6"
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--color-milkey-text-navy)",
            }}
          >
            From Our Farm to Your Family
          </h2>
          <p className="text-lg" style={{ color: "rgba(30,43,74,0.7)" }}>
            Every sweet we craft carries the legacy of pure milk and traditional artisanship.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TIMELINE_STEPS.map((step, index) => (
            <div 
              key={step.title}
              className="relative p-8 rounded-3xl transition-transform duration-300 hover:-translate-y-2"
              style={{ background: "var(--color-milkey-milk-white)" }}
            >
              {/* Number Badge */}
              <div 
                className="absolute -top-4 -left-4 w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold text-white shadow-md"
                style={{ background: "var(--color-milkey-gold-accent)" }}
              >
                {index + 1}
              </div>
              
              {/* Icon Placeholder */}
              <div 
                className="w-16 h-16 rounded-2xl mb-6 flex items-center justify-center"
                style={{ background: "var(--color-milkey-light-gray)" }}
              >
                <span className="text-2xl" style={{ color: "var(--color-milkey-primary-blue)" }}>
                  {/* Just a simple SVG placeholder for now */}
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </span>
              </div>
              
              <h3 
                className="text-xl font-bold mb-3"
                style={{ color: "var(--color-milkey-text-navy)" }}
              >
                {step.title}
              </h3>
              <p className="text-sm" style={{ color: "rgba(30,43,74,0.6)" }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
