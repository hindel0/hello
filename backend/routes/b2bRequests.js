const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const adminOnly = require('../middleware/admin');
const {
  createB2BRequest,
  getAllB2BRequests,
  updateB2BRequestStatus,
  deleteB2BRequest,
} = require('../controllers/B2BRequestController');

// POST /api/b2b-requests — public
router.post('/', createB2BRequest);

// GET /api/b2b-requests — admin only
router.get('/', protect, adminOnly, getAllB2BRequests);

// PUT /api/b2b-requests/:id/status — admin only
router.put('/:id/status', protect, adminOnly, updateB2BRequestStatus);

router.delete('/:id', protect, adminOnly, deleteB2BRequest);

module.exports = router;
