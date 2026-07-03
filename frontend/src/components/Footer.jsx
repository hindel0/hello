import { Link } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import YouTubeIcon from '@mui/icons-material/YouTube';
import MailIcon from '@mui/icons-material/Mail';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FavoriteIcon from '@mui/icons-material/Favorite';
import BrandLogo from './BrandLogo';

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
    { label: 'Livraison & retours', href: '#' },
    { label: 'Suivi de commande', href: '#' },
    { label: 'Politique de confidentialité', href: '#' },
    { label: 'Conditions générales', href: '#' },
  ],
};

const socialIcons = [FacebookIcon, InstagramIcon, TwitterIcon, YouTubeIcon];

export default function Footer() {
  const { settings } = useSettings();

  return (
    <footer className="mt-24 bg-[#15231f] text-white">
      <div className="luxury-surface px-4 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <h3 className="text-2xl font-bold text-white">Une parapharmacie plus élégante, plus proche</h3>
            <p className="mt-1 text-green-100">Sélection exigeante, livraison rapide et conseils fiables.</p>
          </div>
          <Link
            to="/products"
            className="shrink-0 rounded-2xl bg-white px-6 py-3 font-bold text-[#c44473] shadow-lg shadow-black/10 transition-colors hover:bg-[#fff0f6]"
          >
            Découvrir la boutique
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="mb-5 flex items-center gap-2">
              <BrandLogo light />
            </Link>
            <p className="mb-6 text-sm leading-relaxed text-gray-400">
              Votre partenaire santé de confiance. Produits authentiques, livraison rapide et conseils de pharmaciens.
            </p>
            <div className="flex items-center gap-3">
              {socialIcons.map((Icon, index) => (
                <a key={index} href="#" className="group flex h-9 w-9 items-center justify-center rounded-2xl bg-white/8 transition-colors hover:bg-[#ff6f61]">
                  <Icon sx={{ fontSize: 16 }} className="text-gray-300 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">Boutique</h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-gray-400 transition-colors hover:text-[#ffd6e7]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">Aide</h4>
            <ul className="space-y-3">
              {footerLinks.help.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-gray-400 transition-colors hover:text-[#ffd6e7]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <LocationOnIcon sx={{ fontSize: 16 }} className="mt-0.5 shrink-0 text-[#ff6f61]" />
                <span className="text-sm text-gray-400">{settings.address || '123 Avenue Hassan II, Casablanca, Maroc'}</span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon sx={{ fontSize: 16 }} className="shrink-0 text-[#ff6f61]" />
                <span className="text-sm text-gray-400">{settings.phone || '+212 5XX-XXXXXX'}</span>
              </li>
              <li className="flex items-center gap-3">
                <MailIcon sx={{ fontSize: 16 }} className="shrink-0 text-[#ff6f61]" />
                <span className="text-sm text-gray-400">{settings.email || 'contact@goldpharma.ma'}</span>
              </li>
              {settings.healthMinistryCert && (
                <li className="text-[11px] text-gray-500 font-semibold mt-2 pt-2 border-t border-white/5 uppercase tracking-wider">
                  Min. Santé Cert: {settings.healthMinistryCert}
                </li>
              )}
            </ul>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="mb-2 text-xs text-gray-500">Newsletter</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Votre email" className="flex-1 rounded-2xl border border-white/10 bg-[#0f1916] px-3 py-2.5 text-xs text-white focus:border-[#ff6f61] focus:outline-none" />
                <button className="rounded-2xl bg-[#ff6f61] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#ef5f78]">OK</button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-8 sm:flex-row">
          <p className="text-sm text-gray-500">© 2026 {settings.name || 'GoldPara'}. Tous droits réservés.</p>
          <p className="flex items-center gap-1 text-sm text-gray-600">
            Fait avec <FavoriteIcon sx={{ fontSize: 14 }} className="text-red-500" /> au Maroc
          </p>
        </div>
      </div>
    </footer>
  );
}
