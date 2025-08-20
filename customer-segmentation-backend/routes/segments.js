// routes/segments.js
const router = require('express').Router();
const Segment = require('../models/Segment');
const auth = require('../middleware/auth');

// GET all segments
router.get('/', auth(), async (req, res) => {
  try {
    const segments = await Segment.find();
    res.json(segments);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch segments.' });
  }
});

// GET a specific customer's segment
//params means parameters
router.get('/:customerId', auth(), async (req, res) => {
  try {
    const segment = await Segment.findOne({ customer_id: req.params.customerId });
    if (!segment) {
      return res.status(404).json({ error: 'Segment not found.' });
    }
    res.json(segment);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch segment.' });
  }
});

module.exports = router;
