// routes/analytics.js
const router = require('express').Router();
const requireAuth = require('../middleware/auth');

// Dummy analytics endpoint (you can customize with DB later)
router.get('/', requireAuth(['admin']), async (req, res) => {
  try {
    res.json({
      totalUsers: 150,
      totalCampaigns: 8,
      totalSegments: 4
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
