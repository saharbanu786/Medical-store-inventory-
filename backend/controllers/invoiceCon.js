const Invoice = require("../models/Invoice");
const Batch = require("../models/Batch");

exports.createInvoice = async (req, res) => {
  const { items } = req.body;

  let total = 0;

  for (let item of items) {
    const batch = await Batch.findById(item.batchId);

    if (batch.expiryDate < new Date())
      return res.status(400).json({ message: "Medicine Expired" });

    if (batch.quantity < item.quantity)
      return res.status(400).json({ message: "Insufficient Stock" });

    batch.quantity -= item.quantity;
    await batch.save();

    total += item.quantity * batch.sellingPrice;
  }

  const invoice = await Invoice.create({ items, totalAmount: total });
  res.json(invoice);
};