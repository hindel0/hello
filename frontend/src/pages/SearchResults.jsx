import { Link, useSearchParams } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';

const relationText = (value) => {
  if (!value) return '';
  if (Array.isArray(value)) return value.map(relationText).join(' ');
  if (typeof value === 'object') return [value.name, value.slug, value.label].filter(Boolean).join(' ');
  return String(value);
};

export default function SearchResults() {
  const { products } = useProducts();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query')?.trim() || '';
  const searchWords = query.toLowerCase().split(' ').filter((word) => word.trim() !== '');

  const matchingProducts = searchWords.length
    ? products
      .filter((product) => {
        const productName = relationText(product.name || product.title).toLowerCase();
        const productBrand = relationText(product.brand).toLowerCase();
        const productCategory = relationText(product.category || product.categories).toLowerCase();
        const productSubCategory = relationText(
          product.subcategory || product.subCategory || product.subCategories,
        ).toLowerCase();

        return searchWords.every((word) => (
          productName.includes(word)
          || productBrand.includes(word)
          || productCategory.includes(word)
          || productSubCategory.includes(word)
        ));
      })
    : [];

  return (
    <div className="shop-shell min-h-screen">
      <section className="page-hero">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="mb-2 flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-[#9a7400]">
            <SearchIcon sx={{ fontSize: 17 }} />
            Recherche
          </p>
          <h1 className="text-2xl font-black text-gray-950 md:text-3xl">
            {query ? `Résultats pour "${query}"` : 'Rechercher un produit'}
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {!query ? (
          <div className="premium-panel rounded-2xl px-5 py-16 text-center">
            <h2 className="text-lg font-black text-gray-950">Entrez un terme dans la barre de recherche.</h2>
            <Link to="/products" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#0f8a6a] hover:text-[#172033]">
              Voir tous les produits <ArrowForwardIcon sx={{ fontSize: 16 }} />
            </Link>
          </div>
        ) : matchingProducts.length === 0 ? (
          <div className="premium-panel rounded-2xl px-5 py-16 text-center">
            <h2 className="text-lg font-black text-gray-950">Aucun produit trouvé</h2>
            <p className="mt-2 text-sm text-gray-500">Essayez une autre marque, catégorie ou référence produit.</p>
          </div>
        ) : (
          <>
            <p className="mb-6 text-sm text-gray-500">
              <span className="font-semibold text-gray-900">{matchingProducts.length}</span> produits trouvés
            </p>
            <div className="grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
              {matchingProducts.map((product) => <ProductCard key={product._id} product={product} />)}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
