import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center">
      {/* Visual */}
      <div className="relative mb-8">
        <div className="text-[120px] md:text-[160px] font-black text-gray-100 select-none leading-none">
          404
        </div>
        <div className="absolute inset-0 flex items-center justify-center text-6xl">
          💊
        </div>
      </div>

      {/* Content */}
      <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-3">
        Page introuvable
      </h1>
      <p className="text-gray-500 max-w-md mb-8 text-base leading-relaxed">
        Oops ! La page que vous recherchez n'existe pas ou a été déplacée.
        Retournez à l'accueil pour continuer vos achats.
      </p>

      {/* Actions */}
      <div className="flex flex-wrap gap-4 justify-center">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-green-200 hover:-translate-y-0.5"
        >
          <HomeIcon sx={{ fontSize: 18 }} /> Retour à l'accueil
        </Link>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3.5 bg-white border border-gray-200 text-gray-700 font-semibold rounded-2xl hover:border-green-300 hover:text-green-700 transition-all shadow-sm"
        >
          Nos produits <ArrowForwardIcon sx={{ fontSize: 16 }} />
        </Link>
      </div>

      {/* Quick links */}
      <div className="mt-12 flex flex-wrap gap-3 justify-center">
        {[
          { label: 'Médicaments', href: '/products?category=medicaments' },
          { label: 'Parapharmacie', href: '/products?category=parapharmacie' },
          { label: 'Soins & Beauté', href: '/products?category=soins-beaute' },
          { label: 'Vitamines', href: '/products?category=vitamines' },
        ].map(link => (
          <Link
            key={link.label}
            to={link.href}
            className="px-4 py-2 text-sm font-medium text-green-700 bg-green-50 hover:bg-green-100 rounded-xl transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
