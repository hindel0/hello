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
import { getDisplayPricing } from '../lib/pricing';
import toast from 'react-hot-toast';

const STEPS = ['Livraison', 'Paiement', 'Confirmation'];
const OBJECT_ID_PATTERN = /^[0-9a-fA-F]{24}$/;

const isValidObjectId = (value) => (
  typeof value === 'string' && OBJECT_ID_PATTERN.test(value)
);

const normalizeText = (value = '') => (
  String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\.{2,}|…/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
);

const getProductName = (product) => (
  product?.name || product?.title || ''
);

const getBrandName = (product) => (
  typeof product?.brand === 'object' ? product.brand?.name : product?.brand
);

const getSearchText = (product) => normalizeText([
  getProductName(product),
  getBrandName(product),
  product?.slug,
  product?.category,
  product?.subCategory,
].filter(Boolean).join(' '));

const getSearchTokens = (product) => (
  getSearchText(product)
    .split(' ')
    .filter((token) => token.length >= 3)
);

const getCartProductId = (item) => {
  const candidate = item.product || item._id || item.id;
  return candidate == null ? '' : String(candidate);
};

const findCatalogProduct = (cartItem, products) => {
  const cartProductId = getCartProductId(cartItem);

  if (isValidObjectId(cartProductId)) {
    const directMatch = products.find((product) => String(product._id) === cartProductId);
    if (directMatch) return directMatch;
  }

  const idMatch = products.find((product) => (
    String(product.id || '') === cartProductId
    || String(product._id || '') === String(cartItem.id || '')
  ));
  if (idMatch) return idMatch;

  const cartText = getSearchText(cartItem);
  if (!cartText) return null;

  const exactMatch = products.find((product) => {
    const productText = getSearchText(product);
    return productText === cartText
      || productText.includes(cartText)
      || cartText.includes(productText);
  });
  if (exactMatch) return exactMatch;

  const cartTokens = getSearchTokens(cartItem);
  const scoredMatches = products
    .map((product) => {
      const productText = getSearchText(product);
      const sharedTokens = cartTokens.filter((token) => productText.includes(token));
      const brandMatches = normalizeText(getBrandName(cartItem))
        && normalizeText(getBrandName(product)) === normalizeText(getBrandName(cartItem));

      return {
        product,
        score: sharedTokens.length + (brandMatches ? 2 : 0),
      };
    })
    .filter((match) => match.score >= Math.min(2, cartTokens.length))
    .sort((a, b) => b.score - a.score);

  return scoredMatches[0]?.product || null;
};

const buildVerifiedOrderItems = (cartItems, products, user) => {
  const verifiedItems = cartItems.map((item) => {
    const product = findCatalogProduct(item, products);
    const quantity = Number(item.quantity);

    const fallbackProductId = getCartProductId(item);
    if ((!product?._id || !isValidObjectId(String(product._id))) && !isValidObjectId(fallbackProductId)) {
      return { error: `Produit introuvable: ${item.name || item.title || getCartProductId(item)}` };
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      return { error: `Quantite invalide pour ${item.name || product.name}` };
    }

    const pricing = getDisplayPricing(product || item, user);
    const itemPrice = pricing.price ?? Number(item.price ?? product?.price ?? 0);

    return {
      product: String(product?._id || fallbackProductId),
      name: product?.name || item.name || item.title,
      price: itemPrice,
      quantity,
      image: item.image || product?.image || product?.images?.[0] || '',
    };
  });

  const invalidItem = verifiedItems.find((item) => item.error);
  if (invalidItem) {
    throw new Error(invalidItem.error);
  }

  return verifiedItems;
};

