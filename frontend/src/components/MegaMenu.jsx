import { Link } from 'react-router-dom';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import SpaIcon from '@mui/icons-material/Spa';
import ChildCareIcon from '@mui/icons-material/ChildCare';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import CleanHandsIcon from '@mui/icons-material/CleanHands';
import ManIcon from '@mui/icons-material/Man';

const menuCategories = [
  {
    label: 'Soins & Beauté',
    slug: 'soins-et-beaute',
    Icon: SpaIcon,
    sections: [
      {
        label: 'Cheveux',
        slug: 'cheveux',
        items: [
          { label: 'Shampoings', slug: 'shampoings' },
          { label: 'Après-shampoings', slug: 'apres-shampoings' },
          { label: 'Masques', slug: 'masques' },
          { label: 'Soins anti-chute', slug: 'soins-anti-chute' },
          { label: 'Colorations', slug: 'colorations' },
        ],
      },
      {
        label: 'Visage',
        slug: 'visage',
        items: [
          { label: 'Nettoyants', slug: 'nettoyants' },
          { label: 'Hydratants', slug: 'hydratants' },
          { label: 'Sérums', slug: 'serums' },
          { label: 'Anti-âge', slug: 'anti-age' },
          { label: 'Protection solaire', slug: 'protection-solaire' },
        ],
      },
      {
        label: 'Corps',
        slug: 'corps',
        items: [
          { label: 'Laits', slug: 'laits' },
          { label: 'Huiles', slug: 'huiles' },
          { label: 'Gommages', slug: 'gommages' },
          { label: 'Mains et pieds', slug: 'mains-pieds' },
          { label: 'Minceur', slug: 'minceur' },
        ],
      },
    ],
  },
  {
    label: 'Bébé & Maman',
    slug: 'bebe-et-maman',
    Icon: ChildCareIcon,
    sections: [
      {
        label: 'Bébé',
        slug: 'bebe',
        items: [
          { label: 'Change bébé', slug: 'change-bebe' },
          { label: 'Toilette bébé', slug: 'toilette-bebe' },
          { label: 'Soins peau bébé', slug: 'soins-peau-bebe' },
          { label: 'Biberons et tétines', slug: 'biberons-tetines' },
          { label: 'Nutrition bébé', slug: 'nutrition-bebe' },
        ],
      },
      {
        label: 'Maman',
        slug: 'maman',
        items: [
          { label: 'Grossesse', slug: 'grossesse' },
          { label: 'Allaitement', slug: 'allaitement' },
          { label: 'Soins vergetures', slug: 'soins-vergetures' },
          { label: 'Compléments maman', slug: 'complements-maman' },
        ],
      },
      {
        label: 'Accessoires',
        slug: 'accessoires',
        items: [
          { label: 'Sécurité bébé', slug: 'securite-bebe' },
          { label: 'Repas bébé', slug: 'repas-bebe' },
          { label: 'Sommeil bébé', slug: 'sommeil-bebe' },
          { label: 'Hygiène maman', slug: 'hygiene-maman' },
        ],
      },
    ],
  },
  {
    label: 'Santé',
    slug: 'sante',
    Icon: HealthAndSafetyIcon,
    sections: [
      {
        label: 'Bien-être',
        slug: 'bien-etre',
        items: [
          { label: 'Vitamines', slug: 'vitamines' },
          { label: 'Minéraux', slug: 'mineraux' },
          { label: 'Immunité', slug: 'immunite' },
          { label: 'Sommeil et stress', slug: 'sommeil-stress' },
        ],
      },
      {
        label: 'Premiers soins',
        slug: 'premiers-soins',
        items: [
          { label: 'Pansements', slug: 'pansements' },
          { label: 'Désinfectants', slug: 'desinfectants' },
          { label: 'Douleurs musculaires', slug: 'douleurs-musculaires' },
          { label: 'Thermomètres', slug: 'thermometres' },
        ],
      },
      {
        label: 'Matériel médical',
        slug: 'materiel-medical',
        items: [
          { label: 'Tensiomètres', slug: 'tensiometres' },
          { label: 'Glycémie', slug: 'glycemie' },
          { label: 'Orthopédie', slug: 'orthopedie' },
          { label: 'Aérosols', slug: 'aerosols' },
        ],
      },
    ],
  },
  {
    label: 'Hygiène',
    slug: 'hygiene',
    Icon: CleanHandsIcon,
    sections: [
      {
        label: 'Hygiène quotidienne',
        slug: 'hygiene-quotidienne',
        items: [
          { label: 'Gels douche', slug: 'gels-douche' },
          { label: 'Savons', slug: 'savons' },
          { label: 'Déodorants', slug: 'deodorants' },
          { label: 'Hygiène intime', slug: 'hygiene-intime' },
        ],
      },
      {
        label: 'Bucco-dentaire',
        slug: 'bucco-dentaire',
        items: [
          { label: 'Dentifrices', slug: 'dentifrices' },
          { label: 'Brosses à dents', slug: 'brosses-a-dents' },
          { label: 'Bains de bouche', slug: 'bains-de-bouche' },
          { label: 'Fils dentaires', slug: 'fils-dentaires' },
        ],
      },
      {
        label: 'Protection',
        slug: 'protection',
        items: [
          { label: 'Masques', slug: 'masques-protection' },
          { label: 'Gels hydroalcooliques', slug: 'gels-hydroalcooliques' },
          { label: 'Lingettes', slug: 'lingettes' },
          { label: 'Antiseptiques', slug: 'antiseptiques' },
        ],
      },
    ],
  },
  {
    label: 'Homme',
    slug: 'homme',
    Icon: ManIcon,
    sections: [
      {
        label: 'Rasage',
        slug: 'rasage',
        items: [
          { label: 'Mousses à raser', slug: 'mousses-a-raser' },
          { label: 'Après-rasage', slug: 'apres-rasage' },
          { label: 'Rasoirs', slug: 'rasoirs' },
          { label: 'Soins barbe', slug: 'soins-barbe' },
        ],
      },
      {
        label: 'Soins homme',
        slug: 'soins-homme',
        items: [
          { label: 'Hydratants visage', slug: 'hydratants-visage-homme' },
          { label: 'Anti-âge homme', slug: 'anti-age-homme' },
          { label: 'Nettoyants visage', slug: 'nettoyants-visage-homme' },
          { label: 'Contour des yeux', slug: 'contour-yeux-homme' },
        ],
      },
      {
        label: 'Cheveux homme',
        slug: 'cheveux-homme',
        items: [
          { label: 'Shampoings homme', slug: 'shampoings-homme' },
          { label: 'Anti-chute homme', slug: 'anti-chute-homme' },
          { label: 'Coiffants', slug: 'coiffants' },
          { label: 'Antipelliculaire', slug: 'antipelliculaire' },
        ],
      },
    ],
  },
];

