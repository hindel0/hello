import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../lib/api';
import ProductCard from './ProductCard';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';

const ProductCarousel = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    api.get('/products/featured')
      .then(({ data }) => {
        setFeaturedProducts(Array.isArray(data?.products) ? data.products : []);
      })
      .catch((err) => {
        console.error('Error fetching featured carousel products:', err);
        setFeaturedProducts([]);
      });
  }, []);

  const displayProducts = [
    {
      id: 'promo-1',
      type: 'promo-split',
      title: 'Rutina Dermatologica',
      subtitle: 'Pack solaire haute protection pour peaux sensibles',
      badgeText: 'PACK PROMO -50%',
      bgColor: 'bg-emerald-600',
      image: 'https://novapara.ma/cdn/shop/files/LRP-8-nova-para-pharmacie-maroc-prix-livraison.webp?v=1761835906',
    },
    ...featuredProducts.filter(p => p.isActive !== false)
  ];

  return (
    <section className="product-carousel relative bg-[#fff7fb] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-700">
              Dermo Corner
            </p>
            <h2 className="mt-2 text-2xl font-black text-[#172033] sm:text-3xl">
              Selection parapharmacie
            </h2>
          </div>
        </div>

        <button type="button" className="carousel-prev product-carousel-prev" aria-label="Previous product">
          &lsaquo;
        </button>
        <button type="button" className="carousel-next product-carousel-next" aria-label="Next product">
          &rsaquo;
        </button>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={18}
          loop
          autoplay={{ delay: 3600, disableOnInteraction: false }}
          pagination={false}
          navigation={{
            prevEl: '.product-carousel-prev',
            nextEl: '.product-carousel-next',
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3.35 },
            1280: { slidesPerView: 3.85 },
          }}
          className="pb-12"
        >
          {displayProducts.map((product) => (
            <SwiperSlide key={product._id || product.id} className="h-auto">
              {product.type === 'promo-split' ? (
                <Link to="/products?promo=true" className="flex h-full min-h-[360px] overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm cursor-pointer group">
                  <div className={`flex w-1/2 flex-col justify-between p-5 text-white ${product.bgColor}`}>
                    <div>
                      <span className="inline-flex rounded-full bg-[#ff6f61] px-3 py-1 text-[11px] font-black uppercase">
                        {product.badgeText}
                      </span>
                      <h3 className="mt-5 text-2xl font-black leading-tight">
                        {product.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-white/85">
                        {product.subtitle}
                      </p>
                    </div>

                    <span className="mt-6 inline-flex w-fit rounded-full bg-white px-4 py-2.5 text-sm font-black text-emerald-700 transition group-hover:bg-emerald-50">
                      Découvrir l'offre
                    </span>
                  </div>

                  <div className="flex w-1/2 items-center justify-center bg-white p-4">
                    <img
                      src={product.image}
                      className="w-full h-48 object-contain transition-transform duration-300 group-hover:scale-105"
                      alt={product.name || product.title}
                    />
                  </div>
                </Link>
              ) : (
                <ProductCard product={product} />
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style>{`
        .product-carousel .carousel-prev,
        .product-carousel .carousel-next {
          position: absolute;
          top: 50%;
          z-index: 20;
          width: 44px;
          height: 44px;
          border-radius: 9999px;
          background: white;
          color: #172033;
          box-shadow: 0 16px 40px rgba(196, 68, 115, 0.18);
          font-size: 30px;
          line-height: 1;
          display: grid;
          place-items: center;
          transition: transform 180ms ease, background 180ms ease, color 180ms ease;
        }

        .product-carousel .carousel-prev {
          left: 10px;
        }

        .product-carousel .carousel-next {
          right: 10px;
        }

        .product-carousel .carousel-prev:hover,
        .product-carousel .carousel-next:hover {
          background: #ff6f61;
          color: white;
          transform: translateY(-2px);
        }

        .product-carousel .swiper-pagination,
        .product-carousel .swiper-pagination-bullets,
        .product-carousel .swiper-pagination-bullet,
        .product-carousel .swiper-horizontal > .swiper-pagination-bullets,
        .product-carousel .swiper-pagination-horizontal {
          display: none !important;
          visibility: hidden !important;
          opacity: 0 !important;
          pointer-events: none !important;
          height: 0 !important;
          min-height: 0 !important;
          margin: 0 !important;
          padding: 0 !important;
        }

        @media (max-width: 640px) {
          .product-carousel .carousel-prev,
          .product-carousel .carousel-next {
            display: none;
          }
        }
      `}</style>
    </section>
  );
};

export default ProductCarousel;
