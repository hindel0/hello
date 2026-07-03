import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../lib/api';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import ReplayIcon from '@mui/icons-material/Replay';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import CheckIcon from '@mui/icons-material/Check';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useProducts } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';
import { getDisplayPricing } from '../lib/pricing';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import ProductImage from '../components/ProductImage';

const mockProduct = {
  _id: '2', name: 'Bioderma Sensibio H2O', brand: 'Bioderma', price: 89,
  category: 'Parapharmacie', rating: 4.9, numReviews: 156, stock: 30, isNew: true,
  description: 'Bioderma Sensibio H2O est une eau micellaire douce spécialement formulée pour les peaux sensibles.',
  ingredients: 'Aqua, PEG-6 Caprylic/Capric Glycerides, Fructooligosaccharides, Mannitol, Xylitol.',
};

const mockRelated = [
  { _id: '3', name: 'Nuxe Huile Prodigieuse', brand: 'Nuxe', price: 199, originalPrice: 240, category: 'Soins & Beauté', rating: 4.7, numReviews: 89, stock: 20 },
  { _id: '7', name: 'La Roche Cicaplast', brand: 'La Roche-Posay', price: 135, originalPrice: 160, category: 'Soins & Beauté', rating: 4.7, numReviews: 95, stock: 25 },
  { _id: '4', name: 'Avène Eau Thermale', brand: 'Avène', price: 75, category: 'Parapharmacie', rating: 4.6, numReviews: 201, stock: 0 },
  { _id: '9', name: 'Bepanthen Crème', brand: 'Bayer', price: 55, originalPrice: 70, category: 'Soins & Beauté', rating: 4.8, numReviews: 214, stock: 80 },
];

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { getProductById, products } = useProducts();
  const contextProduct = getProductById(id);
  const [product, setProduct] = useState(contextProduct || mockProduct);
  const [loading, setLoading] = useState(false);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    api.get(`/products/${id}`)
      .then(({ data }) => setProduct(data.product || data))
      .catch(() => setProduct(contextProduct || mockProduct))
      .finally(() => setLoading(false));
  }, [contextProduct, id]);

  const displayPricing = getDisplayPricing(product, user);
  const outOfStock = Number(product.stock) <= 0;
  const handleAddToCart = () => {
    if (outOfStock) return;
    addToCart({ ...product, price: displayPricing.price, regularPrice: product.price }, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : null;
  const wishlisted = isWishlisted(product._id);
  const brandName = typeof product.brand === 'object' ? product.brand?.name : product.brand;

  if (loading) return <Loader />;

  return (
    <div className="shop-shell min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-green-600">Accueil</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-green-600">Produits</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium truncate max-w-48">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="premium-panel mb-8 overflow-hidden rounded-3xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="relative flex aspect-square items-center justify-center bg-gradient-to-br from-[#fffdfb] via-[#fff7f5] to-[#eee1d5] p-0">
              <ProductImage product={product} className="absolute inset-0 z-10 h-full w-full" />
              <div className="text-[180px] select-none opacity-80">💊</div>
              {product.isNew && <span className="absolute left-5 top-5 z-20 rounded-full bg-[#221a1e] px-3 py-1 text-xs font-bold text-[#f3df9b]">NOUVEAU</span>}
              {discount && <span className="absolute right-5 top-5 z-20 rounded-full bg-[#9e5149] px-3 py-1.5 text-sm font-bold text-white">-{discount}%</span>}
              {outOfStock && <span className="absolute left-5 top-14 z-20 rounded-full bg-red-600 px-3 py-1.5 text-xs font-bold text-white shadow-lg">Rupture de stock</span>}
              <button onClick={() => toggleWishlist(product)}
                className={`absolute bottom-5 right-5 z-20 w-10 h-10 rounded-xl flex items-center justify-center shadow-md transition-all ${wishlisted ? 'bg-red-500 text-white' : 'bg-white text-gray-500 hover:bg-red-50 hover:text-red-500'}`}>
                {wishlisted ? <FavoriteIcon sx={{ fontSize: 20 }} /> : <FavoriteBorderIcon sx={{ fontSize: 20 }} />}
              </button>
            </div>

            <div className="p-8 lg:p-10 flex flex-col">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#9d7b40]">{brandName}</p>
              <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-3">{product.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) =>
                    i < Math.round(product.rating)
                      ? <StarIcon key={i} sx={{ fontSize: 16 }} className="text-yellow-400" />
                      : <StarBorderIcon key={i} sx={{ fontSize: 16 }} className="text-gray-200" />
                  )}
                </div>
                <span className="text-sm font-semibold text-gray-900">{product.rating}</span>
                <span className="text-sm text-gray-400">({product.numReviews} avis)</span>
              </div>
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl font-black text-gray-900">{displayPricing.price?.toFixed(2)} MAD</span>
                {displayPricing.showWholesale && <span className="text-lg text-gray-400 line-through">{displayPricing.regularPrice?.toFixed(2)} MAD</span>}
                {product.originalPrice && <span className="text-lg text-gray-400 line-through">{product.originalPrice?.toFixed(2)} MAD</span>}
              </div>
              {displayPricing.showWholesale && (
                <span className="mb-5 inline-flex w-fit rounded-full bg-green-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-green-700">
                  {displayPricing.badge}
                </span>
              )}
              <p className="text-gray-600 text-sm leading-relaxed mb-6">{product.description}</p>
              <div className="flex items-center gap-2 mb-6">
                <div className={`w-2 h-2 rounded-full ${outOfStock ? 'bg-red-500' : 'bg-green-500'}`} />
                <span className={`text-sm font-semibold ${outOfStock ? 'text-red-600' : 'text-green-600'}`}>
                  {outOfStock ? 'Rupture de stock' : `En stock (${product.stock} disponibles)`}
                </span>
              </div>
              <>
                {!outOfStock && (
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                      <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-4 py-3 hover:bg-gray-50 transition-colors">
                        <RemoveIcon sx={{ fontSize: 16 }} className="text-gray-600" />
                      </button>
                      <span className="px-5 py-3 font-semibold text-gray-900 border-x border-gray-200 min-w-14 text-center">{qty}</span>
                      <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="px-4 py-3 hover:bg-gray-50 transition-colors">
                        <AddIcon sx={{ fontSize: 16 }} className="text-gray-600" />
                      </button>
                    </div>
                    <span className="text-sm text-gray-400">Max: {product.stock}</span>
                  </div>
                )}
                <button
                  onClick={handleAddToCart}
                  disabled={outOfStock}
                  className={`flex items-center justify-center gap-2 rounded-2xl py-4 text-base font-bold text-white shadow-lg transition-all disabled:cursor-not-allowed disabled:bg-gray-400 disabled:shadow-none ${added ? 'bg-[#9e5149]' : 'luxury-button hover:-translate-y-0.5 hover:shadow-xl'}`}
                >
                  {outOfStock
                    ? <><ShoppingCartIcon sx={{ fontSize: 20 }} /> Rupture de stock</>
                    : added ? <><CheckIcon sx={{ fontSize: 20 }} /> Ajouté au panier</> : <><ShoppingCartIcon sx={{ fontSize: 20 }} /> Ajouter au panier</>}
                </button>
              </>
              <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-gray-100">
                {[
                  { Icon: LocalShippingIcon, text: 'Livraison 24-48h' },
                  { Icon: VerifiedUserIcon, text: 'Produit authentique' },
                  { Icon: ReplayIcon, text: 'Retour 30 jours' },
                ].map(g => (
                  <div key={g.text} className="flex flex-col items-center gap-2 text-center">
                    <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                      <g.Icon sx={{ fontSize: 20 }} className="text-green-600" />
                    </div>
                    <span className="text-xs text-gray-500 font-medium">{g.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="premium-panel mb-8 overflow-hidden rounded-3xl">
          <div className="flex border-b border-gray-100">
            {['description', 'ingredients', 'avis'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-sm font-semibold capitalize transition-colors ${activeTab === tab ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500 hover:text-gray-700'}`}>
                {tab === 'avis' ? `Avis (${product.numReviews || 0})` : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
          <div className="p-8">
            {activeTab === 'description' && <p className="text-gray-600 leading-relaxed">{product.description}</p>}
            {activeTab === 'ingredients' && <p className="text-gray-600 leading-relaxed text-sm">{product.ingredients || 'Information non disponible.'}</p>}
            {activeTab === 'avis' && (
              <div className="space-y-4">
                {[
                  { name: 'Sara B.', rating: 5, text: "Excellent produit !", date: 'Il y a 2 jours' },
                  { name: 'Ahmed K.', rating: 4, text: 'Très bon rapport qualité/prix.', date: 'Il y a 1 semaine' },
                ].map((r, i) => (
                  <div key={i} className="p-4 bg-gray-50 rounded-2xl">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold text-xs">{r.name[0]}</div>
                      <span className="text-sm font-semibold text-gray-900">{r.name}</span>
                      <div className="flex gap-0.5 ml-1">{[...Array(r.rating)].map((_, j) => <StarIcon key={j} sx={{ fontSize: 12 }} className="text-yellow-400" />)}</div>
                      <span className="text-xs text-gray-400 ml-auto">{r.date}</span>
                    </div>
                    <p className="text-sm text-gray-600">{r.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-black text-gray-900 mb-6">Produits similaires</h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {(products.length ? products.filter((item) => item._id !== product._id).slice(0, 4) : mockRelated).map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
