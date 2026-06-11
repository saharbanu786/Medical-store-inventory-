const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    itemName: { type: String, required: true, trim: true },
    formula: { type: String, required: true, trim: true },
    batchNo: { type: String, required: true },
    rackNo: { type: String, required: true },

    expiryDate: { type: Date, required: true },

    quantity: { type: Number, required: true, min: 0 },

    costPrice: { type: Number, required: true, min: 0 },
    sellPrice: { type: Number, required: true, min: 0 },

    manufacturer: { type: String },
    category: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);