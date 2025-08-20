const mongoose = require('mongoose');

const campaignSchema = new mongoose.Schema({
  title: String,
  message: String,
  segment: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Campaign', campaignSchema);
