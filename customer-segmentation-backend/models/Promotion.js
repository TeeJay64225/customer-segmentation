const mongoose = require("mongoose");

const promotionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  segment: { type: String, required: true },
  discount: { type: Number, required: true },
  validUntil: { type: Date, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Promotion", promotionSchema);
