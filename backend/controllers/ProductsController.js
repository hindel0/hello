const Product = require('../models/Product');
const Category = require('../models/Category');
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

const buildProductPayload = async (body, files = null) => {
  const payload = { ...body };

  if (body.categories !== undefined) {
    payload.categories = toArray(body.categories);
    const firstCategoryId = payload.categories[0];
    if (firstCategoryId && mongoose.Types.ObjectId.isValid(firstCategoryId)) {
      const firstCategory = await Category.findById(firstCategoryId).select('name');
      payload.category = firstCategory?.name || payload.category || '';
    }
  }

  if (body.subCategories !== undefined) {
    payload.subCategories = toArray(body.subCategories);
  }

  if (body.brand !== undefined) {
    payload.brand = body.brand || null;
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
    if (category) {
      filter[mongoose.Types.ObjectId.isValid(category) ? 'categories' : 'category'] =
        mongoose.Types.ObjectId.isValid(category)
          ? category
          : { $regex: category, $options: 'i' };
    }
    if (brand && mongoose.Types.ObjectId.isValid(brand)) filter.brand = brand;
    if (subCategory && mongoose.Types.ObjectId.isValid(subCategory)) filter.subCategories = subCategory;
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
    const product = await Product.create(await buildProductPayload(req.body, req.files));
    await product.populate(productPopulate);
    res.status(201).json({ product });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT /api/products/:id — admin only
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, await buildProductPayload(req.body, req.files), {
      new: true, runValidators: true,
    }).populate(productPopulate);
    if (!product) return res.status(404).json({ message: 'Produit non trouvé' });
    res.json({ product });
  } catch (err) {
    res.status(400).json({ message: err.message });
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

module.exports = {getAllProduct, getProductById, createProduct , updateProduct, deleteProduct, createReviews };
