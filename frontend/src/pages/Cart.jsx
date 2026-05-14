import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <div className="text-8xl mb-6">🛒</div>
        <h2 className="text-2xl font-black text-gray-900 mb-3">Votre panier est vide</h2>
        <p className="text-gray-500 mb-8 text-center max-w-sm">Explorez nos produits et ajoutez vos articles préférés.</p>
        <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-green-200">
          Découvrir nos produits <ArrowForwardIcon sx={{ fontSize: 16 }} />
        </Link>
      </div>
    );
  }

  const shipping = cartTotal >= 200 ? 0 : 30;
  const total = cartTotal + shipping;

  return (
    <div className="min-h-screen bg-gray-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-black text-gray-900">Mon Panier ({cartCount})</h1>
          <button onClick={clearCart} className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors flex items-center gap-1.5">
            <DeleteIcon sx={{ fontSize: 16 }} /> Vider le panier
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map(item => (
              <div key={item._id} className="bg-white rounded-2xl border border-gray-100 shadow-card p-5 flex gap-5 items-center">
                <Link to={`/products/${item._id}`} className="shrink-0">
                  <div className="w-20 h-20 bg-gray-50 rounded-xl flex items-center justify-center text-4xl border border-gray-100">💊</div>
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/products/${item._id}`}>
                    <h3 className="font-semibold text-gray-900 hover:text-green-700 transition-colors truncate">{item.name}</h3>
                  </Link>
                  <p className="text-xs text-gray-400 mt-0.5">{item.brand}</p>
                  <p className="text-sm font-bold text-green-600 mt-1">{item.price?.toFixed(2)} MAD</p>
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
                    <p className="font-bold text-gray-900">{(item.price * item.quantity).toFixed(2)} MAD</p>
                  </div>
                  <button onClick={() => removeFromCart(item._id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                    <DeleteIcon sx={{ fontSize: 16 }} />
                  </button>
                </div>
              </div>
            ))}

            <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5">
              <div className="flex items-center gap-2 mb-3">
                <LocalOfferIcon sx={{ fontSize: 16 }} className="text-green-600" />
                <span className="font-semibold text-gray-900 text-sm">Code promo</span>
              </div>
              <div className="flex gap-3">
                <input type="text" placeholder="Entrez votre code promo"
                  className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400" />
                <button className="px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold text-sm rounded-xl transition-colors">Appliquer</button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6 sticky top-24">
              <h3 className="font-bold text-gray-900 text-lg mb-5">Résumé de la commande</h3>
              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Sous-total ({cartCount} articles)</span>
                  <span className="font-semibold text-gray-900">{cartTotal.toFixed(2)} MAD</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Livraison</span>
                  <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : 'text-gray-900'}`}>{shipping === 0 ? 'Gratuite 🎉' : `${shipping.toFixed(2)} MAD`}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-green-600 bg-green-50 rounded-lg px-3 py-2">Ajoutez {(200 - cartTotal).toFixed(2)} MAD pour la livraison gratuite !</p>
                )}
                <div className="border-t border-gray-100 pt-3 flex justify-between">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="font-black text-xl text-gray-900">{total.toFixed(2)} MAD</span>
                </div>
              </div>
              <button onClick={() => navigate('/checkout')}
                className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-green-200 hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2">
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
