const dotenv = require("dotenv");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const Purchase = require("./models/Purchase");

dotenv.config();

const sampleProducts = [
  {
    itemName: "Paracetamol",
    formula: "500mg",
    batchNo: "PCT-1023",
    rackNo: "A1",
    expiryDate: new Date(new Date().setDate(new Date().getDate() + 180)),
    quantity: 120,
    costPrice: 20,
    sellPrice: 35,
    manufacturer: "Wellness Pharma",
    category: "Analgesic",
  },
  {
    itemName: "Amoxicillin",
    formula: "250mg",
    batchNo: "AMX-4501",
    rackNo: "B2",
    expiryDate: new Date(new Date().setDate(new Date().getDate() + 45)),
    quantity: 18,
    costPrice: 25,
    sellPrice: 45,
    manufacturer: "BioChem Labs",
    category: "Antibiotic",
  },
  {
    itemName: "Cetirizine",
    formula: "10mg",
    batchNo: "CTZ-3310",
    rackNo: "C5",
    expiryDate: new Date(new Date().setDate(new Date().getDate() + 12)),
    quantity: 8,
    costPrice: 15,
    sellPrice: 25,
    manufacturer: "HealthFirst",
    category: "Antihistamine",
  },
  {
    itemName: "Omeprazole",
    formula: "20mg",
    batchNo: "OMP-2206",
    rackNo: "D3",
    expiryDate: new Date(new Date().setDate(new Date().getDate() + 90)),
    quantity: 50,
    costPrice: 30,
    sellPrice: 55,
    manufacturer: "DigestWell",
    category: "Proton Pump Inhibitor",
  },
  {
    itemName: "Insulin Mixtard",
    formula: "10ml",
    batchNo: "INS-9876",
    rackNo: "E1",
    expiryDate: new Date(new Date().setDate(new Date().getDate() + 25)),
    quantity: 4,
    costPrice: 180,
    sellPrice: 220,
    manufacturer: "GlucoCare",
    category: "Hormone",
  },
  {
    itemName: "Ibuprofen",
    formula: "200mg",
    batchNo: "IBP-5544",
    rackNo: "F2",
    expiryDate: new Date(new Date().setDate(new Date().getDate() + 120)),
    quantity: 68,
    costPrice: 18,
    sellPrice: 32,
    manufacturer: "PainAway Labs",
    category: "NSAID",
  },
  {
    itemName: "Metformin",
    formula: "500mg",
    batchNo: "MTF-7721",
    rackNo: "G3",
    expiryDate: new Date(new Date().setDate(new Date().getDate() + 200)),
    quantity: 85,
    costPrice: 22,
    sellPrice: 40,
    manufacturer: "GlucoHealth",
    category: "Antidiabetic",
  },
  {
    itemName: "Azithromycin",
    formula: "250mg",
    batchNo: "AZT-3307",
    rackNo: "H1",
    expiryDate: new Date(new Date().setDate(new Date().getDate() + 60)),
    quantity: 20,
    costPrice: 40,
    sellPrice: 65,
    manufacturer: "PharmaNova",
    category: "Antibiotic",
  },
  {
    itemName: "Vitamin C",
    formula: "500mg",
    batchNo: "VTC-1905",
    rackNo: "I4",
    expiryDate: new Date(new Date().setDate(new Date().getDate() + 365)),
    quantity: 140,
    costPrice: 12,
    sellPrice: 20,
    manufacturer: "NutriPlus",
    category: "Supplement",
  },
  {
    itemName: "Salbutamol",
    formula: "100mcg",
    batchNo: "SLB-7810",
    rackNo: "J5",
    expiryDate: new Date(new Date().setDate(new Date().getDate() + 80)),
    quantity: 28,
    costPrice: 65,
    sellPrice: 95,
    manufacturer: "BreatheEasy",
    category: "Bronchodilator",
  },
  {
    itemName: "Calcium + Vitamin D",
    formula: "500mg/200IU",
    batchNo: "CVD-2233",
    rackNo: "K2",
    expiryDate: new Date(new Date().setDate(new Date().getDate() + 150)),
    quantity: 60,
    costPrice: 35,
    sellPrice: 58,
    manufacturer: "BoneStrong",
    category: "Supplement",
  },
];

const samplePurchases = [
  {
    itemName: "Paracetamol",
    quantity: 5,
    price: 35,
  },
  {
    itemName: "Amoxicillin",
    quantity: 2,
    price: 45,
  },
  {
    itemName: "Cetirizine",
    quantity: 3,
    price: 25,
  },
  {
    itemName: "Ibuprofen",
    quantity: 4,
    price: 32,
  },
  {
    itemName: "Azithromycin",
    quantity: 1,
    price: 65,
  },
  {
    itemName: "Vitamin C",
    quantity: 10,
    price: 20,
  },
];

const seedData = async () => {
  try {
    await connectDB();
    console.log("Connected to MongoDB for seeding...");

    for (const prod of sampleProducts) {
      const existing = await Product.findOne({ itemName: prod.itemName, batchNo: prod.batchNo });
      if (!existing) {
        await Product.create(prod);
        console.log(`Inserted product: ${prod.itemName}`);
      } else {
        console.log(`Skipping existing product: ${prod.itemName}`);
      }
    }

    const productDocs = await Product.find({ itemName: { $in: samplePurchases.map((p) => p.itemName) } });

    const purchasesToInsert = [];
    for (const sample of samplePurchases) {
      const product = productDocs.find((p) => p.itemName === sample.itemName);
      if (product) {
        const exists = await Purchase.findOne({
          "items.productId": product._id,
          totalAmount: sample.quantity * sample.price,
          createdAt: {
            $gte: new Date(new Date().setHours(0, 0, 0, 0)),
          },
        });

        if (!exists) {
          purchasesToInsert.push({
            items: [
              {
                productId: product._id,
                itemName: product.itemName,
                quantity: sample.quantity,
                price: sample.price,
              },
            ],
            totalAmount: sample.quantity * sample.price,
          });
        }
      }
    }

    if (purchasesToInsert.length > 0) {
      await Purchase.insertMany(purchasesToInsert);
      purchasesToInsert.forEach((purchase) => {
        console.log(`Inserted purchase: ${purchase.items[0].itemName} x ${purchase.items[0].quantity}`);
      });
    } else {
      console.log("No new purchases to insert.");
    }

    console.log("Seeding completed.");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedData();
