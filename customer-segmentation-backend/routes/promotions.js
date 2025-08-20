// customer-segmentation-backend/routes/promotions.js
const express = require("express");
const router = express.Router();
const promotionsController = require("../controllers/promotionsController");

// Routes
router.post("/", promotionsController.createPromotion);
router.get("/", promotionsController.getPromotions);
router.get("/:id", promotionsController.getPromotionById);
router.delete("/:id", promotionsController.deletePromotion);

module.exports = router;
