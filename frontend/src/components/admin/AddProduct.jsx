import { useEffect, useMemo, useState } from 'react';
import api from '../../lib/api';
import toast from 'react-hot-toast';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import ImageIcon from '@mui/icons-material/Image';
import DeleteIcon from '@mui/icons-material/Delete';

const EMPTY_PRODUCT = {
  name: '',
  description: '',
  ingredients: '',
  price: 0,
  wholesalePrice: null,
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

const inputClass = 'w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm transition-all focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20';
const PRODUCT_FORM_KEYS = [
  'name',
  'description',
  'ingredients',
  'price',
  'wholesalePrice',
  'originalPrice',
  'category',
  'categories',
  'subCategories',
  'brand',
  'stock',
  'rating',
  'numReviews',
  'tags',
  'isNew',
  'isFeatured',
  'isActive',
];
const relationId = (value) => {
  if (!value) return '';
  if (typeof value === 'object') return String(value._id ?? value);
  return String(value);
};

function normalizeProduct(item) {
  if (!item) return EMPTY_PRODUCT;

  const categories = Array.isArray(item.categories) ? item.categories.map(relationId).filter(Boolean) : [];
  const subCategories = Array.isArray(item.subCategories) ? item.subCategories.map(relationId).filter(Boolean) : [];

  return {
    ...EMPTY_PRODUCT,
    ...item,
    categories,
    subCategories,
    brand: relationId(item.brand),
    originalPrice: item.originalPrice ?? null,
    wholesalePrice: item.wholesalePrice ?? null,
    tags: Array.isArray(item.tags) ? item.tags : [],
    images: Array.isArray(item.images) ? item.images : [],
  };
}

function ImagePicker({ label, multiple = false, preview, previews = [], onChange, onRemovePreview }) {
  return (
    <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50/70 p-4">
      <label className="mb-2 block text-xs font-semibold text-gray-700">{label}</label>
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-5 text-center transition hover:border-green-300 hover:bg-green-50/50">
        <CloudUploadIcon sx={{ fontSize: 28 }} className="text-green-600" />
        <span className="mt-2 text-sm font-semibold text-gray-800">Importer depuis l'ordinateur</span>
        <span className="mt-1 text-xs text-gray-400">PNG, JPG, WEBP</span>
        <input type="file" accept="image/*" multiple={multiple} onChange={onChange} className="hidden" />
      </label>

      {preview && (
        <div className="mt-3 overflow-hidden rounded-xl border border-gray-200 bg-white">
          <img src={preview} alt={label} className="h-36 w-full object-cover" />
        </div>
      )}

      {previews.length > 0 && (
        <div className="mt-3 grid grid-cols-4 gap-2">
          {previews.map((src, index) => (
            <div key={`${src}-${index}`} className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white">
              <img src={src} alt={`${label} ${index + 1}`} className="h-16 w-full object-cover" />
              {onRemovePreview && (
                <button
                  type="button"
                  onClick={() => onRemovePreview(src)}
                  className="absolute right-1 top-1 hidden rounded-lg bg-white/90 p-1 text-red-600 shadow group-hover:block"
                  aria-label="Retirer l'image"
                >
                  <DeleteIcon sx={{ fontSize: 14 }} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const AddProduct = ({ onCreated, productToEdit = null, onClose }) => {
  const initialProduct = normalizeProduct(productToEdit);
  const [showModal, setShowModal] = useState(Boolean(productToEdit));
  const [product, setProduct] = useState(initialProduct);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loadingCatalog, setLoadingCatalog] = useState(false);
  const [loadingSubCategories, setLoadingSubCategories] = useState(false);
  const [mainImageFile, setMainImageFile] = useState(null);
  const [mainImagePreview, setMainImagePreview] = useState(initialProduct.image || '');
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [galleryPreviews, setGalleryPreviews] = useState([]);
  const [saving, setSaving] = useState(false);

  const isEditing = Boolean(productToEdit?._id);
  const selectedCategory = product.categories[0] || '';
  const selectedSubCategory = product.subCategories[0] || '';

  // 1. Charger categories + marques au montage du composant
  useEffect(() => {
    let cancelled = false;

    const loadCatalog = async () => {
      setLoadingCatalog(true);
      try {
        const [categoryRes, brandRes] = await Promise.all([
          api.get('/categories', { params: { limit: 500, status: 'active' } }),
          api.get('/brands', { params: { limit: 500, status: 'active' } }),
        ]);
        if (cancelled) return;
        setCategories(categoryRes.data?.categories || []);
        setBrands(brandRes.data?.brands || []);
      } catch {
        if (!cancelled) toast.error('Erreur lors du chargement des categories et marques');
      } finally {
        if (!cancelled) setLoadingCatalog(false);
      }
    };

    loadCatalog();
    return () => { cancelled = true; };
  }, []);

  // 2. Charger les sous-categories des qu'une categorie parente est selectionnee
  useEffect(() => {
    if (!selectedCategory) {
      setSubCategories([]);
      return undefined;
    }

    let cancelled = false;

    const loadSubCategories = async () => {
      setLoadingSubCategories(true);
      try {
        const { data } = await api.get('/subcategories', {
          params: { categoryId: selectedCategory, limit: 500, status: 'active' },
        });
        if (!cancelled) setSubCategories(data?.subCategories || []);
      } catch {
        if (!cancelled) toast.error('Erreur lors du chargement des sous-categories');
      } finally {
        if (!cancelled) setLoadingSubCategories(false);
      }
    };

    loadSubCategories();
    return () => { cancelled = true; };
  }, [selectedCategory]);

  useEffect(() => {
    if (productToEdit) {
      setShowModal(true);
      setProduct(normalizeProduct(productToEdit));
      setMainImagePreview(productToEdit.image || '');
    }
  }, [productToEdit]);

  const availableBrands = useMemo(() => {
    if (!selectedCategory) return [];
    return brands.filter((brand) => {
      const brandCategory = relationId(brand.categoryId || brand.category);
      const brandSubCategory = relationId(brand.subCategoryId || brand.subCategory);
      const categoryMatches = !brandCategory || brandCategory === selectedCategory;
      const subCategoryMatches = !selectedSubCategory || !brandSubCategory || brandSubCategory === selectedSubCategory;
      return categoryMatches && subCategoryMatches;
    });
  }, [brands, selectedCategory, selectedSubCategory]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    if (type === 'checkbox') {
      setProduct((current) => ({ ...current, [name]: checked }));
    } else if (['price', 'wholesalePrice', 'originalPrice', 'stock', 'rating', 'numReviews'].includes(name)) {
      setProduct((current) => ({ ...current, [name]: value === '' ? null : Number(value) }));
    } else if (name === 'tags') {
      setProduct((current) => ({ ...current, tags: value.split(',').map((tag) => tag.trim()).filter(Boolean) }));
    } else {
      setProduct((current) => ({ ...current, [name]: value }));
    }
  };

  const handleCategoryChange = (event) => {
    const categoryId = event.target.value;
    const category = categories.find((item) => item._id === categoryId);
    setProduct((current) => ({
      ...current,
      category: category?.name || '',
      categories: categoryId ? [categoryId] : [],
      subCategories: [],
      brand: '',
    }));
  };

  const handleSubCategoryChange = (event) => {
    const subCategoryId = event.target.value;
    setProduct((current) => ({
      ...current,
      subCategories: subCategoryId ? [subCategoryId] : [],
      brand: '',
    }));
  };

  const handleMainImageChange = (event) => {
    const file = event.target.files?.[0];
    setMainImageFile(file || null);
    setMainImagePreview(file ? URL.createObjectURL(file) : product.image || '');
  };

  const handleGalleryChange = (event) => {
    const files = Array.from(event.target.files || []);
    setGalleryFiles(files);
    setGalleryPreviews(files.map((file) => URL.createObjectURL(file)));
  };

  const resetImageUploads = () => {
    setMainImageFile(null);
    setMainImagePreview('');
    setGalleryFiles([]);
    setGalleryPreviews([]);
  };

  const buildProductFormData = () => {
    const formData = new FormData();

    PRODUCT_FORM_KEYS.forEach((key) => {
      const value = product[key];
      if (Array.isArray(value)) {
        value.filter(Boolean).forEach((item) => formData.append(key, item));
      } else if (['brand', 'wholesalePrice', 'originalPrice'].includes(key) && (value === '' || value === null || value === undefined)) {
        formData.append(key, '');
      } else if (value !== null && value !== undefined && value !== '') {
        formData.append(key, value);
      }
    });

    product.images.forEach((url) => formData.append('images', url));
    if (mainImageFile) {
      formData.append('image', mainImageFile);
    } else if (product.image) {
      formData.append('image', product.image);
    }
    galleryFiles.forEach((file) => formData.append('images', file));

    return formData;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedCategory) {
      toast.error('Selectionnez une categorie');
      return;
    }
    if (!selectedSubCategory) {
      toast.error('Selectionnez une sous-categorie');
      return;
    }

    setSaving(true);
    try {
      if (isEditing) {
        await api.put(`/products/${productToEdit._id}`, buildProductFormData());
        toast.success('Produit mis a jour');
      } else {
        await api.post('/products', buildProductFormData());
        toast.success('Produit ajoute avec succes');
      }

      setProduct(EMPTY_PRODUCT);
      resetImageUploads();
      setShowModal(false);
      onCreated?.();
      onClose?.();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur lors de la sauvegarde du produit');
    } finally {
      setSaving(false);
    }
  };

  const handleClose = () => {
    setShowModal(false);
    setProduct(EMPTY_PRODUCT);
    resetImageUploads();
    onClose?.();
  };

  return (
    <>
      {!isEditing && (
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-700"
        >
          <AddIcon sx={{ fontSize: 16 }} /> Ajouter un produit
        </button>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <div>
                <h2 className="text-lg font-black text-gray-900">{isEditing ? 'Modifier le produit' : 'Ajouter un produit'}</h2>
                <p className="text-xs text-gray-400">Categorie parent, sous-categorie enfant, marque liee.</p>
              </div>
              <button type="button" onClick={handleClose} className="rounded-lg p-1.5 text-gray-400 transition-all hover:bg-gray-100 hover:text-gray-600">
                <CloseIcon sx={{ fontSize: 18 }} />
              </button>
            </div>

            <form id="product-form" onSubmit={handleSubmit} className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              <div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">Titre / Nom du produit *</label>
                  <input type="text" name="name" value={product.name} onChange={handleChange} required placeholder="Ex: Bioderma Sensibio H2O" className={inputClass} />
                </div>
              </div>

              <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                <div className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-900">
                  <ImageIcon sx={{ fontSize: 18 }} className="text-green-600" />
                  Classification
                </div>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-700">Categorie *</label>
                    <select
                      value={selectedCategory}
                      onChange={handleCategoryChange}
                      required
                      disabled={loadingCatalog}
                      className={inputClass}
                    >
                      <option value="">{loadingCatalog ? 'Chargement...' : 'Choisir une categorie'}</option>
                      {categories.map((category) => (
                        <option key={category._id} value={category._id}>{category.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-700">Sous-categorie *</label>
                    <select
                      value={selectedSubCategory}
                      onChange={handleSubCategoryChange}
                      required
                      className={inputClass}
                      disabled={!selectedCategory || loadingSubCategories}
                    >
                      <option value="">
                        {!selectedCategory
                          ? 'Choisir une categorie d abord'
                          : loadingSubCategories
                            ? 'Chargement...'
                            : subCategories.length === 0
                              ? 'Aucune sous-categorie'
                              : 'Choisir une sous-categorie'}
                      </option>
                      {subCategories.map((subCategory) => (
                        <option key={subCategory._id} value={subCategory._id}>{subCategory.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-700">Marque</label>
                    <select
                      name="brand"
                      value={product.brand}
                      onChange={handleChange}
                      className={inputClass}
                      disabled={!selectedCategory || loadingCatalog}
                    >
                      <option value="">
                        {!selectedCategory
                          ? 'Choisir une categorie d abord'
                          : availableBrands.length === 0
                            ? 'Aucune marque disponible'
                            : 'Choisir une marque (optionnel)'}
                      </option>
                      {availableBrands.map((brand) => (
                        <option key={brand._id} value={brand._id}>{brand.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">Prix (MAD) *</label>
                  <input type="number" name="price" value={product.price} onChange={handleChange} required min="0" step="0.01" className={inputClass} />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">Prix grossiste</label>
                  <input type="number" name="wholesalePrice" value={product.wholesalePrice ?? ''} onChange={handleChange} min="0" step="0.01" placeholder="B2B" className={inputClass} />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">Prix original</label>
                  <input type="number" name="originalPrice" value={product.originalPrice ?? ''} onChange={handleChange} min="0" step="0.01" placeholder="Optionnel" className={inputClass} />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">Stock *</label>
                  <input type="number" name="stock" value={product.stock} onChange={handleChange} required min="0" className={inputClass} />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">Description *</label>
                  <textarea name="description" value={product.description} onChange={handleChange} required rows={4} placeholder="Description detaillee du produit..." className={`${inputClass} resize-none`} />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">Ingredients</label>
                  <textarea name="ingredients" value={product.ingredients} onChange={handleChange} rows={4} placeholder="Aqua, PEG-6..." className={`${inputClass} resize-none`} />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <ImagePicker label="Image principale" preview={mainImagePreview || product.image} onChange={handleMainImageChange} />
                <ImagePicker
                  label="Galerie"
                  multiple
                  previews={[...product.images, ...galleryPreviews]}
                  onChange={handleGalleryChange}
                  onRemovePreview={(src) => setProduct((current) => ({ ...current, images: current.images.filter((image) => image !== src) }))}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-700">Tags <span className="font-normal text-gray-400">(separes par virgule)</span></label>
                <input type="text" name="tags" value={product.tags.join(', ')} onChange={handleChange} placeholder="hydratant, anti-age, bio" className={inputClass} />
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                {[
                  { name: 'isNew', label: 'Nouveau' },
                  { name: 'isFeatured', label: 'En vedette' },
                  { name: 'isActive', label: 'Actif' },
                ].map(({ name, label }) => (
                  <label key={name} className="flex cursor-pointer select-none items-center gap-2">
                    <span onClick={() => setProduct((current) => ({ ...current, [name]: !current[name] }))} className={`relative h-5 w-9 rounded-full transition-colors ${product[name] ? 'bg-green-600' : 'bg-gray-200'}`}>
                      <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${product[name] ? 'translate-x-4' : 'translate-x-0.5'}`} />
                    </span>
                    <span className="text-sm font-medium text-gray-700">{label}</span>
                  </label>
                ))}
              </div>
            </form>

            <div className="flex items-center justify-end gap-3 border-t border-gray-100 px-6 py-4">
              <button type="button" onClick={handleClose} className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50">
                Annuler
              </button>
              <button type="submit" form="product-form" disabled={saving} className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-700 disabled:bg-gray-300">
                {saving ? <div className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" /> : <AddIcon sx={{ fontSize: 16 }} />}
                {saving ? 'Sauvegarde...' : isEditing ? 'Sauvegarder' : 'Ajouter le produit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AddProduct;
