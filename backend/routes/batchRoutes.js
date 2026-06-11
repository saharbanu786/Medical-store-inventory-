const express = require("express");
const router = express.Router();
const { addBatch, getExpiryAlerts } = require("../controllers/batchCon");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, addBatch);
router.get("/expiry", protect, getExpiryAlerts);

module.exports = router; 