import { Link } from 'react-router-dom';

export default function PromoHeader() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 pb-2 text-center animate-fade-in">
      <div className="flex flex-col items-center justify-center gap-4">
        {/* Main Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-wide text-[#0f6b55] lowercase font-sans">
          la parapharmacie en ligne au maroc
        </h1>

        {/* Subtitle Badge - Full-width Banner Layout */}
        <Link 
          to="/products?promo=true" 
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ff6f61] py-3 px-4 text-sm sm:text-base font-black uppercase text-white shadow-sm hover:bg-[#ff5b4c] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 group cursor-pointer"
        >
          {/* Gift Icon (Lucide-style SVG) */}
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:scale-110"
            aria-hidden="true"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M12 2v20" />
            <path d="M3 11h18" />
            <path d="M7 7a3 3 0 0 1 6 0C13 5 17 5 17 7a3 3 0 0 1-6 0c0-2-4-2-4 0Z" />
          </svg>
          <span className="tracking-wider">OFFRES & PROMOS</span>
        </Link>
      </div>
    </div>
  );
}
