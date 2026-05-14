const Category = require('../models/Category');
const SubCategory = require('../models/SubCategory');
const { createUniqueSlug } = require('../services/slugService');
const { imageUrl } = require('../middleware/upload');

const getStatusValue = (status) => {
  if (status === 'active') return true;
  if (status === 'inactive') return false;
  return undefined;
};

const getPagination = (req) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(req.query.limit) || 100, 1), 500);
  return { page, limit, skip: (page - 1) * limit };
};

const paginationMeta = (total, page, limit) => ({
  total,
  page,
  limit,
  pages: Math.ceil(total / limit) || 1,
});

const buildCategoryPayload = async (req, currentId = null) => {
  const payload = {};

  if (req.body.name !== undefined) {
    payload.name = req.body.name.trim();
    payload.slug = await createUniqueSlug(Category, payload.name, currentId);
  }

  if (req.body.status !== undefined) {
    payload.status = req.body.status === true || req.body.status === 'true';
  }

  const uploadedImage = imageUrl(req);
  if (uploadedImage) payload.image = uploadedImage;
  if (!uploadedImage && req.body.image !== undefined) payload.image = req.body.image.trim();

  return payload;
};

const withSubCategories = async (categories, subCategoryStatus) => {
  const ids = categories.map((category) => category._id);
  const filter = { category: { $in: ids } };
  if (subCategoryStatus !== undefined) filter.status = subCategoryStatus;

  const subCategories = await SubCategory.find(filter).sort('name');
  const grouped = subCategories.reduce((acc, subCategory) => {
    const key = subCategory.category.toString();
    acc[key] = acc[key] || [];
    acc[key].push(subCategory);
    return acc;
  }, {});

  return categories.map((category) => ({
    ...category.toObject(),
    subCategories: grouped[category._id.toString()] || [],
  }));
};

const getAllCategories = async (req, res) => {
  try {
    const { search, status } = req.query;
    const { page, limit, skip } = getPagination(req);
    const activeValue = getStatusValue(status);
    const filter = {};

    if (search) filter.name = { $regex: search, $options: 'i' };
    if (activeValue !== undefined) filter.status = activeValue;

    const [categories, total] = await Promise.all([
      Category.find(filter).sort('name').skip(skip).limit(limit),
      Category.countDocuments(filter),
    ]);

    res.json({
      categories: await withSubCategories(categories, activeValue),
      ...paginationMeta(total, page, limit),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: 'Categorie non trouvee' });

    const [categoryWithSubCategories] = await withSubCategories([category]);
    res.json({ category: categoryWithSubCategories });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createCategory = async (req, res) => {
  try {
    const category = await Category.create(await buildCategoryPayload(req));
    res.status(201).json({ category });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const updateCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      await buildCategoryPayload(req, req.params.id),
      { new: true, runValidators: true }
    );

    if (!category) return res.status(404).json({ message: 'Categorie non trouvee' });
    res.json({ category });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const hasSubCategories = await SubCategory.exists({ category: req.params.id });
    if (hasSubCategories) {
      return res.status(400).json({ message: 'Impossible de supprimer une categorie qui contient des sous-categories' });
    }

    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ message: 'Categorie non trouvee' });
    res.json({ message: 'Categorie supprimee' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const toggleCategoryStatus = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: 'Categorie non trouvee' });

    category.status = !category.status;
    await category.save();
    res.json({ category });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
  toggleCategoryStatus,
};
