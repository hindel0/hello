import { Link, useNavigate } from 'react-router-dom';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { getDisplayPricing } from '../lib/pricing';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, cartCount } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const getItemPrice = (item) => {
    const productObj = item?.product || item;
    const pricing = getDisplayPricing(productObj, user);
    return pricing.price ?? 0;
  };

  const dynamicCartTotal = cartItems.reduce((sum, item) => sum + getItemPrice(item) * (item?.quantity ?? 0), 0);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <div className="text-8xl mb-6">🛒</div>
        <h2 className="text-2xl font-black text-gray-900 mb-3">Votre panier est vide</h2>
        <p className="text-gray-500 mb-8 text-center max-w-sm">Explorez nos produits et ajoutez vos articles préférés.</p>
        <Link to="/products" className="luxury-button inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-bold text-white shadow-lg transition-all">
          Découvrir nos produits <ArrowForwardIcon sx={{ fontSize: 16 }} />
        </Link>
      </div>
    );
  }

  const shipping = dynamicCartTotal >= 200 ? 0 : 30;
  const total = dynamicCartTotal + shipping;

  return (
    <div className="shop-shell min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-black text-gray-900">Mon Panier ({cartCount})</h1>
          <button onClick={clearCart} className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors flex items-center gap-1.5">
            <DeleteIcon sx={{ fontSize: 16 }} /> Vider le panier
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map(item => {
              const itemPrice = getItemPrice(item);
              return (
                <div key={item._id} className="premium-panel flex items-center gap-5 rounded-2xl p-5">
                  <Link to={`/products/${item._id}`} className="shrink-0">
                    <div className="w-20 h-20 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-100 overflow-hidden shrink-0">
                      <img 
                        src={item.image || item.imageUrl || 'https://placehold.co/100x100?text=💊'} 
                        alt={item.name || 'Produit'} 
                        className="w-full h-full object-contain p-2"
                        onError={(e) => {
                          e.target.src = 'https://placehold.co/100x100?text=💊';
                        }}
                      />
                    </div>
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/products/${item._id}`}>
                      <h3 className="font-semibold text-gray-900 hover:text-green-700 transition-colors truncate">{item.name || 'Produit'}</h3>
                    </Link>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {typeof item.brand === 'object' ? item.brand?.name : (item.brand || '')}
                    </p>
                    <p className="text-sm font-bold text-green-600 mt-1">{itemPrice.toFixed(2)} MAD</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                      <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="px-3 py-2 hover:bg-gray-50 transition-colors">
                        <RemoveIcon sx={{ fontSize: 14 }} className="text-gray-600" />
                      </button>
                      <span className="px-3 py-2 font-semibold text-gray-900 min-w-8 text-center text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="px-3 py-2 hover:bg-gray-50 transition-colors">
                        <AddIcon sx={{ fontSize: 14 }} className="text-gray-600" />
                      </button>
                    </div>
                    <div className="text-right min-w-20">
                      <p className="font-bold text-gray-900">{(itemPrice * (item.quantity ?? 0)).toFixed(2)} MAD</p>
                    </div>
                    <button onClick={() => removeFromCart(item._id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                      <DeleteIcon sx={{ fontSize: 16 }} />
                    </button>
                  </div>
                </div>
              );
            })}

            <div className="premium-panel rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <LocalOfferIcon sx={{ fontSize: 16 }} className="text-green-600" />
                <span className="font-semibold text-gray-900 text-sm">Code promo</span>
              </div>
              <div className="flex gap-3">
                <input type="text" placeholder="Entrez votre code promo"
                  className="premium-input flex-1 rounded-xl px-4 py-2.5 text-sm focus:outline-none" />
                <button className="luxury-button rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-colors">Appliquer</button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="premium-panel sticky top-24 rounded-2xl p-6">
              <h3 className="font-bold text-gray-900 text-lg mb-5">Résumé de la commande</h3>
              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Sous-total ({cartCount} articles)</span>
                  <span className="font-semibold text-gray-900">{dynamicCartTotal.toFixed(2)} MAD</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Livraison</span>
                  <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : 'text-gray-900'}`}>{shipping === 0 ? 'Gratuite 🎉' : `${shipping.toFixed(2)} MAD`}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-green-600 bg-green-50 rounded-lg px-3 py-2">Ajoutez {(200 - dynamicCartTotal).toFixed(2)} MAD pour la livraison gratuite !</p>
                )}
                <div className="border-t border-gray-100 pt-3 flex justify-between">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="font-black text-xl text-gray-900">{total.toFixed(2)} MAD</span>
                </div>
              </div>
              <button onClick={() => navigate('/checkout')}
                className="luxury-button flex w-full items-center justify-center gap-2 rounded-2xl py-4 font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">
                <ShoppingBagIcon sx={{ fontSize: 20 }} /> Passer la commande
              </button>
              <div className="mt-4 flex flex-col gap-2">
                {['Paiement 100% sécurisé 🔒', 'Retours sous 30 jours', 'Livraison express disponible'].map(t => (
                  <p key={t} className="text-xs text-gray-500 flex items-center gap-1.5"><span className="text-green-500">✓</span> {t}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
