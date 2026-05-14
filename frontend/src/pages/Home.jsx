import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../lib/api';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import StarIcon from '@mui/icons-material/Star';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import BoltIcon from '@mui/icons-material/Bolt';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';

const heroSlides = [
  { tag: 'Nouveauté 2024', title: 'Votre santé,', titleGreen: 'notre priorité', desc: 'Découvrez notre large sélection de produits de pharmacie et parapharmacie.', bg: 'from-green-50 via-white to-emerald-50', emoji: '🏥' },
  { tag: 'Offre spéciale', title: 'Soins Bioderma', titleGreen: '-20% ce mois', desc: 'Profitez de nos offres sur les meilleures marques de parapharmacie.', bg: 'from-blue-50 via-white to-cyan-50', emoji: '✨' },
  { tag: 'Livraison express', title: 'Commandez avant', titleGreen: '16h, livré demain', desc: 'Service de livraison express disponible partout au Maroc.', bg: 'from-orange-50 via-white to-yellow-50', emoji: '🚚' },
];

const benefits = [
  { Icon: LocalShippingIcon, title: 'Livraison rapide', desc: 'Livraison en 24-48h', color: 'text-green-600 bg-green-50' },
  { Icon: VerifiedUserIcon, title: 'Produits authentiques', desc: '100% garantis', color: 'text-blue-600 bg-blue-50' },
  { Icon: SupportAgentIcon, title: 'Conseils pharmaciens', desc: '7j/7 disponible', color: 'text-purple-600 bg-purple-50' },
  { Icon: StarIcon, title: 'Paiement sécurisé', desc: '100% sécurisé', color: 'text-orange-600 bg-orange-50' },
];

const mockCategories = [
  { name: 'Médicaments', slug: 'medicaments', count: 245 },
  { name: 'Parapharmacie', slug: 'parapharmacie', count: 189 },
  { name: 'Soins & Beauté', slug: 'soins-beaute', count: 134 },
  { name: 'Bébé & Maman', slug: 'bebe-maman', count: 98 },
  { name: 'Vitamines', slug: 'vitamines', count: 76 },
  { name: 'Hygiène & Santé', slug: 'hygiene', count: 112 },
];

const mockProducts = [
  { _id: '1', name: 'Doliprane 1000mg', brand: 'Sanofi', price: 45, originalPrice: 55, category: 'Médicaments', rating: 4.8, numReviews: 320, stock: 50 },
  { _id: '2', name: 'Bioderma Sensibio', brand: 'Bioderma', price: 89, category: 'Parapharmacie', rating: 4.9, numReviews: 156, stock: 30, isNew: true },
  { _id: '3', name: 'Nuxe Huile Prodigieuse', brand: 'Nuxe', price: 199, originalPrice: 240, category: 'Soins & Beauté', rating: 4.7, numReviews: 89, stock: 20 },
  { _id: '4', name: 'Avène Eau Thermale', brand: 'Avène', price: 75, category: 'Parapharmacie', rating: 4.6, numReviews: 201, stock: 0 },
  { _id: '5', name: 'Vitamine C 1000mg', brand: 'Bion', price: 120, originalPrice: 145, category: 'Vitamines', rating: 4.5, numReviews: 64, stock: 100, isNew: true },
  { _id: '6', name: 'Mustela Bébé Crème', brand: 'Mustela', price: 95, category: 'Bébé & Maman', rating: 4.9, numReviews: 178, stock: 45 },
  { _id: '7', name: 'La Roche Cicaplast', brand: 'La Roche-Posay', price: 135, originalPrice: 160, category: 'Soins & Beauté', rating: 4.7, numReviews: 95, stock: 25 },
  { _id: '8', name: 'Omega 3 Forte', brand: 'Sante', price: 160, category: 'Vitamines', rating: 4.4, numReviews: 43, stock: 60, isNew: true },
];

