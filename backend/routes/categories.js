const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const adminOnly = require('../middleware/admin');
const { upload } = require('../middleware/upload');
const { validateRequired } = require('../middleware/validate');
const {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
  toggleCategoryStatus,
} = require('../controllers/CategoryController');

router.get('/', getAllCategories);
router.get('/:id', getCategoryById);
router.post('/', protect, adminOnly, upload.single('image'), validateRequired(['name']), createCategory);
router.put('/:id', protect, adminOnly, upload.single('image'), updateCategory);
router.patch('/:id/status', protect, adminOnly, toggleCategoryStatus);
router.delete('/:id', protect, adminOnly, deleteCategory);

module.exports = router;
