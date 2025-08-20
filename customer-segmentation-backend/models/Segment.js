// models/Segment.js
const mongoose = require('mongoose');

const segmentSchema = new mongoose.Schema({
  customer_id: { type: String, required: true },
  Recency: Number,
  Frequency: Number,
  Monetary: Number,
  Segment: Number,
  Segment_Label: String,
});

module.exports = mongoose.model('Segment', segmentSchema);
