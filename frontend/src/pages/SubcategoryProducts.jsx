import { Link, useParams } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';
import { findSubcategoryByRoute } from '../data/taxonomy';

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

const productSubcategorySlugs = (product = {}) => [
  ...relationSlugs(product.subcategory),
  ...relationSlugs(product.subCategory),
  ...relationSlugs(product.subCategories),
  ...relationSlugs(product.sub_item),
];

export default function SubcategoryProducts() {
  const { categorySlug, subcategorySlug } = useParams();
  const { products } = useProducts();
  const taxonomyMatch = findSubcategoryByRoute(categorySlug, subcategorySlug);

  const title = taxonomyMatch?.label || subcategorySlug;
  const category = taxonomyMatch?.category;
  const productSlugs = taxonomyMatch?.productSlugs || [subcategorySlug];

  const filteredProducts = products.filter((product) => {
    const matchesCategory = !category || productCategorySlugs(product).includes(category.slug);
    const productSubcategories = productSubcategorySlugs(product);
    const matchesSubcategory = productSubcategories.some((slug) => productSlugs.includes(slug));

    return matchesCategory && matchesSubcategory;
  });

  return (
    <div className="shop-shell min-h-screen">
      <div className="page-hero">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            to="/subcategories"
            className="soft-chip mb-5 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors"
          >
            <ArrowBackIcon sx={{ fontSize: 16 }} />
            Retour
          </Link>
          {category && (
            <p className="mb-2 text-sm font-black uppercase tracking-[0.18em] text-[#9a7400]">
              {category.label}
            </p>
          )}
          <h1 className="text-2xl font-black text-gray-950 md:text-3xl">
            {title}
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {filteredProducts.length === 0 ? (
          <div className="premium-panel rounded-2xl px-5 py-16 text-center">
            <h2 className="text-lg font-black text-gray-950">
              Aucun produit disponible dans cette sous-catégorie.
            </h2>
          </div>
        ) : (
          <>
            <p className="mb-6 text-sm text-gray-500">
              <span className="font-semibold text-gray-900">{filteredProducts.length}</span> produits trouvés
            </p>
            <div className="grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => <ProductCard key={product._id} product={product} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
