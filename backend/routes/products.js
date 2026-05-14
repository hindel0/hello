const express = require('express');
const router = express.Router();

const protect = require('../middleware/auth');
const adminOnly = require('../middleware/admin');
const { upload } = require('../middleware/upload');

const {getAllProduct, getProductById, createProduct , updateProduct, deleteProduct, createReviews } = require('../controllers/ProductsController')


// GET /api/products — public, with search/filter/sort/pagination
router.get('/', getAllProduct);

// GET /api/products/:id
router.get('/:id', getProductById);

// POST /api/products — admin only
router.post(
  '/',
  protect,
  adminOnly,
  upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'images', maxCount: 8 },
  ]),
  createProduct
);

// PUT /api/products/:id — admin only
router.put(
  '/:id',
  protect,
  adminOnly,
  upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'images', maxCount: 8 },
  ]),
  updateProduct
);

// DELETE /api/products/:id — admin only
router.delete('/:id', protect, adminOnly, deleteProduct);

// POST /api/products/:id/reviews — authenticated
router.post('/:id/reviews', protect, createReviews);

module.exports = router;
