const router = require('express').Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// Admin only
router.get('/', auth(['admin']), async (req, res) => {
  const users = await User.find();
  res.json(users);
});

router.put('/:id', auth(['admin']), async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(user);
});

router.delete('/:id', auth(['admin']), async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
