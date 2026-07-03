import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import SpaIcon from '@mui/icons-material/Spa';
import ChildCareIcon from '@mui/icons-material/ChildCare';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import CleanHandsIcon from '@mui/icons-material/CleanHands';
import ManIcon from '@mui/icons-material/Man';
import { categoryPath, itemPath, menuCategories, sectionPath } from '../data/taxonomy';

const iconByCategory = {
  'soins-et-beaute': SpaIcon,
  'bebe-et-maman': ChildCareIcon,
  sante: HealthAndSafetyIcon,
  hygiene: CleanHandsIcon,
  homme: ManIcon,
};

function NavigationLink({ to, className, children, onClick }) {
  const navigate = useNavigate();

  const handleClick = (event) => {
    event.preventDefault();
    if (onClick) onClick(event);
    navigate(to);
  };

  return (
    <Link to={to} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}

function MenuPanel({ category, onItemClick }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-2xl shadow-rose-200/30">
      <div className="grid grid-cols-3 divide-x divide-pink-50">
        {category.sections.map((section) => (
          <div key={section.slug} className="p-5">
            <NavigationLink
              to={sectionPath(category.slug, section.slug)}
              onClick={onItemClick}
              className="mb-3 flex items-center justify-between rounded-xl px-3 py-2 text-sm font-black text-gray-950 transition-colors hover:bg-pink-50 hover:text-green-800"
            >
              {section.label}
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff6f61]" />
            </NavigationLink>

            <div className="grid gap-1.5">
              {section.items.map((item) => (
                <NavigationLink
                  key={item.slug}
                  to={itemPath(category.slug, item.slug)}
                  onClick={onItemClick}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-green-50 hover:text-green-800"
                >
                  {item.label}
                </NavigationLink>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MobileMegaMenu() {
  return (
    <div className="grid grid-cols-1 gap-2">
      {menuCategories.map((category) => {
        const Icon = iconByCategory[category.slug];

        return (
          <div key={category.slug} className="rounded-2xl bg-white p-2 ring-1 ring-pink-100">
            <NavigationLink
              to={categoryPath(category.slug)}
              className="flex items-center justify-between rounded-xl px-2 py-2 text-sm font-bold text-gray-800 transition-colors hover:bg-pink-50 hover:text-green-800"
            >
              <span className="flex min-w-0 items-center gap-2">
                <Icon sx={{ fontSize: 17 }} className="text-[#c44473]" />
                <span className="truncate">{category.label}</span>
              </span>
              <KeyboardArrowDownIcon sx={{ fontSize: 16 }} className="text-gray-400" />
            </NavigationLink>

            <div className="mt-2 grid gap-2">
              {category.sections.map((section) => (
                <div key={section.slug} className="rounded-xl bg-pink-50/70 p-2">
                  <NavigationLink
                    to={sectionPath(category.slug, section.slug)}
                    className="block rounded-md px-2 py-1.5 text-xs font-black uppercase tracking-wide text-gray-900 transition-colors hover:bg-green-50 hover:text-green-800"
                  >
                    {section.label}
                  </NavigationLink>
                  <div className="mt-1 grid grid-cols-2 gap-1">
                    {section.items.map((item) => (
                      <NavigationLink
                        key={item.slug}
                        to={itemPath(category.slug, item.slug)}
                        className="min-w-0 rounded-md px-2 py-1.5 text-xs font-semibold leading-snug text-gray-600 transition-colors hover:bg-green-50 hover:text-green-800"
                      >
                        {item.label}
                      </NavigationLink>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function MegaMenu({ mobile = false }) {
  const [activeCategory, setActiveCategory] = useState(null);
  const location = useLocation();

  useEffect(() => {
    setActiveCategory(null);
  }, [location]);

  if (mobile) return <MobileMegaMenu />;

  return (
    <nav className="relative hidden h-11 items-center gap-1 border-t border-pink-100 md:flex">
      {menuCategories.map((category) => {
        const Icon = iconByCategory[category.slug];

        return (
          <div
            key={category.slug}
            className="h-full"
            onMouseEnter={() => setActiveCategory(category.slug)}
            onMouseLeave={() => setActiveCategory(null)}
          >
            <NavigationLink
              to={categoryPath(category.slug)}
              className="flex h-full items-center gap-1.5 rounded-xl px-4 text-sm font-semibold text-gray-600 transition-colors hover:bg-white hover:text-gray-950"
            >
              <Icon sx={{ fontSize: 16 }} className="text-[#c44473]" />
              {category.label}
              <KeyboardArrowDownIcon
                sx={{ fontSize: 15 }}
                className={`transition-transform ${activeCategory === category.slug ? 'rotate-180' : ''}`}
              />
            </NavigationLink>

            <div
              className={`absolute left-1/2 top-full z-50 w-[min(980px,calc(100vw-2rem))] -translate-x-1/2 pt-3 transition-all duration-200 ${
                activeCategory === category.slug
                  ? 'visible opacity-100 translate-y-0'
                  : 'invisible opacity-0 translate-y-1'
              }`}
            >
              <MenuPanel category={category} onItemClick={() => setActiveCategory(null)} />
            </div>
          </div>
        );
      })}

      <NavigationLink to="/products?promo=true" className="ml-auto flex h-full items-center px-4 text-sm font-bold text-[#ff6f61] transition-colors hover:text-gray-950">
        Promotions
      </NavigationLink>
    </nav>
  );
}
