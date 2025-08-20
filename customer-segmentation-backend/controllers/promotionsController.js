// controllers/promotionsController.js
const Promotion = require("../models/Promotion");

// Create a new promotion
exports.createPromotion = async (req, res) => {
  try {
    const { title, description, segment, discount, validUntil } = req.body;

    // Validation
    if (!title || !description || !segment || !discount || !validUntil) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const promotion = new Promotion({
      title,
      description,
      segment,
      discount,
      validUntil,
    });

    await promotion.save();
    res.status(201).json(promotion);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all promotions
exports.getPromotions = async (req, res) => {
  try {
    const promotions = await Promotion.find().sort({ createdAt: -1 });
    res.json(promotions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single promotion
exports.getPromotionById = async (req, res) => {
  try {
    const promotion = await Promotion.findById(req.params.id);
    if (!promotion) return res.status(404).json({ message: "Promotion not found" });
    res.json(promotion);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete promotion
exports.deletePromotion = async (req, res) => {
  try {
    const promotion = await Promotion.findByIdAndDelete(req.params.id);
    if (!promotion) return res.status(404).json({ message: "Promotion not found" });
    res.json({ message: "Promotion deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
