import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import TuneIcon from '@mui/icons-material/Tune';
import CloseIcon from '@mui/icons-material/Close';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ProductCard from '../components/ProductCard';
import ProductImage from '../components/ProductImage';
import { useProducts } from '../context/ProductContext';

const categories = [
  { label: 'Soins & Beaute', slug: 'soins-et-beaute' },
  { label: 'Bebe & Maman', slug: 'bebe-et-maman' },
  { label: 'Sante', slug: 'sante' },
  { label: 'Hygiene', slug: 'hygiene' },
  { label: 'Homme', slug: 'homme' },
];

const subCategoryLabels = {
  cheveux: 'Cheveux',
  visage: 'Visage',
  corps: 'Corps',
  shampoings: 'Shampoings',
  'apres-shampoings': 'Apres-shampoings',
  masques: 'Masques',
  'soins-anti-chute': 'Soins anti-chute',
  colorations: 'Colorations',
  nettoyants: 'Nettoyants',
  hydratants: 'Hydratants',
  serums: 'Serums',
  'anti-age': 'Anti-age',
  'protection-solaire': 'Protection solaire',
  bebe: 'Bebe',
  maman: 'Maman',
  accessoires: 'Accessoires',
  'change-bebe': 'Change bebe',
  'toilette-bebe': 'Toilette bebe',
  'soins-peau-bebe': 'Soins peau bebe',
  'biberons-tetines': 'Biberons et tetines',
  'nutrition-bebe': 'Nutrition bebe',
  grossesse: 'Grossesse',
  allaitement: 'Allaitement',
  'soins-vergetures': 'Soins vergetures',
  'complements-maman': 'Complements maman',
  'securite-bebe': 'Securite bebe',
  'repas-bebe': 'Repas bebe',
  'sommeil-bebe': 'Sommeil bebe',
  'hygiene-maman': 'Hygiene maman',
  'bien-etre': 'Bien-etre',
  'premiers-soins': 'Premiers soins',
  'materiel-medical': 'Materiel medical',
  vitamines: 'Vitamines',
  mineraux: 'Mineraux',
  immunite: 'Immunite',
  'sommeil-stress': 'Sommeil et stress',
  pansements: 'Pansements',
  desinfectants: 'Desinfectants',
  'douleurs-musculaires': 'Douleurs musculaires',
  thermometres: 'Thermometres',
  tensiometres: 'Tensiometres',
  glycemie: 'Glycemie',
  orthopedie: 'Orthopedie',
  aerosols: 'Aerosols',
  'hygiene-quotidienne': 'Hygiene quotidienne',
  'bucco-dentaire': 'Bucco-dentaire',
  protection: 'Protection',
  'gels-douche': 'Gels douche',
  savons: 'Savons',
  deodorants: 'Deodorants',
  'hygiene-intime': 'Hygiene intime',
  dentifrices: 'Dentifrices',
  'brosses-a-dents': 'Brosses a dents',
  'bains-de-bouche': 'Bains de bouche',
  'fils-dentaires': 'Fils dentaires',
  'masques-protection': 'Masques',
  'gels-hydroalcooliques': 'Gels hydroalcooliques',
  lingettes: 'Lingettes',
  antiseptiques: 'Antiseptiques',
  rasage: 'Rasage',
  'soins-homme': 'Soins homme',
  'cheveux-homme': 'Cheveux homme',
  'mousses-a-raser': 'Mousses a raser',
  'apres-rasage': 'Apres-rasage',
  rasoirs: 'Rasoirs',
  'soins-barbe': 'Soins barbe',
  'hydratants-visage-homme': 'Hydratants visage',
  'anti-age-homme': 'Anti-age homme',
  'nettoyants-visage-homme': 'Nettoyants visage',
  'contour-yeux-homme': 'Contour des yeux',
  'shampoings-homme': 'Shampoings homme',
  'anti-chute-homme': 'Anti-chute homme',
  coiffants: 'Coiffants',
  antipelliculaire: 'Antipelliculaire',
};

