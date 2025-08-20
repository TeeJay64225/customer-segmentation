const router = require('express').Router();
const { initiatePayment } = require('../utils/paystack');
const auth = require('../middleware/auth');

// Initiate Paystack payment
router.post('/initialize', auth(), async (req, res) => {
  const { email, amount } = req.body;
  try {
    const result = await initiatePayment(email, amount);
    res.json(result.data);
  } catch (e) {
    res.status(500).json({ error: 'Payment initiation failed', detail: e.message });
  }
});

module.exports = router;
