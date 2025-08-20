// routes/purchases.js
const router = require('express').Router();
const Purchase = require('../models/Purchase'); // ✅ Use correct model name
const requireAuth = require('../middleware/auth'); // Authentication middleware

// GET /api/purchases (Protected Route for both users and admins)
router.get('/', requireAuth(['user', 'admin']), async (req, res) => {
  try {
    const purchases = await Purchase.find();
    res.json(purchases);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
