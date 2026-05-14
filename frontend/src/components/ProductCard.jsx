import React from 'react';
import { Link } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteIcon from '@mui/icons-material/Favorite';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product._id);

  const handleAddToCart = (e) => { e.preventDefault(); e.stopPropagation(); addToCart(product); };
  const handleWishlist = (e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product); };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100) : null;
  const brandName = typeof product.brand === 'object' ? product.brand?.name : product.brand;

  return (
    <Link to={`/products/${product._id}`} className="group block">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden hover:-translate-y-1">
        <div className="relative bg-gray-50 aspect-square overflow-hidden">
          <img
            src={product.image || `https://placehold.co/300x300/f0fdf4/16a34a?text=${encodeURIComponent(product.name?.slice(0, 2) || 'PP')}`}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && <span className="bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">NOUVEAU</span>}
            {discount && <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-{discount}%</span>}
            {product.stock === 0 && <span className="bg-gray-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Rupture</span>}
          </div>
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <button onClick={handleWishlist}
              className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-md transition-all duration-200 ${wishlisted ? 'bg-red-500 text-white' : 'bg-white text-gray-500 hover:bg-red-50 hover:text-red-500'}`}>
              <FavoriteIcon sx={{ fontSize: 16 }} />
            </button>
            <Link to={`/products/${product._id}`} onClick={e => e.stopPropagation()}
              className="w-8 h-8 rounded-xl bg-white text-gray-500 hover:bg-green-50 hover:text-green-600 flex items-center justify-center shadow-md transition-all duration-200">
              <VisibilityIcon sx={{ fontSize: 16 }} />
            </Link>
          </div>
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button onClick={handleAddToCart} disabled={product.stock === 0}
              className="w-full py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors">
              <ShoppingCartIcon sx={{ fontSize: 16 }} />
              {product.stock === 0 ? 'Rupture de stock' : 'Ajouter au panier'}
            </button>
          </div>
        </div>

        <div className="p-4">
          {product.category && <p className="text-xs text-green-600 font-semibold uppercase tracking-wide mb-1">{product.category}</p>}
          <h3 className="text-sm font-semibold text-gray-900 leading-tight mb-1 line-clamp-2 group-hover:text-green-700 transition-colors">{product.name}</h3>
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
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-base font-bold text-gray-900">{product.price?.toFixed(2)} MAD</span>
              {product.originalPrice && <span className="text-xs text-gray-400 line-through">{product.originalPrice?.toFixed(2)}</span>}
            </div>
            <button onClick={handleAddToCart} disabled={product.stock === 0}
              className="w-8 h-8 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white rounded-xl flex items-center justify-center transition-colors shadow-sm shadow-green-200">
              <ShoppingCartIcon sx={{ fontSize: 16 }} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
