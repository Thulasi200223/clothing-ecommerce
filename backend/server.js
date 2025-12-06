// backend/server.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

// ✅ Import routes
import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js"; // ✅ Orders & Checkout

// ✅ Load environment variables
dotenv.config();

// ✅ Initialize express app
const app = express();
app.use(express.json());

// ✅ Allow frontend to access backend
app.use(
  cors({
    origin: "http://localhost:3000", // your React frontend
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  })
);

// ✅ Test route
app.get("/", (req, res) => {
  res.send("<h2>✅ Backend Running Successfully!</h2>");
});

// ✅ API routes
app.use("/api/products", productRoutes); // 🛍 Products
app.use("/api/auth", authRoutes); // 👤 Register / Login
app.use("/api/cart", cartRoutes); // 🛒 Cart
app.use("/api/orders", orderRoutes); // 🧾 Orders & Checkout

// ✅ Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Start backend server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
