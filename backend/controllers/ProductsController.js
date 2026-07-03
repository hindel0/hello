const Product = require('../models/Product');
const Category = require('../models/Category');
const SubCategory = require('../models/SubCategory');
const Brand = require('../models/Brand');
const mongoose = require('mongoose');
const { uploadedFieldUrls } = require('../middleware/upload');

const productPopulate = [
  { path: 'categories' },
  { path: 'subCategories' },
  { path: 'brand' },
];

const toArray = (value) => {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (typeof value === 'string') {
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

const isBlank = (value) => value === undefined || value === null || value === '';

const toNumber = (value, fallback = undefined) => {
  if (isBlank(value)) return fallback;
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
};

const toBoolean = (value, fallback = undefined) => {
  if (value === true || value === 'true') return true;
  if (value === false || value === 'false') return false;
  return fallback;
};

const assertValidObjectIds = (ids, label) => {
  const invalid = ids.find((id) => !mongoose.Types.ObjectId.isValid(id));
  if (invalid) {
    const err = new Error(`${label} invalide`);
    err.status = 400;
    throw err;
  }
};

const resolveCategoryFilter = async (category) => {
  if (!category) return null;
  if (mongoose.Types.ObjectId.isValid(category)) return { categories: category };

  const categoryDoc = await Category.findOne({ slug: category }).select('_id name');
  if (categoryDoc) return { categories: categoryDoc._id };

  return { category: { $regex: category, $options: 'i' } };
};

const resolveSubCategoryFilter = async (subCategory) => {
  if (!subCategory) return null;
  if (mongoose.Types.ObjectId.isValid(subCategory)) return { subCategories: subCategory };

  const subCategoryDoc = await SubCategory.findOne({ slug: subCategory }).select('_id');
  if (subCategoryDoc) return { subCategories: subCategoryDoc._id };

  return null;
};

const buildProductPayload = async (body, files = null) => {
  const payload = { ...body };

  if (body.categories !== undefined) {
    payload.categories = toArray(body.categories);
    assertValidObjectIds(payload.categories, 'Categorie');
    const firstCategoryId = payload.categories[0];
    if (firstCategoryId) {
      const firstCategory = await Category.findById(firstCategoryId).select('name');
      payload.category = firstCategory?.name || payload.category || '';
    }
  }

  if (body.subCategories !== undefined) {
    payload.subCategories = toArray(body.subCategories);
    assertValidObjectIds(payload.subCategories, 'Sous-categorie');
  }

  if (body.brand !== undefined) {
    payload.brand = body.brand || null;
    if (payload.brand) assertValidObjectIds([payload.brand], 'Marque');
  }

  ['price', 'wholesalePrice', 'originalPrice', 'stock', 'rating', 'numReviews'].forEach((field) => {
    if (body[field] !== undefined) {
      payload[field] = ['originalPrice', 'wholesalePrice'].includes(field) && isBlank(body[field])
        ? null
        : toNumber(body[field], ['originalPrice', 'wholesalePrice'].includes(field) ? null : undefined);
    }
  });

  ['isNew', 'isFeatured', 'isActive'].forEach((field) => {
    if (body[field] !== undefined) {
      payload[field] = toBoolean(body[field], body[field]);
    }
  });

  if (body.tags !== undefined) {
    payload.tags = toArray(body.tags);
  }

  const mainImage = files?.image?.[0];
  if (mainImage) {
    payload.image = `/uploads/taxonomy/${mainImage.filename}`;
  }

  const uploadedImages = files ? uploadedFieldUrls({ files }, 'images') : [];
  if (uploadedImages.length > 0) {
    const existingImages = toArray(body.images);
    payload.images = [...existingImages, ...uploadedImages];
  } else if (body.images !== undefined) {
    payload.images = toArray(body.images);
  }

  return payload;
};

const validateProductRelations = async (payload, requireRelations = false) => {
  const categories = toArray(payload.categories);
  const subCategories = toArray(payload.subCategories);
  const brand = payload.brand || null;

  if (requireRelations && categories.length === 0) {
    const err = new Error('Categorie requise');
    err.status = 400;
    throw err;
  }

  if (requireRelations && subCategories.length === 0) {
    const err = new Error('Sous-categorie requise');
    err.status = 400;
    throw err;
  }

  if (categories.length > 0) {
    const categoryCount = await Category.countDocuments({ _id: { $in: categories } });
    if (categoryCount !== categories.length) {
      const err = new Error('Categorie non trouvee');
      err.status = 404;
      throw err;
    }
  }

  if (categories.length > 0 && subCategories.length > 0) {
    const subCategoryDocs = await SubCategory.find({ _id: { $in: subCategories } }).select('category');
    const categorySet = new Set(categories.map((category) => category.toString()));
    const allBelongToSelectedCategory = subCategoryDocs.length === subCategories.length &&
      subCategoryDocs.every((subCategory) => categorySet.has(subCategory.category.toString()));

    if (!allBelongToSelectedCategory) {
      const err = new Error('La sous-categorie doit appartenir a la categorie selectionnee');
      err.status = 400;
      throw err;
    }
  }

  if (brand) {
    const brandFilter = { _id: brand };
    if (categories.length > 0) brandFilter.$or = [{ category: null }, { category: { $in: categories } }];
    if (subCategories.length > 0) {
      brandFilter.$and = [
        ...(brandFilter.$and || []),
        { $or: [{ subCategory: null }, { subCategory: { $in: subCategories } }] },
      ];
    }

    const brandExists = await Brand.exists(brandFilter);
    if (!brandExists) {
      const err = new Error('Marque non trouvee pour cette categorie');
      err.status = 404;
      throw err;
    }
  }
};



// GET /api/products — public, with search/filter/sort/pagination


const getAllProduct = async (req, res) => {
  try {
    const {
      search, category, subCategory, brand, minPrice, maxPrice,
      sort = '-createdAt', page = 1, limit = 900,
      promo, inStock, isFeatured,
    } = req.query;

    const filter = { isActive: true };

    if (search) filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
    const categoryFilter = await resolveCategoryFilter(category);
    if (categoryFilter) Object.assign(filter, categoryFilter);

    if (brand && mongoose.Types.ObjectId.isValid(brand)) filter.brand = brand;

    const subCategoryFilter = await resolveSubCategoryFilter(subCategory);
    if (subCategoryFilter) Object.assign(filter, subCategoryFilter);

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (promo === 'true') filter.originalPrice = { $ne: null };
    if (inStock === 'true') filter.stock = { $gt: 0 };
    if (isFeatured === 'true') filter.isFeatured = true;

    const sortMap = {
      popular: '-numReviews',
      newest: '-createdAt',
      price_asc: 'price',
      price_desc: '-price',
      rating: '-rating',
    };
    const sortField = sortMap[sort] || sort;

    const skip = (Number(page) - 1) * Number(limit);
    const [products, total] = await Promise.all([
      Product.find(filter).populate(productPopulate).sort(sortField).skip(skip).limit(Number(limit)),
      Product.countDocuments(filter),
    ]);

    res.json({
      products,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/products/:id
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate(productPopulate);
    if (!product) return res.status(404).json({ message: 'Produit non trouvé' });
    res.json({ product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/products — admin only
const createProduct = async (req, res) => {
  try {
    const payload = await buildProductPayload(req.body, req.files);
    await validateProductRelations(payload, true);
    const product = await Product.create(payload);
    await product.populate(productPopulate);
    res.status(201).json({ product });
  } catch (err) {
    res.status(err.status || 400).json({ message: err.message });
  }
};

// PUT /api/products/:id — admin only
const updateProduct = async (req, res) => {
  try {
    const payload = await buildProductPayload(req.body, req.files);
    await validateProductRelations(payload, false);
    const product = await Product.findByIdAndUpdate(req.params.id, payload, {
      new: true, runValidators: true,
    }).populate(productPopulate);
    if (!product) return res.status(404).json({ message: 'Produit non trouvé' });
    res.json({ product });
  } catch (err) {
    res.status(err.status || 400).json({ message: err.message });
  }
};

// DELETE /api/products/:id — admin only
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!product) return res.status(404).json({ message: 'Produit non trouvé' });
    res.json({ message: 'Produit supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/products/:id/reviews — authenticated
const createReviews = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Produit non trouvé' });

    const alreadyReviewed = product.reviews.find(
      r => r.user.toString() === req.user._id.toString()
    );
    if (alreadyReviewed) return res.status(400).json({ message: 'Vous avez déjà évalué ce produit' });

    product.reviews.push({ user: req.user._id, name: req.user.name, rating: Number(rating), comment });
    await product.save();
    res.status(201).json({ message: 'Avis ajouté' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/products/featured — public
const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({ isFeatured: true, isActive: true }).populate(productPopulate);
    res.json({ products });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/products/:id/featured — admin only
const toggleProductFeatured = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Produit non trouvé' });

    product.isFeatured = req.body.isFeatured !== undefined ? toBoolean(req.body.isFeatured) : !product.isFeatured;
    await product.save();

    res.json({ product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllProduct,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  createReviews,
  getFeaturedProducts,
  toggleProductFeatured,
};
