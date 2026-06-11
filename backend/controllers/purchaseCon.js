const Product = require("../models/Product");
const Purchase = require("../models/Purchase");

exports.createPurchase = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.quantity < quantity) {
      return res.status(400).json({
        message: "Not enough stock",
      });
    }

    // ✅ Reduce stock
    product.quantity -= quantity;
    await product.save();

    // ✅ Save purchase
    const purchase = await Purchase.create({
      items: [
        {
          productId: product._id,
          itemName: product.itemName,
          quantity,
          price: product.sellPrice,
        },
      ],
      totalAmount: product.sellPrice * quantity,
    });

    res.status(201).json({
      message: "Sale successful",
      purchase,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};