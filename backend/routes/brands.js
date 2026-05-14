const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const adminOnly = require('../middleware/admin');
const { upload } = require('../middleware/upload');
const { validateRequired } = require('../middleware/validate');
const {
  getAllBrands,
  getBrandById,
  createBrand,
  updateBrand,
  deleteBrand,
  toggleBrandStatus,
} = require('../controllers/BrandController');

router.get('/', getAllBrands);
router.get('/:id', getBrandById);
router.post('/', protect, adminOnly, upload.single('logo'), validateRequired(['name']), createBrand);
router.put('/:id', protect, adminOnly, upload.single('logo'), updateBrand);
router.patch('/:id/status', protect, adminOnly, toggleBrandStatus);
router.delete('/:id', protect, adminOnly, deleteBrand);

module.exports = router;
