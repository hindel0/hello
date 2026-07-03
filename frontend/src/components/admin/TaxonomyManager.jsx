import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import SaveIcon from '@mui/icons-material/Save';
import ToggleOnIcon from '@mui/icons-material/ToggleOn';
import ToggleOffIcon from '@mui/icons-material/ToggleOff';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import api from '../../lib/api';

const CONFIG = {
  categories: {
    title: 'Catégories',
    singular: 'catégorie',
    endpoint: '/categories',
    listKey: 'categories',
    fileField: 'image',
    imageField: 'image',
    searchPlaceholder: 'Rechercher une catégorie...',
  },
  subcategories: {
    title: 'Sous-catégories',
    singular: 'sous-catégorie',
    endpoint: '/subcategories',
    listKey: 'subCategories',
    fileField: 'image',
    imageField: 'image',
    searchPlaceholder: 'Rechercher une sous-catégorie...',
  },
  brands: {
    title: 'Marques',
    singular: 'marque',
    endpoint: '/brands',
    listKey: 'brands',
    fileField: 'logo',
    imageField: 'logo',
    searchPlaceholder: 'Rechercher une marque...',
  },
};

const EMPTY_FORM = {
  name: '',
  image: '',
  logo: '',
  description: '',
  categoryId: '',
  subCategoryId: '',
  status: true,
  file: null,
};

const relationId = (value) => (typeof value === 'object' && value?._id ? value._id : value || '');
const relationName = (value) => (typeof value === 'object' && value?.name ? value.name : '-');

function resolveImage(src) {
  if (!src) return '';
  if (src.startsWith('http')) return src;
  return src;
}

function ImagePreview({ src, label }) {
  return (
    <div className="w-12 h-12 rounded-xl bg-gray-100 border border-gray-200 overflow-hidden flex items-center justify-center shrink-0">
      {src ? (
        <img src={resolveImage(src)} alt={label} className="w-full h-full object-cover" />
      ) : (
        <span className="text-xs font-bold text-green-700">{label?.slice(0, 2).toUpperCase() || 'PP'}</span>
      )}
    </div>
  );
}

function ConfirmModal({ item, label, onClose, onConfirm, deleting }) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
        <div className="p-6">
          <h3 className="text-lg font-black text-gray-900">Supprimer {label}</h3>
          <p className="mt-2 text-sm text-gray-500">
            Cette action supprimera définitivement <span className="font-semibold text-gray-900">{item.name}</span>.
          </p>
        </div>
        <div className="flex justify-end gap-3 border-t border-gray-100 px-6 py-4">
          <button type="button" onClick={onClose} className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
            Annuler
          </button>
          <button type="button" onClick={onConfirm} disabled={deleting} className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:bg-gray-300">
            {deleting ? 'Suppression...' : 'Supprimer'}
          </button>
        </div>
      </div>
    </div>
  );
}

