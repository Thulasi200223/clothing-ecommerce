import express from "express";
import auth from "../middleware/auth.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

const router = express.Router();

// ✅ GET My Cart
router.get("/", auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.userId }).populate("items.productId");
    if (!cart) {
      return res.status(200).json({ userId: req.userId, items: [] });
    }
    res.status(200).json(cart);
  } catch (error) {
    console.error("❌ Get cart error:", error);
    res.status(500).json({ message: "Server error fetching cart" });
  }
});

// ✅ ADD Item to Cart
router.post("/add", auth, async (req, res) => {
  try {
    const { productId, size, qty = 1 } = req.body;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Find existing cart or create new
    let cart = await Cart.findOne({ userId: req.userId });
    if (!cart) {
      cart = new Cart({ userId: req.userId, items: [] });
    }

    // Check if same product (and size) exists
    const index = cart.items.findIndex(
      (i) => i.productId.toString() === productId && i.size === size
    );

    if (index >= 0) {
      cart.items[index].quantity += qty;
    } else {
      cart.items.push({
        productId,
        size,
        quantity: qty,
        price: product.price,
      });
    }

    await cart.save();
    res.status(200).json(cart);
  } catch (error) {
    console.error("❌ Add to cart error:", error);
    res.status(500).json({ message: "Error adding to cart" });
  }
});

// ✅ UPDATE Quantity
router.put("/item/:itemId", auth, async (req, res) => {
  try {
    const { qty } = req.body;
    const cart = await Cart.findOne({ userId: req.userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.id(req.params.itemId);
    if (!item) return res.status(404).json({ message: "Item not found" });

    item.quantity = qty;
    await cart.save();
    res.status(200).json(cart);
  } catch (error) {
    console.error("❌ Update qty error:", error);
    res.status(500).json({ message: "Error updating item" });
  }
});

// ✅ DELETE Item
router.delete("/item/:itemId", auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.id(req.params.itemId);
    if (!item) return res.status(404).json({ message: "Item not found" });

    item.deleteOne();
    await cart.save();
    res.status(200).json(cart);
  } catch (error) {
    console.error("❌ Delete item error:", error);
    res.status(500).json({ message: "Error deleting item" });
  }
});

export default router;
