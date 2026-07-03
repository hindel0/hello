const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const adminOnly = require('../middleware/admin');
const { upload } = require('../middleware/upload');
const {
  createPromoBanner,
  getAllPromoBanners,
  deletePromoBanner,
} = require('../controllers/PromoBannerController');

// GET /api/promo-banners — public
router.get('/', getAllPromoBanners);

// POST /api/promo-banners — admin only, file upload named 'image'
router.post('/', protect, adminOnly, upload.single('image'), createPromoBanner);

// DELETE /api/promo-banners/:id — admin only
router.delete('/:id', protect, adminOnly, deletePromoBanner);

module.exports = router;
