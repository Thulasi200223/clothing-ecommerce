// backend/models/Product.js
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  image: String,
  category: {
    type: String,
    enum: [
      "Men",
      "Women",
      "Kids",
      "Unisex",
      "Denims",
      "Pregnancy Wear",
      "Cultural Dress",
      "New Arrival",
      "Formal",
    ],
    required: true,
  },
  sizes: [String],
});

const Product = mongoose.model("Product", productSchema);
export default Product;
