//routes/campaigns.js
const router = require('express').Router();
const Campaign = require('../models/Campaign');
const auth = require('../middleware/auth');

// GET all campaigns (admin or user)
router.get('/', auth(), async (req, res) => {
  const campaigns = await Campaign.find().populate('createdBy', 'name email');
  res.json(campaigns);
});

// CREATE campaign (admin only)
router.post('/', auth(['admin']), async (req, res) => {
  const campaign = await Campaign.create({
    ...req.body,
    createdBy: req.user.id,
  });
  res.status(201).json(campaign);
});

module.exports = router;
