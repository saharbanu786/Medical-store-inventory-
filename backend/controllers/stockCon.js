const Batch = require("../models/Batch");
const Product = require("../models/Product");
const Purchase = require("../models/Purchase");

exports.getStock = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Low Stock (quantity < 10)
exports.getLowStock = async (req, res) => {
  try {
    const lowStockProducts = await Product.find({ quantity: { $lt: 10 } }).sort({
      quantity: 1,
    });

    res.json(lowStockProducts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Expiring Soon (expiry within 30 days)
exports.getExpiringSoon = async (req, res) => {
  try {
    const today = new Date();
    const thirtyDaysLater = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

    const expiringProducts = await Product.find({
      expiryDate: {
        $gte: today,
        $lte: thirtyDaysLater,
      },
    }).sort({ expiryDate: 1 });

    res.json(expiringProducts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Daily Sales (today's sales)
exports.getDailySales = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const dailySales = await Purchase.find({
      createdAt: {
        $gte: today,
        $lt: tomorrow,
      },
    }).sort({ createdAt: -1 });

    const totalSales = dailySales.reduce((sum, sale) => sum + sale.totalAmount, 0);
    const totalItems = dailySales.reduce(
      (sum, sale) =>
        sum +
        sale.items.reduce((itemSum, item) => itemSum + item.quantity, 0),
      0
    );

    res.json({
      sales: dailySales,
      totalAmount: totalSales,
      totalItems,
      transactionCount: dailySales.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};