const subCategoryGroups = {
  cheveux: ['shampoings', 'apres-shampoings', 'masques', 'soins-anti-chute', 'colorations'],
  visage: ['nettoyants', 'hydratants', 'serums', 'anti-age', 'protection-solaire'],
  corps: ['laits', 'huiles', 'gommages', 'mains-pieds', 'minceur'],
  bebe: ['change-bebe', 'toilette-bebe', 'soins-peau-bebe', 'biberons-tetines', 'nutrition-bebe'],
  maman: ['grossesse', 'allaitement', 'soins-vergetures', 'complements-maman'],
  accessoires: ['securite-bebe', 'repas-bebe', 'sommeil-bebe', 'hygiene-maman'],
  'bien-etre': ['vitamines', 'mineraux', 'immunite', 'sommeil-stress'],
  'premiers-soins': ['pansements', 'desinfectants', 'douleurs-musculaires', 'thermometres'],
  'materiel-medical': ['tensiometres', 'glycemie', 'orthopedie', 'aerosols'],
  'hygiene-quotidienne': ['gels-douche', 'savons', 'deodorants', 'hygiene-intime'],
  'bucco-dentaire': ['dentifrices', 'brosses-a-dents', 'bains-de-bouche', 'fils-dentaires'],
  protection: ['masques-protection', 'gels-hydroalcooliques', 'lingettes', 'antiseptiques'],
  rasage: ['mousses-a-raser', 'apres-rasage', 'rasoirs', 'soins-barbe'],
  'soins-homme': ['hydratants-visage-homme', 'anti-age-homme', 'nettoyants-visage-homme', 'contour-yeux-homme'],
  'cheveux-homme': ['shampoings-homme', 'anti-chute-homme', 'coiffants', 'antipelliculaire'],
};

const sortOptions = [
  { label: 'Populaire', value: 'popular' },
  { label: 'Nouveautes', value: 'newest' },
  { label: 'Prix croissant', value: 'price_asc' },
  { label: 'Prix decroissant', value: 'price_desc' },
  { label: 'Meilleures notes', value: 'rating' },
];

const slugify = (value = '') => String(value)
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/&/g, ' et ')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const relationSlugs = (value) => {
  if (!value) return [];
  const values = Array.isArray(value) ? value : [value];

  return values
    .flatMap((item) => {
      if (!item) return [];
      if (typeof item === 'object') return [item.slug, item.name, item._id].filter(Boolean);
      return [item];
    })
    .map(slugify)
    .filter(Boolean);
};

const productCategorySlugs = (product = {}) => [
  ...relationSlugs(product.categories),
  ...relationSlugs(product.category),
  ...relationSlugs(product.main_category),
];

const productSubCategorySlugs = (product = {}) => {
  return [
    ...relationSlugs(product.subCategories),
    ...relationSlugs(product.subCategory),
    ...relationSlugs(product.subcategory),
    ...relationSlugs(product.sub_item),
  ];
};