export default function Home() {
  const navigate = useNavigate();
  const [slide, setSlide] = useState(0);
  const [products, setProducts] = useState(mockProducts);

  useEffect(() => {
    const timer = setInterval(() => setSlide(s => (s + 1) % heroSlides.length), 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    api.get('/products?limit=8').then(({ data }) => {
      if (data?.products?.length) setProducts(data.products);
    }).catch(() => {});
  }, []);

  const cur = heroSlides[slide];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className={`relative bg-gradient-to-br ${cur.bg} transition-all duration-700`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full mb-5">
                <BoltIcon sx={{ fontSize: 14 }} /> {cur.tag}
              </span>
              <h1 className="text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-2">{cur.title}</h1>
              <h1 className="text-5xl lg:text-6xl font-black text-green-600 leading-tight mb-6">{cur.titleGreen}</h1>
              <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-lg">{cur.desc}</p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-green-200 hover:-translate-y-0.5">
                  Acheter maintenant <ArrowForwardIcon sx={{ fontSize: 16 }} />
                </Link>
                <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3.5 bg-white border border-gray-200 text-gray-700 font-semibold rounded-2xl hover:border-green-300 hover:text-green-700 transition-all shadow-sm">
                  Découvrir
                </Link>
              </div>
              <div className="flex items-center gap-2 mt-10">
                {heroSlides.map((_, i) => (
                  <button key={i} onClick={() => setSlide(i)}
                    className={`rounded-full transition-all ${i === slide ? 'w-8 h-2.5 bg-green-600' : 'w-2.5 h-2.5 bg-gray-300'}`} />
                ))}
              </div>
            </div>
            <div className="relative flex justify-center">
              <div className="w-full max-w-md aspect-square rounded-3xl bg-gradient-to-br from-green-100 to-green-50 flex items-center justify-center text-[150px] shadow-2xl shadow-green-100">
                {cur.emoji}
              </div>
              <div className="absolute -top-4 -left-4 bg-white rounded-2xl shadow-lg p-3 flex items-center gap-2">
                <div className="w-8 h-8 bg-yellow-100 rounded-xl flex items-center justify-center">⭐</div>
                <div><p className="text-xs font-bold text-gray-900">4.9/5</p><p className="text-[10px] text-gray-500">+3,682 avis</p></div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-lg p-3">
                <p className="text-xs font-bold text-gray-900">🚚 Livraison gratuite</p>
                <p className="text-[10px] text-gray-500">Dès 200 MAD</p>
              </div>
            </div>
          </div>
        </div>
        <button onClick={() => setSlide(s => (s - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-xl shadow-lg flex items-center justify-center hover:bg-white transition-colors">
          <ChevronLeftIcon sx={{ fontSize: 20 }} />
        </button>
        <button onClick={() => setSlide(s => (s + 1) % heroSlides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-xl shadow-lg flex items-center justify-center hover:bg-white transition-colors">
          <ChevronRightIcon sx={{ fontSize: 20 }} />
        </button>
      </section>

      {/* Benefits */}
      <section className="border-y border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {benefits.map(({ Icon, title, desc, color }) => (
              <div key={title} className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center shrink-0`}>
                  <Icon sx={{ fontSize: 20 }} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{title}</p>
                  <p className="text-xs text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-green-600 text-sm font-semibold uppercase tracking-wider mb-1">Explorer</p>
              <h2 className="text-3xl font-black text-gray-900">Catégories populaires</h2>
            </div>
            <Link to="/products" className="text-sm font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">
              Voir toutes <ArrowForwardIcon sx={{ fontSize: 16 }} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {mockCategories.map(cat => (
              <CategoryCard key={cat.slug} category={cat} onClick={() => navigate(`/products?category=${cat.slug}`)} />
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-green-600 text-sm font-semibold uppercase tracking-wider mb-1">Tendances</p>
              <h2 className="text-3xl font-black text-gray-900">Meilleures ventes</h2>
            </div>
            <Link to="/products" className="text-sm font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">
              Voir tout <ArrowForwardIcon sx={{ fontSize: 16 }} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative bg-gradient-to-r from-green-600 to-green-500 rounded-3xl overflow-hidden p-8 md:p-12">
            <div className="relative z-10 max-w-lg">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-3">Livraison rapide partout au Maroc</h2>
              <p className="text-green-100 text-base mb-6">Commandez aujourd'hui, recevez demain !</p>
              <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-green-700 font-bold rounded-2xl hover:bg-green-50 transition-colors">
                En savoir plus <ArrowForwardIcon sx={{ fontSize: 16 }} />
              </Link>
            </div>
            <div className="absolute right-8 bottom-0 text-[120px] opacity-20 select-none">🛵</div>
            <div className="absolute top-6 right-6 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-black text-gray-900 mb-3">Ils nous font confiance</h2>
          <p className="text-gray-500 mb-12">Plus de 50 000 clients satisfaits au Maroc</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { stars: 5, text: 'Service impeccable, produits authentiques livrés rapidement !', name: 'Sara B.', loc: 'Casablanca' },
              { stars: 5, text: 'Meilleure pharmacie en ligne au Maroc. Prix compétitifs.', name: 'Ahmed K.', loc: 'Rabat' },
              { stars: 5, text: 'Très satisfaite de mes commandes. Je recommande !', name: 'Fatima Z.', loc: 'Marrakech' },
            ].map((r, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-card p-6 text-left">
                <div className="flex gap-1 mb-3">
                  {[...Array(r.stars)].map((_, j) => <StarIcon key={j} sx={{ fontSize: 16 }} className="text-yellow-400" />)}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">"{r.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold text-sm">{r.name[0]}</div>
                  <div><p className="text-sm font-semibold text-gray-900">{r.name}</p><p className="text-xs text-gray-400">{r.loc}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
