const getBrandName = (product = {}) => (
  typeof product.brand === 'object' ? product.brand?.name : product.brand
);

const productTheme = (product = {}) => {
  const text = `${product.name || ''} ${product.category || ''}`.toLowerCase();

  if (text.includes('bebe') || text.includes('baby') || text.includes('maman') || text.includes('mustela')) {
    return { accent: '#d6a24a', soft: '#fff1d6', type: 'tube', label: 'BABY' };
  }
  if (text.includes('vitamine') || text.includes('omega') || text.includes('supplement')) {
    return { accent: '#b88900', soft: '#fff7d6', type: 'bottle', label: 'VITA' };
  }
  if (text.includes('soin') || text.includes('beaute') || text.includes('nuxe') || text.includes('roche') || text.includes('avene')) {
    return { accent: '#a17f31', soft: '#f8edd2', type: 'serum', label: 'CARE' };
  }
  if (text.includes('medicament') || text.includes('doliprane')) {
    return { accent: '#14532d', soft: '#e9f3ed', type: 'box', label: 'RX' };
  }

  return { accent: '#0f5132', soft: '#edf6ef', type: 'bottle', label: 'GP' };
};

function FallbackProductVisual({ product, compact = false }) {
  const theme = productTheme(product);
  const brand = getBrandName(product);
  const label = theme.label;

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_15%,#ffffff,transparent_26%),linear-gradient(135deg,#fffdfa,#efe4ca)]">
      <div className="absolute inset-x-8 bottom-[14%] h-5 rounded-full bg-black/10 blur-md" />
      <div className="absolute left-4 top-4 h-16 w-16 rounded-full border border-[#d6b24c]/25" />
      <div className="absolute bottom-5 right-5 h-20 w-20 rounded-full bg-[#d6b24c]/10 blur-2xl" />

      {theme.type === 'box' && (
        <div className={`${compact ? 'h-16 w-12' : 'h-36 w-28'} relative rounded-lg border border-gray-200 bg-white shadow-xl shadow-gray-950/10`}>
          <div className="absolute inset-x-0 top-0 h-5 rounded-t-lg" style={{ backgroundColor: theme.accent }} />
          <div className="absolute left-3 right-3 top-9 h-px bg-[#d6b24c]/50" />
          <div className="absolute left-3 top-12 text-[10px] font-black tracking-[0.25em]" style={{ color: theme.accent }}>{label}</div>
          <div className="absolute bottom-4 left-3 right-3 h-8 rounded-md" style={{ backgroundColor: theme.soft }} />
        </div>
      )}

      {theme.type === 'tube' && (
        <div className={`${compact ? 'h-16 w-8' : 'h-36 w-16'} relative rounded-b-2xl rounded-t-lg border border-gray-200 bg-white shadow-xl shadow-gray-950/10`}>
          <div className="absolute inset-x-3 top-3 h-10 rounded-full" style={{ backgroundColor: theme.soft }} />
          <div className="absolute bottom-0 left-1/2 h-5 w-10 -translate-x-1/2 rounded-t-lg" style={{ backgroundColor: theme.accent }} />
          <div className="absolute left-1/2 top-16 -translate-x-1/2 text-[10px] font-black tracking-[0.18em]" style={{ color: theme.accent }}>{label}</div>
        </div>
      )}

      {theme.type === 'serum' && (
        <div className={`${compact ? 'h-16 w-8' : 'h-36 w-14'} relative rounded-xl border border-gray-200 bg-white/95 shadow-xl shadow-gray-950/10`}>
          <div className="absolute left-1/2 top-[-14px] h-5 w-7 -translate-x-1/2 rounded-t-md bg-gray-950" />
          <div className="absolute left-1/2 top-[-23px] h-4 w-3 -translate-x-1/2 rounded-t-full" style={{ backgroundColor: theme.accent }} />
          <div className="absolute inset-x-2 top-12 h-10 rounded-lg" style={{ backgroundColor: theme.soft }} />
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-black tracking-[0.2em]" style={{ color: theme.accent }}>{label}</div>
        </div>
      )}

      {theme.type === 'bottle' && (
        <div className={`${compact ? 'h-16 w-9' : 'h-36 w-16'} relative rounded-2xl border border-gray-200 bg-white shadow-xl shadow-gray-950/10`}>
          <div className="absolute left-1/2 top-[-16px] h-5 w-8 -translate-x-1/2 rounded-t-md bg-gray-950" />
          <div className="absolute inset-x-2 top-8 h-12 rounded-xl" style={{ backgroundColor: theme.soft }} />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-black tracking-[0.2em]" style={{ color: theme.accent }}>{label}</div>
        </div>
      )}

      {!compact && (
        <div className="absolute bottom-4 left-4 right-4 text-center">
          <p className="truncate text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">{brand || 'GoldPara'}</p>
        </div>
      )}
    </div>
  );
}

export default function ProductImage({ product, className = '', imgClassName = '', compact = false }) {
  const src = product?.image || product?.images?.[0];

  return (
    <div className={`overflow-hidden bg-[#fffdfa] ${className}`}>
      {src ? (
        <img src={src} alt={product?.name || 'Produit'} className={`h-full w-full object-contain p-4 ${imgClassName}`} />
      ) : (
        <FallbackProductVisual product={product} compact={compact} />
      )}
    </div>
  );
}
