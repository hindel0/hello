const Brand = require('../models/Brand');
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

const buildBrandPayload = async (req, currentId = null) => {
  const payload = {};

  if (req.body.name !== undefined) {
    payload.name = req.body.name.trim();
    payload.slug = await createUniqueSlug(Brand, payload.name, currentId);
  }

  if (req.body.status !== undefined) {
    payload.status = req.body.status === true || req.body.status === 'true';
  }

  const uploadedLogo = imageUrl(req);
  if (uploadedLogo) payload.logo = uploadedLogo;
  if (!uploadedLogo && req.body.logo !== undefined) payload.logo = req.body.logo.trim();

  return payload;
};

const getAllBrands = async (req, res) => {
  try {
    const { search, status } = req.query;
    const { page, limit, skip } = getPagination(req);
    const activeValue = getStatusValue(status);
    const filter = {};

    if (search) filter.name = { $regex: search, $options: 'i' };
    if (activeValue !== undefined) filter.status = activeValue;

    const [brands, total] = await Promise.all([
      Brand.find(filter).sort('name').skip(skip).limit(limit),
      Brand.countDocuments(filter),
    ]);

    res.json({ brands, ...paginationMeta(total, page, limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getBrandById = async (req, res) => {
  try {
    const brand = await Brand.findById(req.params.id);
    if (!brand) return res.status(404).json({ message: 'Marque non trouvee' });
    res.json({ brand });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createBrand = async (req, res) => {
  try {
    const brand = await Brand.create(await buildBrandPayload(req));
    res.status(201).json({ brand });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const updateBrand = async (req, res) => {
  try {
    const brand = await Brand.findByIdAndUpdate(
      req.params.id,
      await buildBrandPayload(req, req.params.id),
      { new: true, runValidators: true }
    );

    if (!brand) return res.status(404).json({ message: 'Marque non trouvee' });
    res.json({ brand });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const deleteBrand = async (req, res) => {
  try {
    const brand = await Brand.findByIdAndDelete(req.params.id);
    if (!brand) return res.status(404).json({ message: 'Marque non trouvee' });
    res.json({ message: 'Marque supprimee' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const toggleBrandStatus = async (req, res) => {
  try {
    const brand = await Brand.findById(req.params.id);
    if (!brand) return res.status(404).json({ message: 'Marque non trouvee' });

    brand.status = !brand.status;
    await brand.save();
    res.json({ brand });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllBrands,
  getBrandById,
  createBrand,
  updateBrand,
  deleteBrand,
  toggleBrandStatus,
};
