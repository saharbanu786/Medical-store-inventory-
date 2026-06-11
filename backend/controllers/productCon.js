const Product = require("../models/Product");

// CREATE PRODUCT
exports.createProduct = async (req, res) => {
  try {
    const {
      itemName,
      formula,
      batchNo,
      expiryDate,
      rackNo,
      quantity,
      costPrice,
      sellPrice,
      manufacturer,
      category,
    } = req.body;

    // Validate required fields
    if (
      !itemName ||
      !formula ||
      !batchNo ||
      !expiryDate ||
      !rackNo ||
      quantity === undefined ||
      !costPrice ||
      !sellPrice
    ) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields" });
    }

    // Validate numeric values
    if (isNaN(quantity) || isNaN(costPrice) || isNaN(sellPrice)) {
      return res.status(400).json({ message: "Invalid numeric values" });
    }

    if (quantity < 0 || costPrice < 0 || sellPrice < 0) {
      return res
        .status(400)
        .json({ message: "Prices and quantity cannot be negative" });
    }

    // Validate expiry date is in the future
    const expiryDateObj = new Date(expiryDate);
    const today = new Date();
    if (expiryDateObj < today) {
      return res
        .status(400)
        .json({ message: "Expiry date must be in the future" });
    }

    const product = await Product.create({
      itemName,
      formula,
      batchNo,
      expiryDate,
      rackNo,
      quantity,
      costPrice,
      sellPrice,
      manufacturer,
      category,
    });

    res.status(201).json({
      message: "Medicine added successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



//  GET ALL PRODUCTS
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// GET SINGLE PRODUCT
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// UPDATE PRODUCT (Safe Update)
exports.updateProduct = async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedProduct)
      return res.status(404).json({ message: "Product not found" });

    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// DELETE PRODUCT
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.status(200).json({ message: "Product removed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};