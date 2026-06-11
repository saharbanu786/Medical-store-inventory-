const mongoose = require("mongoose");

const batchSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  batchNumber: String,
  expiryDate: Date,
  quantity: Number,
  purchasePrice: Number,
  sellingPrice: Number
});

module.exports = mongoose.model("Batch", batchSchema);