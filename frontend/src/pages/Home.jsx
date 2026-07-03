import { useMemo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import StarIcon from '@mui/icons-material/Star';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import ProductCard from '../components/ProductCard';
import ProductCarousel from '../components/ProductCarousel';
import PromoHeader from '../components/PromoHeader';
import { useProducts } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';
import { getDisplayPricing } from '../lib/pricing';
import { categoryPath, sectionPath } from '../data/taxonomy';
import api from '../lib/api';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

const benefits = [
  { Icon: LocalShippingIcon, title: 'Livraison rapide', desc: '24-48h partout au Maroc' },
  { Icon: VerifiedUserIcon, title: 'Produits certifiés', desc: 'Authenticité garantie' },
  { Icon: SupportAgentIcon, title: 'Conseil client', desc: 'Support disponible 7j/7' },
  { Icon: ShieldOutlinedIcon, title: 'Paiement sécurisé', desc: 'Achat protégé' },
];

const brandLogos = {
  CeraVe: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/CeraVe_logo.png/500px-CeraVe_logo.png',
  'La Roche-Posay': 'https://commons.wikimedia.org/wiki/Special:FilePath/La_Roche-Posay_logo.svg',
  Bioderma: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bioderma_logo.svg',
  'The Ordinary': 'https://commons.wikimedia.org/wiki/Special:FilePath/The_Ordinary_logo.svg',
  'Yves Rocher': 'https://commons.wikimedia.org/wiki/Special:FilePath/Yves_Rocher_logo.svg',
  Eucerin: 'https://commons.wikimedia.org/wiki/Special:FilePath/Eucerin_logo.svg',
  Mixa: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mixa_logo.svg',
  Nivea: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nivea_logo.svg',
};

const trustedBrands = [
  'La Roche-Posay',
  'Bioderma',
  'CeraVe',
  'The Ordinary',
  'Yves Rocher',
  'Eucerin',
  'Mixa',
  'Nivea',
];

const promoBanners = [
  {
    id: 'welcome-delivery',
    eyebrow: 'Offre de bienvenue',
    title: 'LIVRAISON OFFERTE DÈS 200 MAD',
    description: 'Vos essentiels de parapharmacie livrés rapidement, avec une sélection experte de soins authentiques.',
    cta: 'Acheter maintenant',
    to: '/products',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1600&q=85',
    gradient: 'from-white via-white/88 to-[#f5efff]/70',
    badge: 'Livraison rapide 24-48h',
  },
  {
    id: 'summer-spf',
    eyebrow: 'Bioderma - La Roche-Posay',
    title: 'PROMO ÉTÉ : -20% SUR LES ÉCRANS SOLAIRES',
    description: 'Protections SPF haute tolérance pour le visage et le corps, sélectionnées pour les peaux sensibles.',
    cta: 'En profiter',
    to: '/products?category=soins-et-beaute&subCategory=protection-solaire',
    image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?auto=format&fit=crop&w=1600&q=85',
    gradient: 'from-white via-[#fff8e7]/90 to-[#f4edff]/65',
    badge: '-20% sélection solaire',
  },
  {
    id: 'wellness-routine',
    eyebrow: 'Soins famille',
    title: 'VOTRE ROUTINE BIEN-ÊTRE',
    description: 'Des soins adaptés pour toute la famille : visage, cheveux, bébé, hygiène et compléments essentiels.',
    cta: 'Découvrir',
    to: '/products?category=soins-et-beaute',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1600&q=85',
    gradient: 'from-white via-[#f7f2ff]/90 to-[#fff7df]/70',
    badge: 'Routine complète',
  },
];

const fallbackCategoryImage = 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&h=1350&q=85';

const fallbackPopularCategories = [
  {
    name: 'Soins & Beauté',
    to: sectionPath('soins-et-beaute', 'visage'),
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&h=1350&q=85',
    imageAlt: 'Routine soins visage, masque et produits beauté sur fond pastel doux',
  },
  {
    name: 'Corps',
    to: sectionPath('soins-et-beaute', 'corps'),
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&h=1350&q=85',
    imageAlt: 'Soin du corps minimaliste, texture lumineuse et élégante',
  },
  {
    name: 'Hygiène',
    to: categoryPath('hygiene'),
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&h=1350&q=85',
    imageAlt: 'Femme souriante, cheveux propres et ambiance fraîche lumineuse',
  },
  {
    name: 'Bébé & Maman',
    to: categoryPath('bebe-et-maman'),
    image: 'https://images.unsplash.com/photo-1546015720-b8b30df5aa27?auto=format&fit=crop&w=900&h=1350&q=85',
    imageAlt: 'Maman et bébé dans une lumière douce et pastel',
  },
  {
    name: 'Homme',
    to: categoryPath('homme'),
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&h=1350&q=85',
    imageAlt: 'Portrait lumineux d un homme moderne, bien rasé et soigné',
  },
  {
    name: 'Santé',
    to: categoryPath('sante'),
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&h=1350&q=85',
    imageAlt: 'Produits de parapharmacie et bien-être sur fond clair et élégant',
  },
];

const productSections = [
  {
    eyebrow: 'Beauté & routine',
    title: 'Soins & Beauté',
    category: 'soins-et-beaute',
    description: 'Nettoyants, solaires, soins visage et routines cheveux avec des marques expertes.',
  },
  {
    eyebrow: 'Famille',
    title: 'Bébé & Maman',
    category: 'bebe-et-maman',
    description: 'Soins doux, toilette bébé, maternité et essentiels du quotidien.',
  },
  {
    eyebrow: 'Bien-être',
    title: 'Santé',
    category: 'sante',
    description: 'Vitamines, premiers soins, immunité et matériel médical pour la maison.',
  },
  {
    eyebrow: 'Quotidien',
    title: 'Hygiène',
    category: 'hygiene',
    description: 'Hygiène corporelle, bucco-dentaire et protection pour toute la famille.',
  },
  {
    eyebrow: 'Sélection homme',
    title: 'Homme',
    category: 'homme',
    description: 'Rasage, barbe, anti-âge et soins capillaires adaptés aux routines homme.',
  },
];



function DoublePromoShowcase() {
  const [doubleBanner, setDoubleBanner] = useState(null);

  useEffect(() => {
    api.get('/promotions/double-banners')
      .then(({ data }) => {
        setDoubleBanner(data?.doubleBanner || null);
      })
      .catch((err) => {
        console.error('Error fetching double banners:', err);
      });
  }, []);

  if (!doubleBanner) return null;

  const leftBanners = doubleBanner.leftBanners || [];
  const rightBanners = doubleBanner.rightBanners || [];

  if (leftBanners.length === 0 && rightBanners.length === 0) {
    return null;
  }

  const getFinalUrl = (url) => {
    if (!url) return '';
    return url.startsWith('/')
      ? `${api.defaults.baseURL.replace('/api', '')}${url}`
      : url;
  };

  const renderCarousel = (slides, side) => {
    if (slides.length === 0) {
      return (
        <div className="w-full h-[260px] sm:h-[340px] md:h-[440px] lg:h-[500px] rounded-2xl border border-pink-100 bg-white flex items-center justify-center text-gray-400 italic text-sm">
          Aucun slide configuré pour le carousel {side === 'left' ? 'gauche' : 'droit'}
        </div>
      );
    }

    return (
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        loop={slides.length > 1}
        autoplay={slides.length > 1 ? { delay: 3500, disableOnInteraction: false } : false}
        pagination={{ clickable: true }}
        navigation={slides.length > 1}
        className="rounded-2xl overflow-hidden shadow-sm border border-pink-100 bg-white w-full h-[260px] sm:h-[340px] md:h-[440px] lg:h-[500px]"
      >
        {slides.map((slide) => {
          const finalUrl = getFinalUrl(slide.imageUrl);
          const content = (
            <div className="w-full h-full overflow-hidden">
              <img
                src={finalUrl}
                alt={`${side === 'left' ? 'Left' : 'Right'} Banner`}
                className="w-full h-full object-cover object-center hover:scale-[1.01] transition-transform duration-500"
              />
            </div>
          );

          return (
            <SwiperSlide key={slide._id || slide.imageUrl}>
              {slide.link ? (
                <Link to={slide.link} className="block w-full h-full">
                  {content}
                </Link>
              ) : (
                <div className="w-full h-full">{content}</div>
              )}
            </SwiperSlide>
          );
        })}
      </Swiper>
    );
  };

  return (
    <section className="bg-[#fff7fb] pt-4 pb-4">
      <div className="mx-auto max-w-7xl px-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        {renderCarousel(leftBanners, 'left')}
        {renderCarousel(rightBanners, 'right')}
      </div>
    </section>
  );
}

export default function Home() {
  const { products } = useProducts();
  const { user } = useAuth();
  const [popularCategories, setPopularCategories] = useState([]);

  useEffect(() => {
    let mounted = true;

    api.get('/promotions/popular-categories')
      .then(({ data }) => {
        if (!mounted) return;
        const apiCategories = Array.isArray(data?.categories) ? data.categories.slice(0, 6) : [];
        setPopularCategories(apiCategories.length ? apiCategories : fallbackPopularCategories);
      })
      .catch((err) => {
        console.error('Erreur lors du chargement des categories populaires:', err);
        if (mounted) setPopularCategories(fallbackPopularCategories);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const resolveImageUrl = (image) => {
    if (!image) return fallbackCategoryImage;
    return image.startsWith('/')
      ? `${api.defaults.baseURL.replace('/api', '')}${image}`
      : image;
  };

  const organizedProductSections = useMemo(() => (
    productSections
      .map((section) => ({
        ...section,
        products: products
          .filter((product) => product.category === section.category)
          .filter((product) => product.image || product.images?.length)
          .slice(0, 4),
      }))
      .filter((section) => section.products.length > 0)
  ), [products]);

  const beautyHighlights = organizedProductSections.find((section) => section.category === 'soins-et-beaute')?.products || [];

  return (
    <div className="min-h-screen bg-[#fff7fb]">
      <PromoHeader />
      <DoublePromoShowcase />

      <section className="border-y border-pink-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {benefits.map(({ Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-3 rounded-2xl bg-[#fff7fb] px-3 py-3 ring-1 ring-pink-100/70">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#effaf4] text-[#0f8a6a]">
                  <Icon sx={{ fontSize: 20 }} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#172033]">{title}</p>
                  <p className="text-xs text-[#6b7688]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-black uppercase tracking-[0.18em] text-[#0f8a6a]">Explorer</p>
              <h2 className="text-2xl font-black text-[#172033] sm:text-3xl">Catégories populaires</h2>
            </div>
            <Link to="/products" className="flex items-center gap-1 text-sm font-bold text-[#0f8a6a] hover:text-[#172033]">
              Voir toutes <ArrowForwardIcon sx={{ fontSize: 16 }} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
            {popularCategories.map((category) => (
              <Link
                key={category._id || category.name}
                to={category.to}
                className="group relative h-40 cursor-pointer overflow-hidden rounded-md bg-[#172033] shadow-sm ring-1 ring-pink-100 transition-shadow duration-300 hover:shadow-[0_18px_45px_rgba(23,32,51,0.16)] sm:h-48 lg:h-80"
              >
                <img
                  src={resolveImageUrl(category.image)}
                  alt={category.imageAlt || category.name}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = fallbackCategoryImage;
                  }}
                />
                <div
                  className="absolute inset-0 bg-[#172033]/10 transition-colors duration-300 group-hover:bg-[#172033]/20"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#172033]/92 via-[#172033]/40 to-[#172033]/5"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-black/25 px-3 py-3.5 backdrop-blur-md sm:py-4">
                  <p className="text-center text-xs font-black uppercase leading-tight tracking-wide text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] sm:text-sm">
                    {category.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProductCarousel />

      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-black uppercase tracking-[0.18em] text-[#0f8a6a]">Sélection</p>
              <h2 className="text-2xl font-black text-[#172033] sm:text-3xl">Produits par catégorie</h2>
            </div>
            <Link to="/products" className="flex items-center gap-1 text-sm font-bold text-[#0f8a6a] hover:text-[#172033]">
              Voir tout <ArrowForwardIcon sx={{ fontSize: 16 }} />
            </Link>
          </div>

          {organizedProductSections.map((section, index) => (
            <div key={section.category} className="space-y-6">
              {index === 2 && (
                <div className="grid gap-4 md:grid-cols-2">
                  {promoBanners.slice(1, 3).map((banner) => (
                    <Link key={banner.id} to={banner.to} className="group relative min-h-56 overflow-hidden rounded-2xl bg-[#172033] p-7 text-white shadow-[0_18px_48px_rgba(255,111,97,0.22)]">
                      <img src={banner.image} alt={banner.title} className="absolute inset-0 h-full w-full object-cover opacity-45 transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#7f294c]/94 via-[#7f294c]/60 to-transparent" />
                      <div className="relative max-w-md">
                        <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-[#ffd6e7]">{banner.eyebrow}</p>
                        <h3 className="text-2xl font-black leading-tight">{banner.title}</h3>
                        <p className="mt-3 text-sm leading-6 text-white/80">{banner.description}</p>
                        <span className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-sm font-black text-[#172033]">
                          {banner.cta}
                          <ArrowForwardIcon sx={{ fontSize: 15 }} />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-[#0f8a6a]">{section.eyebrow}</p>
                  <h3 className="text-2xl font-black text-[#172033]">{section.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#6b7688]">{section.description}</p>
                </div>
                <Link
                  to={`/products?category=${section.category}`}
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#0f8a6a] hover:text-[#172033]"
                >
                  Voir la catégorie <ArrowForwardIcon sx={{ fontSize: 16 }} />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 md:gap-4 lg:grid-cols-4">
                {section.products.map((product) => <ProductCard key={product._id} product={product} />)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[0.9fr,1.1fr]">
          <div className="dermo-surface overflow-hidden rounded-2xl p-8 text-white shadow-[0_24px_60px_rgba(15,107,85,0.22)] md:p-10">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-[#c9f6dc]">Dermo Corner</p>
            <h2 className="text-3xl font-black md:text-4xl">Des essentiels santé livrés avec soin.</h2>
            <p className="mt-4 max-w-xl text-white/80">Commandez vos produits favoris et profitez d’une expérience simple, fiable et élégante.</p>
            <Link to="/products" className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-black text-[#0f6b55] transition-colors hover:bg-[#c9f6dc]">
              Commencer <ArrowForwardIcon sx={{ fontSize: 16 }} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {beautyHighlights.map((product) => {
              const displayPricing = getDisplayPricing(product, user);
              return (
                <Link key={product._id} to={`/products/${product._id}`} className="group overflow-hidden rounded-2xl border border-pink-100 bg-[#fff7fb] shadow-sm transition-all hover:-translate-y-0.5 hover:border-green-300">
                  <div className="aspect-square overflow-hidden bg-white">
                    <img src={product.image || product.images?.[0]} alt={product.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-3">
                    <p className="line-clamp-2 text-xs font-bold leading-snug text-[#172033]">{product.name}</p>
                    <p className="mt-1 text-sm font-black text-[#0f8a6a]">{displayPricing.price?.toFixed(2)} MAD</p>
                    {displayPricing.showWholesale && <p className="mt-1 text-[10px] font-black uppercase text-green-700">{displayPricing.badge}</p>}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-black text-[#172033]">Nos marques</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {trustedBrands.map((brand) => (
              <Link
                key={brand}
                to={`/products?search=${encodeURIComponent(brand)}`}
                className="group flex min-h-[76px] items-center justify-center rounded-2xl border border-pink-100 bg-white px-5 py-5 text-center text-sm font-black uppercase tracking-[0.12em] text-[#172033] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#21a67a] hover:text-[#0f6b55] hover:shadow-md"
                aria-label={`Voir les produits ${brand}`}
              >
                <img
                  src={brandLogos[brand]}
                  alt={`${brand} logo`}
                  className="h-8 max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(event) => {
                    event.currentTarget.classList.add('hidden');
                    event.currentTarget.nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <span className="hidden line-clamp-2">{brand}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-black text-[#172033]">Ils nous font confiance</h2>
          <p className="mt-3 text-[#6b7688]">Plus de 50 000 clients satisfaits au Maroc</p>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { text: 'Service impeccable, produits authentiques livrés rapidement.', name: 'Sara B.', loc: 'Casablanca' },
              { text: 'Une boutique claire, élégante et des prix compétitifs.', name: 'Ahmed K.', loc: 'Rabat' },
              { text: 'Très satisfaite de mes commandes. Je recommande.', name: 'Fatima Z.', loc: 'Marrakech' },
            ].map((review) => (
              <div key={review.name} className="rounded-2xl border border-pink-100 bg-white p-5 text-left shadow-sm">
                <div className="mb-3 flex gap-1">
                  {[...Array(5)].map((_, index) => <StarIcon key={index} sx={{ fontSize: 16 }} className="text-[#f2b90d]" />)}
                </div>
                <p className="mb-4 text-sm leading-relaxed text-[#536176]">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#effaf4] text-sm font-black text-[#0f8a6a]">{review.name[0]}</div>
                  <div>
                    <p className="text-sm font-bold text-[#172033]">{review.name}</p>
                    <p className="text-xs text-[#8b95a5]">{review.loc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
