import { Link } from 'react-router-dom';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-6">
          <FavoriteIcon sx={{ fontSize: 40 }} className="text-red-400" />
        </div>
        <h2 className="text-2xl font-black text-gray-900 mb-3">Votre liste de souhaits est vide</h2>
        <p className="text-gray-500 mb-8 text-center max-w-sm">Explorez nos produits et ajoutez vos articles préférés.</p>
        <Link to="/products"
          className="luxury-button inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-bold text-white shadow-lg transition-all">
          Découvrir nos produits <ArrowForwardIcon sx={{ fontSize: 16 }} />
        </Link>
      </div>
    );
  }

  return (
    <div className="shop-shell min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-black text-gray-900 flex items-center gap-3">
            <FavoriteIcon sx={{ fontSize: 28 }} className="text-red-500" />
            Mes Favoris ({wishlist.length})
          </h1>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {wishlist.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      </div>
    </div>
  );
}
