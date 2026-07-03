const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const adminOnly = require('../middleware/admin');
const { upload } = require('../middleware/upload');
const {
  getDoubleBanners,
  addDoubleBannerSlide,
  deleteDoubleBannerSlide,
  getPopularCategories,
  updatePopularCategoryImage,
} = require('../controllers/PromotionsController');

// GET /api/promotions/double-banners - public
router.get('/double-banners', getDoubleBanners);

// POST /api/promotions/double-banners/add - admin only, single slide upload
router.post(
  '/double-banners/add',
  protect,
  adminOnly,
  upload.single('image'),
  addDoubleBannerSlide
);

// DELETE /api/promotions/double-banners/:side/:slideId - admin only
router.delete(
  '/double-banners/:side/:slideId',
  protect,
  adminOnly,
  deleteDoubleBannerSlide
);

// GET /api/promotions/popular-categories - public
router.get('/popular-categories', getPopularCategories);

// PUT /api/promotions/popular-categories/:id/image - admin only, update category image
router.put(
  '/popular-categories/:id/image',
  protect,
  adminOnly,
  upload.single('image'),
  updatePopularCategoryImage
);

module.exports = router;
