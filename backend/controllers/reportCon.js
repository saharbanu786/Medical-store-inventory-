const Product = require("../models/Product");
const Purchase = require("../models/Purchase");

exports.getDashboardData = async (req, res) => {
  try {
    const products = await Product.find();
    const purchases = await Purchase.find();

    const totalProducts = products.length;

    const totalStock = products.reduce(
      (sum, p) => sum + p.quantity,
      0
    );

    const today = new Date().toDateString();

    const ordersToday = purchases.filter(
      (p) => new Date(p.createdAt).toDateString() === today
    );

    const revenue = purchases.reduce(
      (sum, p) => sum + p.totalAmount,
      0
    );

    const outOfStock = products
      .filter((p) => p.quantity === 0)
      .map((p) => p.itemName);

    const lowStock = products
      .filter((p) => p.quantity > 0 && p.quantity <= 5)
      .map((p) => ({
        name: p.itemName,
        quantity: p.quantity,
      }));

    // 🔥 Highest sale calculation
    const salesMap = {};

    purchases.forEach((purchase) => {
      purchase.items.forEach((item) => {
        salesMap[item.itemName] =
          (salesMap[item.itemName] || 0) + item.quantity;
      });
    });

    let highestSale = { name: "N/A", unitsSold: 0 };

    for (let key in salesMap) {
      if (salesMap[key] > highestSale.unitsSold) {
        highestSale = {
          name: key,
          unitsSold: salesMap[key],
        };
      }
    }

    res.json({
      totalProducts,
      totalStock,
      ordersToday: ordersToday.length,
      revenue,
      outOfStock,
      highestSale,
      lowStock,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};