const productsPath = (params) => {
  const searchParams = new URLSearchParams(params);
  return `/products?${searchParams.toString()}`;
};

const categoryPath = (categorySlug) => productsPath({ category: categorySlug });
const sectionPath = (categorySlug, sectionSlug) => productsPath({
  category: categorySlug,
  subCategory: sectionSlug,
});
const itemPath = (categorySlug, itemSlug) => productsPath({
  category: categorySlug,
  subCategory: itemSlug,
});

function MenuPanel({ category }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#eadfbd] bg-white shadow-2xl shadow-gray-950/15">
      <div className="grid grid-cols-3 divide-x divide-[#f0e8d2]">
        {category.sections.map((section) => (
          <div key={section.slug} className="p-5">
            <Link
              to={sectionPath(category.slug, section.slug)}
              className="mb-3 flex items-center justify-between rounded-xl px-3 py-2 text-sm font-black text-gray-950 transition-colors hover:bg-[#fbf5e8] hover:text-green-800"
            >
              {section.label}
              <span className="h-1.5 w-1.5 rounded-full bg-[#d6b24c]" />
            </Link>

            <div className="grid gap-1.5">
              {section.items.map((item) => (
                <Link
                  key={item.slug}
                  to={itemPath(category.slug, item.slug)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-green-50 hover:text-green-800"
                >
                  {item.label}
                </Link>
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
        const Icon = category.Icon;

        return (
          <div key={category.slug} className="rounded-xl bg-[#fbf7ee] p-2 ring-1 ring-[#eadfbd]">
            <Link
              to={categoryPath(category.slug)}
              className="flex items-center justify-between rounded-lg px-2 py-2 text-sm font-bold text-gray-800 transition-colors hover:bg-white hover:text-green-800"
            >
              <span className="flex items-center gap-2">
                <Icon sx={{ fontSize: 17 }} className="text-[#9a7400]" />
                {category.label}
              </span>
              <KeyboardArrowDownIcon sx={{ fontSize: 16 }} className="text-gray-400" />
            </Link>

            <div className="mt-2 grid gap-2">
              {category.sections.map((section) => (
                <div key={section.slug} className="rounded-lg bg-white p-2">
                  <Link
                    to={sectionPath(category.slug, section.slug)}
                    className="block rounded-md px-2 py-1.5 text-xs font-black uppercase tracking-wide text-gray-900 transition-colors hover:bg-green-50 hover:text-green-800"
                  >
                    {section.label}
                  </Link>
                  <div className="mt-1 grid grid-cols-2 gap-1">
                    {section.items.map((item) => (
                      <Link
                        key={item.slug}
                        to={itemPath(category.slug, item.slug)}
                        className="rounded-md px-2 py-1.5 text-xs font-semibold text-gray-600 transition-colors hover:bg-green-50 hover:text-green-800"
                      >
                        {item.label}
                      </Link>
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
  if (mobile) return <MobileMegaMenu />;

  return (
    <nav className="relative hidden h-11 items-center gap-1 border-t border-[#f0e8d2] md:flex">
      {menuCategories.map((category) => {
        const Icon = category.Icon;

        return (
          <div key={category.slug} className="group h-full">
            <Link
              to={categoryPath(category.slug)}
              className="flex h-full items-center gap-1.5 rounded-lg px-4 text-sm font-semibold text-gray-600 transition-colors hover:bg-[#f7f1e3] hover:text-gray-950"
            >
              <Icon sx={{ fontSize: 16 }} className="text-[#9a7400]" />
              {category.label}
              <KeyboardArrowDownIcon sx={{ fontSize: 15 }} className="transition-transform group-hover:rotate-180" />
            </Link>

            <div className="invisible absolute left-1/2 top-full z-50 w-[min(980px,calc(100vw-2rem))] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <MenuPanel category={category} />
            </div>
          </div>
        );
      })}

      <Link to="/products?promo=true" className="ml-auto flex h-full items-center px-4 text-sm font-bold text-[#9a7400] transition-colors hover:text-gray-950">
        Promotions
      </Link>
    </nav>
  );
}
