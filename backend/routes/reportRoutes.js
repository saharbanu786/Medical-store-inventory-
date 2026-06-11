const express = require("express");
const router = express.Router();

const { protect, admin } = require("../middleware/authMiddleware");
const { getDashboardData } = require("../controllers/reportCon");

router.get("/dashboard", protect, admin, getDashboardData);

module.exports = router;