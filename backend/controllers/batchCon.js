const Batch = require("../models/Batch");

exports.addBatch = async (req, res) => {
  const batch = await Batch.create(req.body);
  res.json(batch);
};

exports.getExpiryAlerts = async (req, res) => {
  const today = new Date();
  const next30Days = new Date();
  next30Days.setDate(today.getDate() + 30);

  const expiring = await Batch.find({
    expiryDate: { $lte: next30Days }
  }).populate("productId");

  res.json(expiring);
};