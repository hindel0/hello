export default function BrandLogo({ compact = false, light = false, size = 'md', className = '' }) {
  const markSize = size === 'lg' ? 'h-20 w-20' : size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';
  const titleSize = size === 'lg' ? 'text-4xl' : size === 'sm' ? 'text-lg' : 'text-xl';
  const subtitleSize = size === 'lg' ? 'text-sm' : 'text-[10px]';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div className={`${markSize} shrink-0 rounded-2xl bg-[linear-gradient(135deg,#f3df9b,#14532d_46%,#8a6500)] p-[1px] shadow-lg shadow-amber-950/20`}>
        <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[radial-gradient(circle_at_28%_18%,#ffffff3d,transparent_33%),linear-gradient(135deg,#111827,#10231f_55%,#1f1808)]">
          <svg viewBox="0 0 48 48" className="h-[76%] w-[76%]" aria-hidden="true">
            <path d="M24 8c7.2 0 13 5.8 13 13 0 9.4-8.7 16.1-13 19.1C19.7 37.1 11 30.4 11 21c0-7.2 5.8-13 13-13Z" fill="none" stroke="#d7b456" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M24 14v20M14 24h20" stroke="#ffffff" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M31 13c4.8 1.6 7.8 5.8 7.8 11.1 0 3.7-1.8 7.1-4.6 9.4" fill="none" stroke="#d7b456" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
          </svg>
        </div>
      </div>

      {!compact && (
        <div className="leading-none">
          <div className={`${titleSize} font-black tracking-tight ${light ? 'text-white' : 'text-gray-950'}`}>
            <span className="text-[#b88900]">Gold</span><span className={light ? 'text-white' : 'text-gray-950'}>Pharma</span>
          </div>
          <div className={`${subtitleSize} mt-1 font-semibold uppercase tracking-[0.34em] ${light ? 'text-[#d6b24c]' : 'text-gray-400'}`}>
            Sante & Beaute
          </div>
        </div>
      )}
    </div>
  );
}
