// routes/purchaseHistory.js
const router = require('express').Router();
const auth = require('../middleware/auth');

// Dummy data for now
const purchases = [
  { id: 1, customer_id: "12383.0", product: "Laptop", amount: 1850.56, date: "2024-03-10" },
  { id: 2, customer_id: "12384.0", product: "Phone", amount: 585.27, date: "2024-03-12" },
];

// GET all purchase history
router.get('/', auth(), async (req, res) => {
  try {
    res.json(purchases);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch purchase history.' });
  }
});

module.exports = router;
