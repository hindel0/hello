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

const normalizeSubCategory = (subCategory) => {
  const obj = subCategory.toObject ? subCategory.toObject() : subCategory;
  return {
    ...obj,
    categoryId: obj.category,
  };
};

const buildSubCategoryPayload = async (req, currentId = null) => {
  const payload = {};
  const category = req.body.category || req.body.categoryId;

  if (req.body.name !== undefined) {
    payload.name = req.body.name.trim();
    payload.slug = await createUniqueSlug(SubCategory, payload.name, currentId);
  }

  if (category !== undefined) {
    if (!category) {
      const err = new Error('Categorie requise');
      err.status = 400;
      throw err;
    }

    const exists = await Category.exists({ _id: category });
    if (!exists) {
      const err = new Error('Categorie non trouvee');
      err.status = 404;
      throw err;
    }
    payload.category = category;
  }

  if (req.body.status !== undefined) {
    payload.status = req.body.status === true || req.body.status === 'true';
  }

  const uploadedImage = imageUrl(req);
  if (uploadedImage) payload.image = uploadedImage;
  if (!uploadedImage && req.body.image !== undefined) payload.image = req.body.image.trim();

  return payload;
};

const getAllSubCategories = async (req, res) => {
  try {
    const { search, category, categoryId, status } = req.query;
    const { page, limit, skip } = getPagination(req);
    const activeValue = getStatusValue(status);
    const filter = {};

    if (search) filter.name = { $regex: search, $options: 'i' };
    if (category || categoryId) filter.category = category || categoryId;
    if (activeValue !== undefined) filter.status = activeValue;

    const [subCategories, total] = await Promise.all([
      SubCategory.find(filter).populate('category').sort('name').skip(skip).limit(limit),
      SubCategory.countDocuments(filter),
    ]);

    res.json({
      subCategories: subCategories.map(normalizeSubCategory),
      ...paginationMeta(total, page, limit),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getSubCategoryById = async (req, res) => {
  try {
    const subCategory = await SubCategory.findById(req.params.id).populate('category');
    if (!subCategory) return res.status(404).json({ message: 'Sous-categorie non trouvee' });
    res.json({ subCategory: normalizeSubCategory(subCategory) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createSubCategory = async (req, res) => {
  try {
    const subCategory = await SubCategory.create(await buildSubCategoryPayload(req));
    await subCategory.populate('category');
    res.status(201).json({ subCategory: normalizeSubCategory(subCategory) });
  } catch (err) {
    res.status(err.status || 400).json({ message: err.message });
  }
};

const updateSubCategory = async (req, res) => {
  try {
    const subCategory = await SubCategory.findByIdAndUpdate(
      req.params.id,
      await buildSubCategoryPayload(req, req.params.id),
      { new: true, runValidators: true }
    ).populate('category');

    if (!subCategory) return res.status(404).json({ message: 'Sous-categorie non trouvee' });
    res.json({ subCategory: normalizeSubCategory(subCategory) });
  } catch (err) {
    res.status(err.status || 400).json({ message: err.message });
  }
};

const deleteSubCategory = async (req, res) => {
  try {
    const subCategory = await SubCategory.findByIdAndDelete(req.params.id);
    if (!subCategory) return res.status(404).json({ message: 'Sous-categorie non trouvee' });
    res.json({ message: 'Sous-categorie supprimee' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const toggleSubCategoryStatus = async (req, res) => {
  try {
    const subCategory = await SubCategory.findById(req.params.id).populate('category');
    if (!subCategory) return res.status(404).json({ message: 'Sous-categorie non trouvee' });

    subCategory.status = !subCategory.status;
    await subCategory.save();
    res.json({ subCategory: normalizeSubCategory(subCategory) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllSubCategories,
  getSubCategoryById,
  createSubCategory,
  updateSubCategory,
  deleteSubCategory,
  toggleSubCategoryStatus,
};
