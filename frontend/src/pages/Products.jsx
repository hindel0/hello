import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../lib/api';
import SearchIcon from '@mui/icons-material/Search';
import TuneIcon from '@mui/icons-material/Tune';
import CloseIcon from '@mui/icons-material/Close';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

const mockProducts = [
  { _id: '1', name: 'Doliprane 1000mg', brand: 'Sanofi', price: 45, originalPrice: 55, category: 'Médicaments', rating: 4.8, numReviews: 320, stock: 50 },
  { _id: '2', name: 'Bioderma Sensibio', brand: 'Bioderma', price: 89, category: 'Parapharmacie', rating: 4.9, numReviews: 156, stock: 30, isNew: true },
  { _id: '3', name: 'Nuxe Huile Prodigieuse', brand: 'Nuxe', price: 199, originalPrice: 240, category: 'Soins & Beauté', rating: 4.7, numReviews: 89, stock: 20 },
  { _id: '4', name: 'Avène Eau Thermale', brand: 'Avène', price: 75, category: 'Parapharmacie', rating: 4.6, numReviews: 201, stock: 0 },
  { _id: '5', name: 'Vitamine C 1000mg', brand: 'Bion', price: 120, originalPrice: 145, category: 'Vitamines', rating: 4.5, numReviews: 64, stock: 100, isNew: true },
  { _id: '6', name: 'Mustela Bébé Crème', brand: 'Mustela', price: 95, category: 'Bébé & Maman', rating: 4.9, numReviews: 178, stock: 45 },
  { _id: '7', name: 'La Roche Cicaplast', brand: 'La Roche-Posay', price: 135, originalPrice: 160, category: 'Soins & Beauté', rating: 4.7, numReviews: 95, stock: 25 },
  { _id: '8', name: 'Omega 3 Forte', brand: 'Sante', price: 160, category: 'Vitamines', rating: 4.4, numReviews: 43, stock: 60, isNew: true },
  { _id: '9', name: 'Bepanthen Crème', brand: 'Bayer', price: 55, originalPrice: 70, category: 'Soins & Beauté', rating: 4.8, numReviews: 214, stock: 80 },
  { _id: '10', name: 'Magnesium B6', brand: 'Sanofi', price: 85, category: 'Vitamines', rating: 4.3, numReviews: 78, stock: 120 },
  { _id: '11', name: 'Cetaphil Lotion', brand: 'Cetaphil', price: 145, category: 'Soins & Beauté', rating: 4.7, numReviews: 132, stock: 35 },
  { _id: '12', name: 'Physiomer Spray', brand: 'Omega', price: 65, category: 'Médicaments', rating: 4.5, numReviews: 287, stock: 90 },
];

const categories = ['Tous', 'Médicaments', 'Parapharmacie', 'Soins & Beauté', 'Bébé & Maman', 'Vitamines', 'Hygiène & Santé'];
const sortOptions = [
  { label: 'Populaire', value: 'popular' },
  { label: 'Nouveautés', value: 'newest' },
  { label: 'Prix croissant', value: 'price_asc' },
  { label: 'Prix décroissant', value: 'price_desc' },
  { label: 'Meilleures notes', value: 'rating' },
];

export default function Products() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState(mockProducts);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'Tous');
  const [subCategory] = useState(searchParams.get('subCategory') || '');
  const [sort, setSort] = useState('popular');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [showFilters, setShowFilters] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get(`/products?search=${search}&category=${category !== 'Tous' ? category : ''}&subCategory=${subCategory}&sort=${sort}`)
      .then(({ data }) => { if (data?.products?.length) setProducts(data.products); })
      .catch(() => {
        let filtered = [...mockProducts];
        if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand?.toLowerCase().includes(search.toLowerCase()));
        if (category !== 'Tous') filtered = filtered.filter(p => p.category === category);
        if (inStockOnly) filtered = filtered.filter(p => p.stock > 0);
        filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
        if (sort === 'price_asc') filtered.sort((a, b) => a.price - b.price);
        else if (sort === 'price_desc') filtered.sort((a, b) => b.price - a.price);
        else if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
        setProducts(filtered);
      })
      .finally(() => setLoading(false));
  }, [search, category, subCategory, sort, priceRange, inStockOnly]);

  return (
    <div className="min-h-screen bg-gray-50/40">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-4">Nos Produits</h1>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <SearchIcon sx={{ fontSize: 16 }} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Rechercher un produit, marque..."
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all" />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <CloseIcon sx={{ fontSize: 16 }} className="text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>
            <button onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border font-medium text-sm transition-all ${showFilters ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-700 border-gray-200 hover:border-green-300'}`}>
              <TuneIcon sx={{ fontSize: 16 }} /> Filtres
            </button>
          </div>
          <div className="flex gap-2 mt-4 overflow-x-auto scrollbar-hide pb-1">
            {categories.map(cat => (
              <button key={cat} onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${category === cat ? 'bg-green-600 text-white shadow-md shadow-green-200' : 'bg-white border border-gray-200 text-gray-600 hover:border-green-300 hover:text-green-700'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6">
          {showFilters && (
            <aside className="w-64 shrink-0">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5 sticky top-24 space-y-6">
                <h3 className="font-bold text-gray-900">Filtres</h3>
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-3">Prix (MAD)</p>
                  <div className="flex items-center gap-3 mb-2">
                    <input type="number" value={priceRange[0]} onChange={e => setPriceRange([+e.target.value, priceRange[1]])}
                      className="w-full py-2 px-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-400" />
                    <span className="text-gray-400 text-sm">—</span>
                    <input type="number" value={priceRange[1]} onChange={e => setPriceRange([priceRange[0], +e.target.value])}
                      className="w-full py-2 px-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-400" />
                  </div>
                </div>
                <div>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <div className={`w-10 h-5 rounded-full transition-colors relative ${inStockOnly ? 'bg-green-600' : 'bg-gray-200'}`} onClick={() => setInStockOnly(!inStockOnly)}>
                      <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${inStockOnly ? 'translate-x-5' : 'translate-x-0.5'}`} />
                    </div>
                    <span className="text-sm font-medium text-gray-700">En stock seulement</span>
                  </label>
                </div>
                <button onClick={() => { setSearch(''); setCategory('Tous'); setPriceRange([0, 500]); setInStockOnly(false); }}
                  className="w-full py-2 text-sm text-red-500 hover:bg-red-50 rounded-xl transition-colors font-medium">
                  Réinitialiser les filtres
                </button>
              </div>
            </aside>
          )}

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-500"><span className="font-semibold text-gray-900">{products.length}</span> produits trouvés</p>
              <div className="relative">
                <select value={sort} onChange={e => setSort(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:border-green-400 cursor-pointer">
                  {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <KeyboardArrowDownIcon sx={{ fontSize: 16 }} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {loading ? <Loader /> : products.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun produit trouvé</h3>
                <p className="text-gray-500 mb-6">Essayez de modifier vos filtres.</p>
                <button onClick={() => { setSearch(''); setCategory('Tous'); }} className="px-5 py-2.5 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700">Réinitialiser</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {products.map(p => <ProductCard key={p._id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