export default function Products() {
  const { products } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || '';
  const subCategoryParam = searchParams.get('subCategory') || '';
  const searchParam = searchParams.get('search') || '';

  const search = searchParam;
  const [sort, setSort] = useState('popular');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [showFilters, setShowFilters] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);

  const activeCategoryLabel = useMemo(() => {
    if (!categoryParam) return 'Tous';
    return categories.find((category) => category.slug === categoryParam)?.label || categoryParam;
  }, [categoryParam]);

  const activeSubCategoryLabel = useMemo(() => {
    if (!subCategoryParam) return '';
    return subCategoryLabels[subCategoryParam] || subCategoryParam;
  }, [subCategoryParam]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const nextProducts = products.filter((product) => {
      const productTitle = (product.title || product.name || '').toLowerCase();
      const brandName = typeof product.brand === 'object' ? product.brand?.name || '' : product.brand || '';
      const productBrand = brandName.toLowerCase();
      const matchesSearch = !normalizedSearch || productTitle.includes(normalizedSearch) || productBrand.includes(normalizedSearch);
      const productCategories = productCategorySlugs(product);
      const matchesCategory = !categoryParam || productCategories.includes(categoryParam);
      const allowedSubCategories = subCategoryGroups[subCategoryParam] || [subCategoryParam];
      const productSubCategories = productSubCategorySlugs(product);
      const matchesSubCategory = !subCategoryParam || productSubCategories.some((slug) => allowedSubCategories.includes(slug));
      const matchesStock = !inStockOnly || product.stock > 0;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];

      return matchesSearch && matchesCategory && matchesSubCategory && matchesStock && matchesPrice;
    });

    return [...nextProducts].sort((a, b) => {
      if (sort === 'price_asc') return a.price - b.price;
      if (sort === 'price_desc') return b.price - a.price;
      if (sort === 'rating') return (b.rating || 0) - (a.rating || 0);
      if (sort === 'newest') return String(b.id).localeCompare(String(a.id));
      return (b.numReviews || 0) - (a.numReviews || 0);
    });
  }, [categoryParam, inStockOnly, priceRange, products, search, sort, subCategoryParam]);

  const visibleSubCategories = useMemo(() => {
    if (!categoryParam) return [];

    const directSlugs = Object.values(subCategoryGroups)
      .flat()
      .filter((slug, index, allSlugs) => allSlugs.indexOf(slug) === index);

    return directSlugs
      .map((slug) => {
        const subProducts = products
          .filter((product) => productCategorySlugs(product).includes(categoryParam))
          .filter((product) => productSubCategorySlugs(product).includes(slug));

        return {
          slug,
          label: subCategoryLabels[slug] || slug,
          products: subProducts.slice(0, 4),
          count: subProducts.length,
        };
      })
      .filter((subCategory) => subCategory.count > 0);
  }, [categoryParam, products]);

  const handleCategoryFilter = (category) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('subCategory');

    if (category) nextParams.set('category', category.slug);
    else nextParams.delete('category');

    setSearchParams(nextParams);
  };

  const handleSubCategoryFilter = (slug) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('subCategory', slug);
    setSearchParams(nextParams);
  };

  const handleSearchChange = (value) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value) nextParams.set('search', value);
    else nextParams.delete('search');
    setSearchParams(nextParams);
  };

  const resetFilters = () => {
    setPriceRange([0, 500]);
    setInStockOnly(false);
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-gray-50/40">
      <div className="border-b border-gray-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-2xl font-black text-gray-900 md:text-3xl">Nos Produits</h1>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <SearchIcon sx={{ fontSize: 16 }} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(event) => handleSearchChange(event.target.value)}
                placeholder="Rechercher un produit, marque..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm transition-all focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/30"
              />
              {search && (
                <button type="button" onClick={() => handleSearchChange('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <CloseIcon sx={{ fontSize: 16 }} className="text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${showFilters ? 'border-green-600 bg-green-600 text-white' : 'border-gray-200 bg-white text-gray-700 hover:border-green-300'}`}
            >
              <TuneIcon sx={{ fontSize: 16 }} /> Filtres
            </button>
          </div>

          <div className="scrollbar-hide mt-4 flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => handleCategoryFilter(null)}
              className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium transition-all ${!categoryParam ? 'bg-green-600 text-white shadow-md shadow-green-200' : 'border border-gray-200 bg-white text-gray-600 hover:border-green-300 hover:text-green-700'}`}
            >
              Tous
            </button>
            {categories.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => handleCategoryFilter(category)}
                className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium transition-all ${categoryParam === category.slug ? 'bg-green-600 text-white shadow-md shadow-green-200' : 'border border-gray-200 bg-white text-gray-600 hover:border-green-300 hover:text-green-700'}`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {(categoryParam || subCategoryParam) && (
            <p className="mt-3 text-sm text-gray-500">
              Filtre actif: <span className="font-semibold text-gray-900">{activeCategoryLabel}</span>
              {activeSubCategoryLabel && <span> / <span className="font-semibold text-gray-900">{activeSubCategoryLabel}</span></span>}
            </p>
          )}

          {visibleSubCategories.length > 0 && (
            <div className="mt-5">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-black uppercase tracking-[0.18em] text-[#9a7400]">Sous-categories</h2>
                {subCategoryParam && (
                  <button
                    type="button"
                    onClick={() => {
                      const nextParams = new URLSearchParams(searchParams);
                      nextParams.delete('subCategory');
                      setSearchParams(nextParams);
                    }}
                    className="text-xs font-semibold text-gray-500 hover:text-green-700"
                  >
                    Tout afficher
                  </button>
                )}
              </div>
              <div className="scrollbar-hide flex gap-3 overflow-x-auto pb-2">
                {visibleSubCategories.map((subCategory) => (
                  <button
                    key={subCategory.slug}
                    type="button"
                    onClick={() => handleSubCategoryFilter(subCategory.slug)}
                    className={`w-[230px] shrink-0 overflow-hidden rounded-2xl border bg-white text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#d6b24c] hover:shadow-md ${subCategoryParam === subCategory.slug ? 'border-green-600 ring-2 ring-green-100' : 'border-gray-100'}`}
                  >
                    <div className="grid h-24 grid-cols-4 bg-[#fffdfa]">
                      {subCategory.products.map((product) => (
                        <ProductImage key={product._id} product={product} compact className="h-full border-r border-white last:border-r-0" />
                      ))}
                      {Array.from({ length: Math.max(0, 4 - subCategory.products.length) }).map((_, index) => (
                        <div key={`empty-${subCategory.slug}-${index}`} className="h-full border-r border-white bg-gradient-to-br from-[#fffdfa] to-[#f2ead7] last:border-r-0" />
                      ))}
                    </div>
                    <div className="p-3">
                      <p className="line-clamp-1 text-sm font-black text-gray-950">{subCategory.label}</p>
                      <p className="mt-0.5 text-xs font-semibold text-gray-400">{subCategory.count} produits</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex gap-6">
          {showFilters && (
            <aside className="w-64 shrink-0">
              <div className="shadow-card sticky top-24 space-y-6 rounded-2xl border border-gray-100 bg-white p-5">
                <h3 className="font-bold text-gray-900">Filtres</h3>
                <div>
                  <p className="mb-3 text-sm font-semibold text-gray-700">Prix (MAD)</p>
                  <div className="mb-2 flex items-center gap-3">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(event) => setPriceRange([Number(event.target.value), priceRange[1]])}
                      className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-green-400 focus:outline-none"
                    />
                    <span className="text-sm text-gray-400">-</span>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(event) => setPriceRange([priceRange[0], Number(event.target.value)])}
                      className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:border-green-400 focus:outline-none"
                    />
                  </div>
                </div>
                <label className="flex cursor-pointer items-center gap-3">
                  <span
                    onClick={() => setInStockOnly(!inStockOnly)}
                    className={`relative h-5 w-10 rounded-full transition-colors ${inStockOnly ? 'bg-green-600' : 'bg-gray-200'}`}
                  >
                    <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${inStockOnly ? 'translate-x-5' : 'translate-x-0.5'}`} />
                  </span>
                  <span className="text-sm font-medium text-gray-700">En stock seulement</span>
                </label>
                <button type="button" onClick={resetFilters} className="w-full rounded-xl py-2 text-sm font-medium text-red-500 transition-colors hover:bg-red-50">
                  Reinitialiser les filtres
                </button>
              </div>
            </aside>
          )}

          <div className="min-w-0 flex-1">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-gray-500"><span className="font-semibold text-gray-900">{filteredProducts.length}</span> produits trouves</p>
              <div className="relative">
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="cursor-pointer appearance-none rounded-xl border border-gray-200 bg-white py-2 pl-3 pr-8 text-sm text-gray-700 focus:border-green-400 focus:outline-none"
                >
                  {sortOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
                <KeyboardArrowDownIcon sx={{ fontSize: 16 }} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center">
                <div className="mb-4 text-6xl">?</div>
                <h3 className="mb-2 text-xl font-bold text-gray-900">Aucun produit trouve</h3>
                <p className="mb-6 text-gray-500">Essayez de modifier vos filtres.</p>
                <button type="button" onClick={resetFilters} className="rounded-xl bg-green-600 px-5 py-2.5 font-semibold text-white hover:bg-green-700">Reinitialiser</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => <ProductCard key={product._id} product={product} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