export default function Checkout() {
  const { cartItems, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [shipping, setShipping] = useState({ name: user?.name || '', email: user?.email || '', phone: '', address: '', city: '', zip: '' });
  const [paymentMethod, setPaymentMethod] = useState('cod');

  const getItemPrice = (item) => {
    const productObj = item?.product || item;
    const pricing = getDisplayPricing(productObj, user);
    return pricing.price ?? 0;
  };

  const dynamicCheckoutTotal = cartItems.reduce((sum, item) => sum + getItemPrice(item) * (item?.quantity ?? 0), 0);
  const shippingCost = dynamicCheckoutTotal >= 200 ? 0 : 30;
  const total = dynamicCheckoutTotal + shippingCost;

  const validateShippingForm = () => {
    if (!shipping.name || shipping.name.trim().length < 3) {
      toast.error('Veuillez entrer votre nom complet (min. 3 caractères)');
      return false;
    }
    if (!shipping.email || !/\S+@\S+\.\S+/.test(shipping.email)) {
      toast.error('Veuillez entrer une adresse email valide');
      return false;
    }
    if (!shipping.phone || shipping.phone.trim().length < 8) {
      toast.error('Veuillez entrer un numéro de téléphone valide (min. 8 chiffres)');
      return false;
    }
    if (!shipping.address || shipping.address.trim().length < 5) {
      toast.error('Veuillez entrer une adresse de livraison valide (min. 5 caractères)');
      return false;
    }
    if (!shipping.city || shipping.city.trim().length < 2) {
      toast.error('Veuillez entrer votre ville (min. 2 caractères)');
      return false;
    }
    return true;
  };

  const handleContinueToPayment = () => {
    if (validateShippingForm()) {
      setStep(1);
    }
  };

  const handleOrder = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    
    try {
      const { data } = await api.get('/products');
      const products = Array.isArray(data.products) ? data.products : data;
      const verifiedItems = buildVerifiedOrderItems(cartItems, products || [], user);

      const orderPayload = {
        items: verifiedItems,
        shippingAddress: shipping,
        paymentMethod,
        subtotal: dynamicCheckoutTotal,
        shippingCost,
        total,
      };

      console.log('orderPayload:', orderPayload);

      await api.post('/orders', orderPayload, {
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      });
      clearCart();
      setStep(2);
    } catch (err) {
      console.error('Order confirmation failed:', {
        message: err.message,
        status: err.response?.status,
        statusText: err.response?.statusText,
        responseData: err.response?.data,
        error: err
      });
      const errorMsg = err.response?.data?.message || err.message || 'Erreur lors de la commande. Réessayez.';
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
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
    <div className="shop-shell min-h-screen">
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
              <div className="premium-panel rounded-2xl p-6">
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
                          className={`premium-input w-full ${f.Icon ? 'pl-10' : 'pl-4'} rounded-xl py-3 pr-4 text-sm transition-all focus:outline-none`} />
                      </div>
                    </div>
                  ))}
                </div>
                <button onClick={handleContinueToPayment}
                  className="luxury-button mt-6 flex w-full items-center justify-center gap-2 rounded-2xl py-4 font-bold text-white transition-all">
                  Continuer vers le paiement <ChevronRightIcon sx={{ fontSize: 16 }} />
                </button>
              </div>
            )}

            {step === 1 && (
              <div className="premium-panel rounded-2xl p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
                  <CreditCardIcon sx={{ fontSize: 20 }} className="text-green-600" /> Méthode de paiement
                </h2>
                <div className="space-y-3 mb-6">
                  {[
                    { id: 'cod', label: 'Paiement à la livraison', icon: '💵', desc: 'Payez en cash à la réception' },
                    { id: 'card', label: 'Carte bancaire', icon: '💳', desc: 'Visa, Mastercard, CMI' },
                    { id: 'paypal', label: 'PayPal', icon: '🅿', desc: 'Paiement via PayPal' },
                  ].map(m => (
                    <label key={m.id} className={`flex cursor-pointer items-center gap-4 rounded-2xl border-2 p-4 transition-all ${paymentMethod === m.id ? 'border-[#c46f61] bg-[#fff7f5]' : 'border-[#eadfbd] hover:border-[#c46f61]/60'}`}>
                      <input type="radio" name="payment" value={m.id} checked={paymentMethod === m.id} onChange={() => setPaymentMethod(m.id)} className="w-4 h-4 accent-green-600" />
                      <span className="text-2xl">{m.icon}</span>
                      <div><p className="text-sm font-semibold text-gray-900">{m.label}</p><p className="text-xs text-gray-500">{m.desc}</p></div>
                    </label>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(0)} className="px-5 py-3 border border-gray-200 text-gray-700 font-semibold rounded-2xl hover:bg-gray-50 transition-colors">Retour</button>
                  <button onClick={handleOrder} disabled={loading}
                    className="luxury-button flex flex-1 items-center justify-center gap-2 rounded-2xl py-4 font-bold text-white transition-all disabled:bg-gray-300">
                    {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Confirmer la commande ✓'}
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="premium-panel rounded-2xl p-8 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckIcon sx={{ fontSize: 40 }} className="text-green-600" />
                </div>
                <h2 className="text-2xl font-black text-gray-900 mb-2">Commande confirmée !</h2>
                <p className="text-gray-500 mb-6">Merci pour votre commande. Vous recevrez une confirmation par email.</p>
                <div className="bg-green-50 rounded-2xl p-4 text-sm text-green-700 font-medium mb-6">🚚 Votre commande sera livrée dans 24-48h</div>
                <div className="flex gap-3 justify-center">
                  <button onClick={() => navigate('/')} className="px-5 py-3 border border-gray-200 text-gray-700 font-semibold rounded-2xl hover:bg-gray-50 transition-colors">Accueil</button>
                  <button onClick={() => navigate('/dashboard?tab=orders')} className="luxury-button rounded-2xl px-5 py-3 font-semibold text-white transition-colors">Mes commandes</button>
                </div>
              </div>
            )}
          </div>

          {step !== 2 && (
            <div className="premium-panel sticky top-24 h-fit rounded-2xl p-5">
              <h3 className="font-bold text-gray-900 mb-4">Récapitulatif</h3>
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto scrollbar-hide">
                {cartItems.map(item => {
                  const itemPrice = getItemPrice(item);
                  return (
                    <div key={item._id} className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-100 overflow-hidden shrink-0">
                        <img 
                          src={item.image || item.imageUrl || 'https://placehold.co/100x100?text=💊'} 
                          alt={item.name || 'Produit'} 
                          className="w-full h-full object-contain p-1"
                          onError={(e) => {
                            e.target.src = 'https://placehold.co/100x100?text=💊';
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-900 truncate">{item.name || 'Produit'}</p>
                        <p className="text-xs text-gray-400">x{item.quantity}</p>
                      </div>
                      <p className="text-xs font-bold text-gray-900">{(itemPrice * item.quantity).toFixed(2)} MAD</p>
                    </div>
                  );
                })}
              </div>
              <div className="border-t border-gray-100 pt-3 space-y-2">
                <div className="flex justify-between text-sm"><span className="text-gray-500">Sous-total</span><span className="font-semibold">{dynamicCheckoutTotal.toFixed(2)} MAD</span></div>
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
