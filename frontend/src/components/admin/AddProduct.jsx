import { useEffect, useMemo, useState } from 'react';
import api from '../../lib/api';
import toast from 'react-hot-toast';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';

const EMPTY_PRODUCT = {
  name: '',
  description: '',
  ingredients: '',
  price: 0,
  originalPrice: null,
  category: '',
  categories: [],
  subCategories: [],
  brand: '',
  image: '',
  images: [],
  stock: 0,
  rating: 0,
  numReviews: 0,
  tags: [],
  isNew: false,
  isFeatured: false,
  isActive: true,
};

const AddProduct = ({ onCreated }) => {
  const [showModal, setShowModal] = useState(false);
  const [product, setProduct] = useState(EMPTY_PRODUCT);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [mainImageFile, setMainImageFile] = useState(null);
  const [mainImagePreview, setMainImagePreview] = useState('');
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [galleryPreviews, setGalleryPreviews] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!showModal) return;
    Promise.all([
      api.get('/categories'),
      api.get('/subcategories'),
      api.get('/brands'),
    ])
      .then(([categoryRes, subCategoryRes, brandRes]) => {
        setCategories(categoryRes.data?.categories || []);
        setSubCategories(subCategoryRes.data?.subCategories || []);
        setBrands(brandRes.data?.brands || []);
      })
      .catch(() => toast.error('Erreur lors du chargement des catégories et marques'));
  }, [showModal]);

  const availableSubCategories = useMemo(() => {
    if (product.categories.length === 0) return subCategories;
    return subCategories.filter((subCategory) => {
      const categoryId = subCategory.category?._id || subCategory.category;
      return product.categories.includes(categoryId);
    });
  }, [product.categories, subCategories]);

  const handleChange = (e) => {
    const { name, value, type, checked, selectedOptions } = e.target;
    if (type === 'checkbox') {
      setProduct(p => ({ ...p, [name]: checked }));
    } else if (name === 'categories' || name === 'subCategories') {
      const values = Array.from(selectedOptions).map(option => option.value);
      setProduct(p => ({
        ...p,
        [name]: values,
        ...(name === 'categories'
          ? {
              subCategories: p.subCategories.filter(id => {
                const subCategory = subCategories.find(sub => sub._id === id);
                const categoryId = subCategory?.category?._id || subCategory?.category;
                return values.includes(categoryId);
              }),
            }
          : {}),
      }));
    } else if (['price', 'originalPrice', 'stock', 'rating', 'numReviews'].includes(name)) {
      setProduct(p => ({ ...p, [name]: value === '' ? null : Number(value) }));
    } else if (name === 'tags') {
      setProduct(p => ({ ...p, tags: value.split(',').map(t => t.trim()).filter(Boolean) }));
    } else if (name === 'images') {
      setProduct(p => ({ ...p, images: value.split(',').map(u => u.trim()).filter(Boolean) }));
    } else {
      setProduct(p => ({ ...p, [name]: value }));
    }
  };

  const handleMainImageChange = (e) => {
    const file = e.target.files?.[0];
    setMainImageFile(file || null);
    setMainImagePreview(file ? URL.createObjectURL(file) : '');
  };

  const handleGalleryChange = (e) => {
    const files = Array.from(e.target.files || []);
    setGalleryFiles(files);
    setGalleryPreviews(files.map(file => URL.createObjectURL(file)));
  };

  const resetImageUploads = () => {
    setMainImageFile(null);
    setMainImagePreview('');
    setGalleryFiles([]);
    setGalleryPreviews([]);
  };

  const buildProductFormData = () => {
    const formData = new FormData();

    Object.entries(product).forEach(([key, value]) => {
      if (key === 'images') return;
      if (Array.isArray(value)) {
        value.forEach(item => formData.append(key, item));
      } else if (value !== null && value !== undefined) {
        formData.append(key, value);
      }
    });

    product.images.forEach(url => formData.append('images', url));
    if (mainImageFile) formData.append('image', mainImageFile);
    galleryFiles.forEach(file => formData.append('images', file));

    return formData;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      // api instance automatically sends JWT Bearer token
      await api.post('/products', buildProductFormData());
      toast.success('Produit ajouté avec succès !');
      setProduct(EMPTY_PRODUCT);
      resetImageUploads();
      setShowModal(false);
      onCreated?.();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur lors de l\'ajout du produit');
    } finally {
      setSaving(false);
    }
  };

  const handleClose = () => {
    setShowModal(false);
    setProduct(EMPTY_PRODUCT);
    resetImageUploads();
  };

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="flex items-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold text-sm rounded-xl transition-colors"
      >
        <AddIcon sx={{ fontSize: 16 }} /> Ajouter un produit
      </button>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Ajouter un produit</h2>
              <button onClick={handleClose} className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all">
                <CloseIcon sx={{ fontSize: 18 }} />
              </button>
            </div>

            {/* Form */}
            <form id="add-product-form" onSubmit={handleSubmit} className="overflow-y-auto flex-1 px-6 py-5 space-y-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Nom du produit *</label>
                <input type="text" name="name" value={product.name} onChange={handleChange} required
                  placeholder="Ex: Bioderma Sensibio H2O"
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all" />
              </div>

              {/* Brand & Category */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Marque *</label>
                  <select name="brand" value={product.brand} onChange={handleChange} required
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all">
                    <option value="">Sélectionner...</option>
                    {brands.map(brand => <option key={brand._id} value={brand._id}>{brand.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Catégories *</label>
                  <select name="categories" value={product.categories} onChange={handleChange} required multiple
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all">
                    {categories.map(category => <option key={category._id} value={category._id}>{category.name}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Sous-catégories</label>
                <select name="subCategories" value={product.subCategories} onChange={handleChange} multiple
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all">
                  {availableSubCategories.map(subCategory => (
                    <option key={subCategory._id} value={subCategory._id}>{subCategory.name}</option>
                  ))}
                </select>
              </div>

              {/* Price & Original Price & Stock */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Prix (MAD) *</label>
                  <input type="number" name="price" value={product.price} onChange={handleChange} required min="0" step="0.01"
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Prix original</label>
                  <input type="number" name="originalPrice" value={product.originalPrice ?? ''} onChange={handleChange} min="0" step="0.01"
                    placeholder="Optionnel"
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Stock *</label>
                  <input type="number" name="stock" value={product.stock} onChange={handleChange} required min="0"
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all" />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Description *</label>
                <textarea name="description" value={product.description} onChange={handleChange} required rows={3}
                  placeholder="Description détaillée du produit..."
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all resize-none" />
              </div>

              {/* Ingredients */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Ingrédients</label>
                <textarea name="ingredients" value={product.ingredients} onChange={handleChange} rows={2}
                  placeholder="Aqua, PEG-6..."
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all resize-none" />
              </div>

              {/* Image upload */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Image principale</label>
                  <input type="file" accept="image/*" onChange={handleMainImageChange}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-green-50 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-green-700 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all" />
                  {(mainImagePreview || product.image) && (
                    <img src={mainImagePreview || product.image} alt="Aperçu principal" className="mt-3 h-28 w-28 rounded-xl object-cover border border-gray-200 bg-gray-50" />
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Galerie d'images</label>
                  <input type="file" accept="image/*" multiple onChange={handleGalleryChange}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-green-50 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-green-700 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all" />
                  {galleryPreviews.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {galleryPreviews.map((preview, index) => (
                        <img key={preview} src={preview} alt={`Aperçu galerie ${index + 1}`} className="h-16 w-16 rounded-lg object-cover border border-gray-200 bg-gray-50" />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Image principale (URL optionnelle)</label>
                <input type="url" name="image" value={product.image} onChange={handleChange}
                  placeholder="https://..."
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all" />
              </div>

              {/* Tags */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Tags <span className="text-gray-400 font-normal">(séparés par virgule)</span></label>
                <input type="text" name="tags" value={product.tags.join(', ')} onChange={handleChange}
                  placeholder="hydratant, anti-âge, bio"
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all" />
              </div>

              {/* Checkboxes */}
              <div className="flex items-center gap-6 pt-1">
                {[
                  { name: 'isNew', label: 'Nouveau' },
                  { name: 'isFeatured', label: 'En vedette' },
                  { name: 'isActive', label: 'Actif' },
                ].map(({ name, label }) => (
                  <label key={name} className="flex items-center gap-2 cursor-pointer select-none">
                    <div onClick={() => setProduct(p => ({ ...p, [name]: !p[name] }))}
                      className={`w-9 h-5 rounded-full transition-colors relative ${product[name] ? 'bg-green-600' : 'bg-gray-200'}`}>
                      <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${product[name] ? 'translate-x-4' : 'translate-x-0.5'}`} />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{label}</span>
                  </label>
                ))}
              </div>
            </form>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100">
              <button type="button" onClick={handleClose} className="px-5 py-2.5 border border-gray-200 text-gray-700 font-semibold text-sm rounded-xl hover:bg-gray-50 transition-colors">
                Annuler
              </button>
              <button type="submit" form="add-product-form" disabled={saving}
                className="px-5 py-2.5 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white font-semibold text-sm rounded-xl transition-colors flex items-center gap-2">
                {saving
                  ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  : <AddIcon sx={{ fontSize: 16 }} />}
                {saving ? 'Ajout en cours...' : 'Ajouter le produit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AddProduct;
