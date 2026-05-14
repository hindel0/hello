import React from 'react';
import { Link } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import YouTubeIcon from '@mui/icons-material/YouTube';
import MailIcon from '@mui/icons-material/Mail';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FavoriteIcon from '@mui/icons-material/Favorite';

const footerLinks = {
  shop: [
    { label: 'Tous les produits', href: '/products' },
    { label: 'Médicaments', href: '/products?category=medicaments' },
    { label: 'Parapharmacie', href: '/products?category=parapharmacie' },
    { label: 'Soins & Beauté', href: '/products?category=soins-beaute' },
    { label: 'Bébé & Maman', href: '/products?category=bebe-maman' },
    { label: 'Promotions', href: '/products?promo=true' },
  ],
  help: [
    { label: 'FAQ', href: '#' },
    { label: 'Livraison & Retours', href: '#' },
    { label: 'Suivi de commande', href: '#' },
    { label: 'Politique de confidentialité', href: '#' },
    { label: 'Conditions générales', href: '#' },
  ],
};

const socialIcons = [FacebookIcon, InstagramIcon, TwitterIcon, YouTubeIcon];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white mt-24">
      {/* CTA Strip */}
      <div className="bg-gradient-to-r from-green-600 to-green-500 py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white">Livraison rapide partout au Maroc</h3>
            <p className="text-green-100 mt-1">Commandez aujourd'hui, recevez demain !</p>
          </div>
          <Link to="/products"
            className="px-6 py-3 bg-white text-green-700 font-bold rounded-2xl hover:bg-green-50 transition-colors shadow-lg shadow-green-800/20 shrink-0">
            En savoir plus →
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                <AddIcon sx={{ fontSize: 20, color: 'white', fontWeight: 900 }} />
              </div>
              <span className="font-black text-xl"><span className="text-white">Para</span><span className="text-green-400">Pharmacie</span></span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Votre partenaire santé de confiance. Produits authentiques, livraison rapide et conseils de pharmaciens.
            </p>
            <div className="flex items-center gap-3">
              {socialIcons.map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-gray-800 hover:bg-green-600 rounded-xl flex items-center justify-center transition-colors group">
                  <Icon sx={{ fontSize: 16 }} className="text-gray-400 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-semibold text-white mb-5 text-sm tracking-wider uppercase">Boutique</h4>
            <ul className="space-y-3">
              {footerLinks.shop.map(link => (
                <li key={link.label}>
                  <Link to={link.href} className="text-gray-400 hover:text-green-400 text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-semibold text-white mb-5 text-sm tracking-wider uppercase">Aide</h4>
            <ul className="space-y-3">
              {footerLinks.help.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="text-gray-400 hover:text-green-400 text-sm transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-5 text-sm tracking-wider uppercase">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <LocationOnIcon sx={{ fontSize: 16 }} className="text-green-500 mt-0.5 shrink-0" />
                <span className="text-gray-400 text-sm">123 Avenue Hassan II, Casablanca, Maroc</span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon sx={{ fontSize: 16 }} className="text-green-500 shrink-0" />
                <span className="text-gray-400 text-sm">+212 5XX-XXXXXX</span>
              </li>
              <li className="flex items-center gap-3">
                <MailIcon sx={{ fontSize: 16 }} className="text-green-500 shrink-0" />
                <span className="text-gray-400 text-sm">contact@parapharmacie.ma</span>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-gray-900 rounded-2xl border border-gray-800">
              <p className="text-xs text-gray-500 mb-2">Newsletter</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Votre email" className="flex-1 bg-gray-800 text-white text-xs px-3 py-2.5 rounded-xl border border-gray-700 focus:outline-none focus:border-green-500" />
                <button className="px-3 py-2.5 bg-green-600 hover:bg-green-500 text-white text-xs font-semibold rounded-xl transition-colors">OK</button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© 2024 ParaPharmacie. Tous droits réservés.</p>
          <p className="text-gray-600 text-sm flex items-center gap-1">
            Fait avec <FavoriteIcon sx={{ fontSize: 14 }} className="text-red-500" /> au Maroc
          </p>
        </div>
      </div>
    </footer>
  );
}
