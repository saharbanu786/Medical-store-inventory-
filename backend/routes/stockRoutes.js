const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  getStock,
  getLowStock,
  getExpiringSoon,
  getDailySales,
} = require("../controllers/stockCon");

// Routes
router.get("/", protect, getStock);
router.get("/low-stock", protect, getLowStock);
router.get("/expiring-soon", protect, getExpiringSoon);
router.get("/daily-sales", protect, getDailySales);

module.exports = router;
