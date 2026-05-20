import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import StarIcon from '@mui/icons-material/Star';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import { useProducts } from '../context/ProductContext';

const benefits = [
  { Icon: LocalShippingIcon, title: 'Livraison rapide', desc: '24-48h partout au Maroc' },
  { Icon: VerifiedUserIcon, title: 'Produits certifies', desc: 'Authenticite garantie' },
  { Icon: SupportAgentIcon, title: 'Conseil client', desc: 'Support disponible 7j/7' },
  { Icon: ShieldOutlinedIcon, title: 'Paiement securise', desc: 'Achat protege' },
];

const promoBanners = [
  {
    id: 'welcome-delivery',
    eyebrow: 'Offre de bienvenue',
    title: 'LIVRAISON OFFERTE DÈS 200 MAD',
    description: 'Vos essentiels de parapharmacie livres rapidement, avec une selection experte de soins authentiques.',
    cta: 'Acheter maintenant',
    to: '/products',
    image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=1600&q=85',
    gradient: 'from-white via-white/88 to-[#f5efff]/70',
    badge: 'Livraison rapide 24-48h',
  },
  {
    id: 'summer-spf',
    eyebrow: 'Bioderma - La Roche-Posay',
    title: 'PROMO ÉTÉ : -20% SUR LES ÉCRANS SOLAIRES',
    description: 'Protections SPF haute tolerance pour le visage et le corps, selectionnees pour les peaux sensibles.',
    cta: 'En profiter',
    to: '/products?category=soins-et-beaute&subCategory=protection-solaire',
    image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?auto=format&fit=crop&w=1600&q=85',
    gradient: 'from-white via-[#fff8e7]/90 to-[#f4edff]/65',
    badge: '-20% selection solaire',
  },
  {
    id: 'wellness-routine',
    eyebrow: 'Soins famille',
    title: 'VOTRE ROUTINE BIEN-ÊTRE',
    description: 'Des soins adaptes pour toute la famille : visage, cheveux, bebe, hygiene et complements essentiels.',
    cta: 'Découvrir',
    to: '/products?category=soins-et-beaute',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1600&q=85',
    gradient: 'from-white via-[#f7f2ff]/90 to-[#fff7df]/70',
    badge: 'Routine complete',
  },
];

const mockCategories = [
  { name: 'Soins & Beaute', slug: 'soins-et-beaute', count: 10 },
  { name: 'Bebe & Maman', slug: 'bebe-et-maman', count: 8 },
  { name: 'Sante', slug: 'sante', count: 8 },
  { name: 'Hygiene', slug: 'hygiene', count: 8 },
  { name: 'Homme', slug: 'homme', count: 8 },
];

const productSections = [
  {
    eyebrow: 'Beaute & routine',
    title: 'Soins & Beaute',
    category: 'soins-et-beaute',
    description: 'Nettoyants, solaires, soins visage et routines cheveux avec des marques expertes.',
  },
  {
    eyebrow: 'Famille',
    title: 'Bebe & Maman',
    category: 'bebe-et-maman',
    description: 'Soins doux, toilette bebe, maternite et essentiels du quotidien.',
  },
  {
    eyebrow: 'Bien-etre',
    title: 'Sante',
    category: 'sante',
    description: 'Vitamines, premiers soins, immunite et materiel medical pour la maison.',
  },
  {
    eyebrow: 'Quotidien',
    title: 'Hygiene',
    category: 'hygiene',
    description: 'Hygiene corporelle, bucco-dentaire et protection pour toute la famille.',
  },
  {
    eyebrow: 'Selection homme',
    title: 'Homme',
    category: 'homme',
    description: 'Rasage, barbe, anti-age et soins capillaires adaptes aux routines homme.',
  },
];

function PromoCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToSlide = (index) => setCurrentSlide(index);
  const goToPrevious = () => setCurrentSlide((current) => (current === 0 ? promoBanners.length - 1 : current - 1));
  const goToNext = () => setCurrentSlide((current) => (current + 1) % promoBanners.length);

  useEffect(() => {
    if (isPaused) return undefined;

    const autoplay = window.setInterval(goToNext, 4500);
    return () => window.clearInterval(autoplay);
  }, [isPaused]);

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-white via-[#faf7ff] to-[#f6f2ea]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d6b24c]/70 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#e8ddf8] bg-white shadow-2xl shadow-[#5b3f8c]/10">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {promoBanners.map((banner) => (
              <article key={banner.id} className={`relative min-w-full bg-gradient-to-r ${banner.gradient}`}>
                <div className="grid min-h-[500px] grid-cols-1 items-center gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[0.95fr,1.05fr] lg:px-14 lg:py-12">
                  <div className="relative z-10 max-w-2xl">
                    <span className="mb-5 inline-flex w-fit items-center rounded-full border border-[#d6b24c]/40 bg-white/80 px-4 py-2 text-xs font-black uppercase text-[#8a6b00] shadow-sm">
                      {banner.eyebrow}
                    </span>
                    <h1 className="text-3xl font-black leading-tight text-[#2b2340] sm:text-5xl lg:text-6xl">
                      {banner.title}
                    </h1>
                    <p className="mt-5 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
                      {banner.description}
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <Link
                        to={banner.to}
                        className="inline-flex items-center gap-2 rounded-2xl bg-[#d6b24c] px-5 py-3 text-sm font-black text-gray-950 shadow-lg shadow-[#d6b24c]/25 transition-all hover:-translate-y-0.5 hover:bg-[#e7c35c] sm:px-6 sm:py-3.5"
                      >
                        {banner.cta}
                        <ArrowForwardIcon sx={{ fontSize: 16 }} />
                      </Link>
                      <span className="rounded-2xl border border-[#e6d7ff] bg-white/75 px-4 py-3 text-sm font-bold text-[#6b4e98]">
                        {banner.badge}
                      </span>
                    </div>
                  </div>

                  <div className="relative h-[280px] overflow-hidden rounded-[1.75rem] border border-white bg-[#f5f1fb] shadow-2xl shadow-[#6b4e98]/14 sm:h-[360px] lg:h-[420px]">
                    <img
                      src={banner.image}
                      alt={banner.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2b2340]/18 via-transparent to-white/10" />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={goToPrevious}
            aria-label="Banniere precedente"
            className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#e6d7ff] bg-white/85 text-[#6b4e98] shadow-lg shadow-[#6b4e98]/10 backdrop-blur transition-all hover:bg-[#d6b24c] hover:text-gray-950 sm:left-5"
          >
            <ChevronLeftIcon sx={{ fontSize: 26 }} />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Banniere suivante"
            className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#e6d7ff] bg-white/85 text-[#6b4e98] shadow-lg shadow-[#6b4e98]/10 backdrop-blur transition-all hover:bg-[#d6b24c] hover:text-gray-950 sm:right-5"
          >
            <ChevronRightIcon sx={{ fontSize: 26 }} />
          </button>

          <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#e6d7ff] bg-white/85 px-3 py-2 shadow-lg shadow-[#6b4e98]/10 backdrop-blur">
            {promoBanners.map((banner, index) => (
              <button
                key={banner.id}
                type="button"
                aria-label={`Afficher la banniere ${index + 1}`}
                onClick={() => goToSlide(index)}
                className={`h-2.5 rounded-full transition-all ${currentSlide === index ? 'w-8 bg-[#d6b24c]' : 'w-2.5 bg-[#cdbde8] hover:bg-[#6b4e98]'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const { products } = useProducts();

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

  return (
    <div className="min-h-screen">
      <PromoCarousel />

      <section className="border-y border-[#eadfbd] bg-[#fffdfa]/80">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {benefits.map(({ Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-950 text-[#d6b24c] ring-1 ring-[#d6b24c]/25">
                  <Icon sx={{ fontSize: 20 }} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-950">{title}</p>
                  <p className="text-xs text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-18 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.22em] text-[#9a7400]">Explorer</p>
              <h2 className="text-3xl font-black text-gray-950">Categories populaires</h2>
              <div className="mt-4 h-px w-24 gold-rule" />
            </div>
            <Link to="/products" className="flex items-center gap-1 text-sm font-semibold text-green-800 hover:text-gray-950">
              Voir toutes <ArrowForwardIcon sx={{ fontSize: 16 }} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {mockCategories.map((category) => (
              <CategoryCard key={category.slug} category={category} onClick={() => navigate(`/products?category=${category.slug}`)} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fffdfa]/75 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.22em] text-[#9a7400]">Selection</p>
              <h2 className="text-3xl font-black text-gray-950">Produits par categorie</h2>
              <div className="mt-4 h-px w-24 gold-rule" />
            </div>
            <Link to="/products" className="flex items-center gap-1 text-sm font-semibold text-green-800 hover:text-gray-950">
              Voir tout <ArrowForwardIcon sx={{ fontSize: 16 }} />
            </Link>
          </div>

          {organizedProductSections.map((section) => (
            <div key={section.category}>
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="mb-2 text-xs font-black uppercase tracking-[0.22em] text-[#9a7400]">{section.eyebrow}</p>
                  <h3 className="text-2xl font-black text-gray-950">{section.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">{section.description}</p>
                </div>
                <Link
                  to={`/products?category=${section.category}`}
                  className="inline-flex items-center gap-1 text-sm font-bold text-green-800 hover:text-gray-950"
                >
                  Voir la categorie <ArrowForwardIcon sx={{ fontSize: 16 }} />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                {section.products.map((product) => <ProductCard key={product._id} product={product} />)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] luxury-surface luxury-border p-8 shadow-2xl shadow-gray-950/15 md:p-12">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-[#d6b24c]">Service premium</p>
            <h2 className="text-3xl font-black text-white md:text-4xl">Des essentiels sante livres avec soin.</h2>
            <p className="mt-4 max-w-xl text-green-50">Commandez vos produits favoris et profitez d'une experience simple, fiable et elegante.</p>
            <Link to="/products" className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-[#d6b24c] px-6 py-3 font-bold text-gray-950 transition-colors hover:bg-[#e8c962]">
              Commencer <ArrowForwardIcon sx={{ fontSize: 16 }} />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-black text-gray-950">Ils nous font confiance</h2>
          <p className="mt-3 text-gray-500">Plus de 50 000 clients satisfaits au Maroc</p>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { text: 'Service impeccable, produits authentiques livres rapidement.', name: 'Sara B.', loc: 'Casablanca' },
              { text: 'Une boutique claire, elegante et des prix competitifs.', name: 'Ahmed K.', loc: 'Rabat' },
              { text: 'Tres satisfaite de mes commandes. Je recommande.', name: 'Fatima Z.', loc: 'Marrakech' },
            ].map((review) => (
              <div key={review.name} className="premium-panel rounded-2xl p-6 text-left">
                <div className="mb-3 flex gap-1">
                  {[...Array(5)].map((_, index) => <StarIcon key={index} sx={{ fontSize: 16 }} className="text-[#d6b24c]" />)}
                </div>
                <p className="mb-4 text-sm leading-relaxed text-gray-700">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-950 text-sm font-bold text-white">{review.name[0]}</div>
                  <div>
                    <p className="text-sm font-semibold text-gray-950">{review.name}</p>
                    <p className="text-xs text-gray-400">{review.loc}</p>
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