function TaxonomyForm({ type, item, categories, subCategories, onClose, onSaved }) {
  const config = CONFIG[type];
  const [form, setForm] = useState(() => ({
    ...EMPTY_FORM,
    ...item,
    categoryId: relationId(item?.categoryId || item?.category),
    subCategoryId: relationId(item?.subCategoryId || item?.subCategory),
    status: item?.status ?? true,
  }));
  const [preview, setPreview] = useState(resolveImage(item?.[config.imageField]) || '');
  const [saving, setSaving] = useState(false);

  const filteredSubCategories = useMemo(() => {
    if (!form.categoryId) return subCategories;
    return subCategories.filter((sub) => relationId(sub.categoryId || sub.category) === form.categoryId);
  }, [form.categoryId, subCategories]);

  const handleChange = (event) => {
    const { name, value, type: inputType, checked } = event.target;
    setForm((current) => {
      const next = { ...current, [name]: inputType === 'checkbox' ? checked : value };
      if (name === 'categoryId' && current.categoryId !== value) next.subCategoryId = '';
      return next;
    });
  };

  const handleFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setForm((current) => ({ ...current, file }));
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    const data = new FormData();
    data.append('name', form.name);
    data.append('status', String(form.status));
    if (type === 'subcategories') data.append('categoryId', form.categoryId);
    if (type === 'brands') {
      data.append('description', form.description || '');
      data.append('categoryId', form.categoryId || '');
      data.append('subCategoryId', form.subCategoryId || '');
    }
    if (form.file) data.append(config.fileField, form.file);
    if (!form.file && form[config.imageField]) data.append(config.imageField, form[config.imageField]);

    try {
      if (item?._id) {
        await api.put(`${config.endpoint}/${item._id}`, data);
        toast.success(`${config.singular} mise à jour`);
      } else {
        await api.post(config.endpoint, data);
        toast.success(`${config.singular} créée`);
      }
      onSaved();
      onClose();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur de sauvegarde');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="flex max-h-[92vh] w-full max-w-2xl flex-col rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h3 className="text-lg font-black text-gray-900">{item?._id ? 'Modifier' : 'Créer'} {config.singular}</h3>
          <button type="button" onClick={onClose} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
            <CloseIcon sx={{ fontSize: 18 }} />
          </button>
        </div>

        <form id={`${type}-form`} onSubmit={handleSubmit} className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-gray-700">Nom *</label>
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20"
            />
          </div>

          {type !== 'categories' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-700">Catégorie {type === 'subcategories' ? '*' : ''}</label>
                <select
                  name="categoryId"
                  required={type === 'subcategories'}
                  value={form.categoryId}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                >
                  <option value="">Sélectionner...</option>
                  {categories.map((category) => (
                    <option key={category._id} value={category._id}>{category.name}</option>
                  ))}
                </select>
              </div>

              {type === 'brands' && (
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">Sous-catégorie</label>
                  <select
                    name="subCategoryId"
                    value={form.subCategoryId}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                  >
                    <option value="">Sélectionner...</option>
                    {filteredSubCategories.map((subCategory) => (
                      <option key={subCategory._id} value={subCategory._id}>{subCategory.name}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          {type === 'brands' && (
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-gray-700">Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20"
              />
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[auto,1fr] sm:items-end">
            <ImagePreview src={preview} label={form.name} />
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-gray-700">{type === 'brands' ? 'Logo' : 'Image'}</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFile}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-green-50 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-green-700"
              />
            </div>
          </div>

          <label className="flex items-center gap-3">
            <input type="checkbox" name="status" checked={form.status} onChange={handleChange} className="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500" />
            <span className="text-sm font-semibold text-gray-700">Actif</span>
          </label>
        </form>

        <div className="flex justify-end gap-3 border-t border-gray-100 px-6 py-4">
          <button type="button" onClick={onClose} className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">
            Annuler
          </button>
          <button type="submit" form={`${type}-form`} disabled={saving} className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:bg-gray-300">
            <SaveIcon sx={{ fontSize: 16 }} />
            {saving ? 'Sauvegarde...' : 'Sauvegarder'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function TaxonomyManager({ type }) {
  const config = CONFIG[type];
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [formItem, setFormItem] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadRelations = async () => {
    const [categoryRes, subCategoryRes] = await Promise.all([
      api.get('/categories?limit=500'),
      api.get('/subcategories?limit=500'),
    ]);
    setCategories(categoryRes.data?.categories || []);
    setSubCategories(subCategoryRes.data?.subCategories || []);
  };

  const loadItems = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: '8' });
      if (search) params.set('search', search);
      if (status) params.set('status', status);
      if ((type === 'subcategories' || type === 'brands') && categoryFilter) params.set('categoryId', categoryFilter);
      const response = await api.get(`${config.endpoint}?${params.toString()}`);
      setItems(response.data?.[config.listKey] || []);
      setPages(response.data?.pages || 1);
      setTotal(response.data?.total || 0);
    } catch (err) {
      toast.error(err?.response?.data?.message || `Erreur de chargement ${config.title.toLowerCase()}`);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadRelations().catch(() => toast.error('Erreur de chargement des relations'));
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadItems();
    }, 250);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, search, status, categoryFilter, page]);

  const openCreate = () => {
    setFormItem(null);
    setShowForm(true);
  };

  const openEdit = (item) => {
    setFormItem(item);
    setShowForm(true);
  };

  const handleToggle = async (item) => {
    try {
      await api.patch(`${config.endpoint}/${item._id}/status`);
      toast.success('Statut mis à jour');
      loadItems();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur de mise à jour');
    }
  };

  const handleDelete = async () => {
    if (!deleteItem) return;
    setDeleting(true);
    try {
      await api.delete(`${config.endpoint}/${deleteItem._id}`);
      toast.success(`${config.singular} supprimée`);
      setDeleteItem(null);
      loadItems();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur de suppression');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-card lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-lg font-black text-gray-900">{config.title}</h2>
          <p className="text-sm text-gray-500">{total} éléments</p>
        </div>
        <button type="button" onClick={openCreate} className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700">
          <AddIcon sx={{ fontSize: 16 }} />
          Ajouter
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1fr,180px,220px]">
        <div className="relative">
          <SearchIcon sx={{ fontSize: 16 }} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder={config.searchPlaceholder}
            className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20"
          />
        </div>
        <select value={status} onChange={(event) => {
          setStatus(event.target.value);
          setPage(1);
        }} className="rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm focus:border-green-400 focus:outline-none">
          <option value="">Tous les statuts</option>
          <option value="active">Actifs</option>
          <option value="inactive">Inactifs</option>
        </select>
        {(type === 'subcategories' || type === 'brands') && (
          <select value={categoryFilter} onChange={(event) => {
            setCategoryFilter(event.target.value);
            setPage(1);
          }} className="rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm focus:border-green-400 focus:outline-none">
            <option value="">Toutes les catégories</option>
            {categories.map((category) => (
              <option key={category._id} value={category._id}>{category.name}</option>
            ))}
          </select>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-100 bg-gray-50">
              <tr>
                <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Nom</th>
                <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Slug</th>
                {type !== 'categories' && <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Catégorie</th>}
                {type === 'brands' && <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Sous-catégorie</th>}
                <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Statut</th>
                <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan={type === 'brands' ? 6 : type === 'categories' ? 4 : 5} className="px-5 py-10 text-center text-gray-500">Chargement...</td></tr>
              ) : items.length === 0 ? (
                <tr><td colSpan={type === 'brands' ? 6 : type === 'categories' ? 4 : 5} className="px-5 py-10 text-center text-gray-500">Aucun élément trouvé</td></tr>
              ) : items.map((item) => (
                <tr key={item._id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      {type === 'brands' && <ImagePreview src={item[config.imageField]} label={item.name} />}
                      <div>
                        <p className="font-semibold text-gray-900">{item.name}</p>
                        {type === 'brands' && item.description && <p className="max-w-xs truncate text-xs text-gray-400">{item.description}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-gray-500">{item.slug}</td>
                  {type !== 'categories' && <td className="px-5 py-4 text-gray-600">{relationName(item.categoryId || item.category)}</td>}
                  {type === 'brands' && <td className="px-5 py-4 text-gray-600">{relationName(item.subCategoryId || item.subCategory)}</td>}
                  <td className="px-5 py-4">
                    <button type="button" onClick={() => handleToggle(item)} className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${item.status ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {item.status ? <ToggleOnIcon sx={{ fontSize: 16 }} /> : <ToggleOffIcon sx={{ fontSize: 16 }} />}
                      {item.status ? 'Actif' : 'Inactif'}
                    </button>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button type="button" onClick={() => openEdit(item)} className="rounded-lg p-1.5 text-gray-400 hover:bg-green-50 hover:text-green-600">
                        <EditIcon sx={{ fontSize: 16 }} />
                      </button>
                      <button type="button" onClick={() => setDeleteItem(item)} className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600">
                        <DeleteIcon sx={{ fontSize: 16 }} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 px-5 py-4">
          <p className="text-xs text-gray-500">Page {page} sur {pages}</p>
          <div className="flex gap-2">
            <button type="button" disabled={page <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))} className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:text-gray-300">
              <KeyboardArrowLeftIcon sx={{ fontSize: 18 }} />
            </button>
            <button type="button" disabled={page >= pages} onClick={() => setPage((current) => Math.min(pages, current + 1))} className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:text-gray-300">
              <KeyboardArrowRightIcon sx={{ fontSize: 18 }} />
            </button>
          </div>
        </div>
      </div>

      {showForm && (
        <TaxonomyForm
          type={type}
          item={formItem}
          categories={categories}
          subCategories={subCategories}
          onClose={() => setShowForm(false)}
          onSaved={() => {
            loadRelations();
            loadItems();
          }}
        />
      )}
      <ConfirmModal item={deleteItem} label={config.singular} onClose={() => setDeleteItem(null)} onConfirm={handleDelete} deleting={deleting} />
    </div>
  );
}
