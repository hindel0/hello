import { Link, useNavigate } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteIcon from '@mui/icons-material/Favorite';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { getDisplayPricing } from '../lib/pricing';
import ProductImage from './ProductImage';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { user } = useAuth();
  const navigate = useNavigate();
  const wishlisted = isWishlisted(product._id);
  const displayPricing = getDisplayPricing(product, user);
  const outOfStock = Number(product.stock) <= 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (outOfStock) return;
    addToCart({ ...product, price: displayPricing.price, regularPrice: product.price });
  };
  const handleWishlist = (e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product); };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100) : null;
  const brandName = typeof product.brand === 'object' ? product.brand?.name : product.brand;

  return (
    <Link to={`/products/${product._id}`} className="group block">
      <div className="premium-panel h-full overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#ef7fa6]/70 hover:shadow-card-hover">
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-white via-[#fff7fb] to-[#effaf4]">
          <ProductImage product={product} className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && <span className="rounded-full bg-[#0f6b55] px-2.5 py-1 text-[10px] font-bold text-white ring-1 ring-white/60">NOUVEAU</span>}
            {discount && <span className="rounded-full bg-[#ff6f61] px-2.5 py-1 text-[10px] font-bold text-white shadow-lg shadow-[#ff6f61]/25">-{discount}%</span>}
            {outOfStock && <span className="bg-gray-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Rupture de stock</span>}
          </div>
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <button onClick={handleWishlist}
              className={`flex h-8 w-8 items-center justify-center rounded-2xl shadow-md transition-all duration-200 ${wishlisted ? 'bg-[#ff6f61] text-white' : 'bg-white/95 text-gray-500 hover:bg-pink-50 hover:text-[#c44473]'}`}>
              <FavoriteIcon sx={{ fontSize: 16 }} />
            </button>
            <button type="button" onClick={e => { e.preventDefault(); e.stopPropagation(); navigate(`/products/${product._id}`); }}
              className="flex h-8 w-8 items-center justify-center rounded-2xl bg-white/95 text-gray-500 shadow-md transition-all duration-200 hover:bg-green-50 hover:text-green-700">
              <VisibilityIcon sx={{ fontSize: 16 }} />
            </button>
          </div>
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button onClick={handleAddToCart} disabled={outOfStock}
              className="luxury-button flex w-full items-center justify-center gap-2 py-3 text-sm font-semibold text-white transition-colors disabled:bg-gray-400">
              <ShoppingCartIcon sx={{ fontSize: 16 }} />
              {outOfStock ? 'Rupture de stock' : 'Ajouter au panier'}
            </button>
          </div>
        </div>

        <div className="p-3 sm:p-4">
          {product.category && <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-[#0f8a6a]">{product.category}</p>}
          <h3 className="mb-1 line-clamp-2 min-h-10 text-sm font-semibold leading-tight text-gray-950 transition-colors group-hover:text-[#c44473]">{product.name}</h3>
          {brandName && <p className="text-xs text-gray-400 mb-2">{brandName}</p>}
          {product.rating > 0 && (
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                i < Math.round(product.rating)
                  ? <StarIcon key={i} sx={{ fontSize: 12 }} className="text-yellow-400" />
                  : <StarBorderIcon key={i} sx={{ fontSize: 12 }} className="text-gray-200" />
              ))}
              <span className="text-xs text-gray-400 ml-0.5">({product.numReviews || 0})</span>
            </div>
          )}
          <div className="flex items-end justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-1.5 sm:gap-2">
                <span className="text-sm font-black text-[#0f6b55] sm:text-base">{displayPricing.price?.toFixed(2)} MAD</span>
                {displayPricing.showWholesale && <span className="text-xs text-gray-400 line-through">{displayPricing.regularPrice?.toFixed(2)} MAD</span>}
              </div>
              {displayPricing.showWholesale && (
                <span className="mt-1 inline-flex rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-black uppercase text-green-700">
                  {displayPricing.badge}
                </span>
              )}
              {product.originalPrice && <span className="text-xs text-gray-400 line-through">{product.originalPrice?.toFixed(2)}</span>}
            </div>
            <button onClick={handleAddToCart} disabled={outOfStock}
              className="luxury-button flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl text-white transition-colors disabled:bg-gray-300">
              <ShoppingCartIcon sx={{ fontSize: 16 }} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
