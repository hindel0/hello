import { Link } from 'react-router-dom';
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
    { label: 'Medicaments', href: '/products?category=medicaments' },
    { label: 'Parapharmacie', href: '/products?category=parapharmacie' },
    { label: 'Soins & Beaute', href: '/products?category=soins-beaute' },
    { label: 'Bebe & Maman', href: '/products?category=bebe-maman' },
    { label: 'Promotions', href: '/products?promo=true' },
  ],
  help: [
    { label: 'FAQ', href: '#' },
    { label: 'Livraison & retours', href: '#' },
    { label: 'Suivi de commande', href: '#' },
    { label: 'Politique de confidentialite', href: '#' },
    { label: 'Conditions generales', href: '#' },
  ],
};

const socialIcons = [FacebookIcon, InstagramIcon, TwitterIcon, YouTubeIcon];

export default function Footer() {
  return (
    <footer className="mt-24 bg-gray-950 text-white">
      <div className="luxury-surface px-4 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <h3 className="text-2xl font-bold text-white">Une parapharmacie plus elegante, plus proche</h3>
            <p className="mt-1 text-green-100">Selection exigeante, livraison rapide et conseils fiables.</p>
          </div>
          <Link
            to="/products"
            className="shrink-0 rounded-2xl bg-[#d6b24c] px-6 py-3 font-bold text-gray-950 shadow-lg shadow-black/20 transition-colors hover:bg-[#e8c962]"
          >
            Decouvrir la boutique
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
              Votre partenaire sante de confiance. Produits authentiques, livraison rapide et conseils de pharmaciens.
            </p>
            <div className="flex items-center gap-3">
              {socialIcons.map((Icon, index) => (
                <a key={index} href="#" className="group flex h-9 w-9 items-center justify-center rounded-xl bg-gray-900 transition-colors hover:bg-[#d6b24c]">
                  <Icon sx={{ fontSize: 16 }} className="text-gray-400 group-hover:text-gray-950" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">Boutique</h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-gray-400 transition-colors hover:text-[#d6b24c]">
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
                  <a href={link.href} className="text-sm text-gray-400 transition-colors hover:text-[#d6b24c]">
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
                <LocationOnIcon sx={{ fontSize: 16 }} className="mt-0.5 shrink-0 text-[#d6b24c]" />
                <span className="text-sm text-gray-400">123 Avenue Hassan II, Casablanca, Maroc</span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon sx={{ fontSize: 16 }} className="shrink-0 text-[#d6b24c]" />
                <span className="text-sm text-gray-400">+212 5XX-XXXXXX</span>
              </li>
              <li className="flex items-center gap-3">
                <MailIcon sx={{ fontSize: 16 }} className="shrink-0 text-[#d6b24c]" />
                <span className="text-sm text-gray-400">contact@goldpharma.ma</span>
              </li>
            </ul>
            <div className="mt-6 rounded-2xl border border-gray-800 bg-gray-900 p-4">
              <p className="mb-2 text-xs text-gray-500">Newsletter</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Votre email" className="flex-1 rounded-xl border border-gray-700 bg-gray-950 px-3 py-2.5 text-xs text-white focus:border-[#d6b24c] focus:outline-none" />
                <button className="rounded-xl bg-[#d6b24c] px-3 py-2.5 text-xs font-semibold text-gray-950 transition-colors hover:bg-[#e8c962]">OK</button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-8 sm:flex-row">
          <p className="text-sm text-gray-500">© 2026 GoldPharma. Tous droits reserves.</p>
          <p className="flex items-center gap-1 text-sm text-gray-600">
            Fait avec <FavoriteIcon sx={{ fontSize: 14 }} className="text-red-500" /> au Maroc
          </p>
        </div>
      </div>
    </footer>
  );
}
