import Link from "next/link";

export default function StoreLocator() {
  return (
    <section 
      className="py-24 overflow-hidden"
      style={{ background: "var(--color-milkey-milk-white)" }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Content */}
        <div className="order-2 lg:order-1 flex flex-col items-start">
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-milkey-primary-blue)" }}
          >
            Visit Us
          </p>
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight"
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--color-milkey-text-navy)",
            }}
          >
            Find Your Nearest Milkey Store
          </h2>
          
          <div className="w-full p-8 rounded-[2rem] mb-8" style={{ background: "var(--color-milkey-light-gray)" }}>
            <h3 className="text-xl font-bold mb-4" style={{ color: "var(--color-milkey-text-navy)" }}>
              Pune Flagship Store
            </h3>
            <div className="flex flex-col gap-3 text-sm" style={{ color: "rgba(30,43,74,0.7)" }}>
              <p className="flex items-start gap-2">
                <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                123 Dairy Lane, Pune, Maharashtra 411001
              </p>
              <p className="flex items-start gap-2">
                <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Open Daily: 9:00 AM - 10:00 PM
              </p>
              <p className="flex items-start gap-2">
                <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                +91 99999 99999
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Link
              href="#"
              className="px-8 py-4 rounded-full text-base font-semibold text-white shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-105 active:scale-95"
              style={{ background: "var(--color-milkey-primary-blue)" }}
            >
              Get Directions
            </Link>
          </div>
        </div>

        {/* Static Map Placeholder */}
        <div className="order-1 lg:order-2 w-full h-[400px] lg:h-[600px] rounded-[3rem] overflow-hidden border-4 border-white shadow-lg bg-gray-200 relative">
          <div className="absolute inset-0 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center m-4 rounded-[2.5rem]">
            <span className="text-4xl mb-4">📍</span>
            <h3 className="text-xl font-bold mb-2 text-gray-500">Map Integration</h3>
            <p className="text-sm text-gray-400">Phase 6 Placeholder</p>
          </div>
        </div>

      </div>
    </section>
  );
}
