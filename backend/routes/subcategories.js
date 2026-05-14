const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const adminOnly = require('../middleware/admin');
const { upload } = require('../middleware/upload');
const { validateRequired, validateOptionalObjectIds } = require('../middleware/validate');
const {
  getAllSubCategories,
  getSubCategoryById,
  createSubCategory,
  updateSubCategory,
  deleteSubCategory,
  toggleSubCategoryStatus,
} = require('../controllers/SubCategoryController');

router.get('/', getAllSubCategories);
router.get('/:id', getSubCategoryById);
router.post(
  '/',
  protect,
  adminOnly,
  upload.single('image'),
  validateRequired(['name']),
  validateOptionalObjectIds(['category', 'categoryId']),
  createSubCategory
);
router.put('/:id', protect, adminOnly, upload.single('image'), validateOptionalObjectIds(['category', 'categoryId']), updateSubCategory);
router.patch('/:id/status', protect, adminOnly, toggleSubCategoryStatus);
router.delete('/:id', protect, adminOnly, deleteSubCategory);

module.exports = router;
