const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const adminOnly = require('../middleware/admin');
const { getSettings, updateSettings } = require('../controllers/StoreSettingsController');

// GET /api/settings — public
router.get('/', getSettings);

// PUT /api/settings — admin only
router.put('/', protect, adminOnly, updateSettings);

module.exports = router;
