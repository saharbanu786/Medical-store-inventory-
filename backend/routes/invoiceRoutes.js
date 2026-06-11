const express = require("express");
const router = express.Router();
const { createInvoice } = require("../controllers/invoiceCon");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createInvoice);

module.exports = router;