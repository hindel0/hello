import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import CheckIcon from '@mui/icons-material/Check';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import PersonIcon from '@mui/icons-material/Person';
import MailIcon from '@mui/icons-material/Mail';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const STEPS = ['Livraison', 'Paiement', 'Confirmation'];

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [shipping, setShipping] = useState({ name: user?.name || '', email: user?.email || '', phone: '', address: '', city: '', zip: '' });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const shippingCost = cartTotal >= 200 ? 0 : 30;
  const total = cartTotal + shippingCost;

  const handleOrder = async () => {
    setLoading(true);
    try {
      await api.post('/orders', {
        items: cartItems.map(i => ({ product: i._id, name: i.name, price: i.price, quantity: i.quantity })),
        shippingAddress: shipping, paymentMethod, total,
      });
      clearCart();
      setStep(2);
    } catch { toast.error('Erreur lors de la commande. Réessayez.'); }
    finally { setLoading(false); }
  };

  if (cartItems.length === 0 && step !== 2) { navigate('/cart'); return null; }

  const fields = [
    { name: 'name', label: 'Nom complet', Icon: PersonIcon, type: 'text', placeholder: 'Mohammed Alami', cols: 2 },
    { name: 'email', label: 'Email', Icon: MailIcon, type: 'email', placeholder: 'exemple@gmail.com', cols: 1 },
    { name: 'phone', label: 'Téléphone', Icon: PhoneIcon, type: 'tel', placeholder: '+212 6XX-XXXXXX', cols: 1 },
    { name: 'address', label: 'Adresse', Icon: LocationOnIcon, type: 'text', placeholder: '123 Rue Hassan II', cols: 2 },
    { name: 'city', label: 'Ville', Icon: null, type: 'text', placeholder: 'Casablanca', cols: 1 },
    { name: 'zip', label: 'Code postal', Icon: null, type: 'text', placeholder: '20000', cols: 1 },
  ];

  return (
    <div className="min-h-screen bg-gray-50/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-8">Finaliser la commande</h1>

        {/* Steps */}
        <div className="flex items-center mb-10">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${i < step ? 'bg-green-600 text-white' : i === step ? 'bg-green-600 text-white shadow-lg shadow-green-200' : 'bg-gray-200 text-gray-500'}`}>
                  {i < step ? <CheckIcon sx={{ fontSize: 16 }} /> : i + 1}
                </div>
                <span className={`text-sm font-semibold hidden sm:block ${i === step ? 'text-gray-900' : 'text-gray-400'}`}>{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-3 transition-all ${i < step ? 'bg-green-500' : 'bg-gray-200'}`} />}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {step === 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
                  <LocalShippingIcon sx={{ fontSize: 20 }} className="text-green-600" /> Adresse de livraison
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {fields.map(f => (
                    <div key={f.name} className={f.cols === 2 ? 'sm:col-span-2' : ''}>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">{f.label}</label>
                      <div className="relative">
                        {f.Icon && <f.Icon sx={{ fontSize: 16 }} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />}
                        <input type={f.type} value={shipping[f.name]} onChange={e => setShipping(s => ({ ...s, [f.name]: e.target.value }))}
                          placeholder={f.placeholder}
                          className={`w-full ${f.Icon ? 'pl-10' : 'pl-4'} pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all`} />
                      </div>
                    </div>
                  ))}
                </div>
                <button onClick={() => setStep(1)} disabled={!shipping.name || !shipping.phone || !shipping.address || !shipping.city}
                  className="mt-6 w-full py-4 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2">
                  Continuer vers le paiement <ChevronRightIcon sx={{ fontSize: 16 }} />
                </button>
              </div>
            )}

            {step === 1 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
                  <CreditCardIcon sx={{ fontSize: 20 }} className="text-green-600" /> Méthode de paiement
                </h2>
                <div className="space-y-3 mb-6">
                  {[
                    { id: 'cod', label: 'Paiement à la livraison', icon: '💵', desc: 'Payez en cash à la réception' },
                    { id: 'card', label: 'Carte bancaire', icon: '💳', desc: 'Visa, Mastercard, CMI' },
                    { id: 'paypal', label: 'PayPal', icon: '🅿', desc: 'Paiement via PayPal' },
                  ].map(m => (
                    <label key={m.id} className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === m.id ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input type="radio" name="payment" value={m.id} checked={paymentMethod === m.id} onChange={() => setPaymentMethod(m.id)} className="w-4 h-4 accent-green-600" />
                      <span className="text-2xl">{m.icon}</span>
                      <div><p className="text-sm font-semibold text-gray-900">{m.label}</p><p className="text-xs text-gray-500">{m.desc}</p></div>
                    </label>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(0)} className="px-5 py-3 border border-gray-200 text-gray-700 font-semibold rounded-2xl hover:bg-gray-50 transition-colors">Retour</button>
                  <button onClick={handleOrder} disabled={loading}
                    className="flex-1 py-4 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2">
                    {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Confirmer la commande ✓'}
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-8 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckIcon sx={{ fontSize: 40 }} className="text-green-600" />
                </div>
                <h2 className="text-2xl font-black text-gray-900 mb-2">Commande confirmée !</h2>
                <p className="text-gray-500 mb-6">Merci pour votre commande. Vous recevrez une confirmation par email.</p>
                <div className="bg-green-50 rounded-2xl p-4 text-sm text-green-700 font-medium mb-6">🚚 Votre commande sera livrée dans 24-48h</div>
                <div className="flex gap-3 justify-center">
                  <button onClick={() => navigate('/')} className="px-5 py-3 border border-gray-200 text-gray-700 font-semibold rounded-2xl hover:bg-gray-50 transition-colors">Accueil</button>
                  <button onClick={() => navigate('/dashboard/orders')} className="px-5 py-3 bg-green-600 text-white font-semibold rounded-2xl hover:bg-green-700 transition-colors">Mes commandes</button>
                </div>
              </div>
            )}
          </div>

          {step !== 2 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5 h-fit sticky top-24">
              <h3 className="font-bold text-gray-900 mb-4">Récapitulatif</h3>
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto scrollbar-hide">
                {cartItems.map(item => (
                  <div key={item._id} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-xl border border-gray-100">💊</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-900 truncate">{item.name}</p>
                      <p className="text-xs text-gray-400">x{item.quantity}</p>
                    </div>
                    <p className="text-xs font-bold text-gray-900">{(item.price * item.quantity).toFixed(2)} MAD</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-3 space-y-2">
                <div className="flex justify-between text-sm"><span className="text-gray-500">Sous-total</span><span className="font-semibold">{cartTotal.toFixed(2)} MAD</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-500">Livraison</span><span className={`font-semibold ${shippingCost === 0 ? 'text-green-600' : ''}`}>{shippingCost === 0 ? 'Gratuite' : `${shippingCost} MAD`}</span></div>
                <div className="flex justify-between font-black text-gray-900 pt-2 border-t border-gray-100"><span>Total</span><span>{total.toFixed(2)} MAD</span></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
