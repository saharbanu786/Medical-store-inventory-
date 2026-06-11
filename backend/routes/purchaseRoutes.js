const express = require("express");
const router = express.Router();

const { createPurchase } = require("../controllers/purchaseCon");

router.post("/sell", createPurchase);

module.exports = router;