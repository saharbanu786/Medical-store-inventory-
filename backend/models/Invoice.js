const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema({
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      batchId: { type: mongoose.Schema.Types.ObjectId, ref: "Batch" },
      quantity: Number,
      price: Number
    }
  ],
  totalAmount: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Invoice", invoiceSchema);