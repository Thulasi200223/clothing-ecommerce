import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// ✅ Get all products (with optional category filter)
router.get("/", async (req, res) => {
  try {
    const category = req.query.category;
    const limit = parseInt(req.query.limit) || 54;

    // ✅ Case-insensitive category filter (fixes issue: "men" vs "Men")
    const filter = category
      ? { category: { $regex: new RegExp(`^${category}$`, "i") } }
      : {};

    // ✅ Fetch products from MongoDB
    const products = await Product.find(filter).limit(limit);

    if (!products || products.length === 0) {
      return res.status(200).json([]); // empty list if no products found
    }

    res.json(products);
  } catch (err) {
    console.error("❌ Error fetching products:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Get single product by ID
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    console.error("❌ Error fetching product:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
