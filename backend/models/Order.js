import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      unique: true,
      default: function () {
        return "ORD-" + Date.now() + "-" + Math.floor(Math.random() * 1000);
      },
    },
    userEmail: { type: String, required: true },
    items: [
      {
        name: String,
        price: Number,
        quantity: Number,
        selectedSize: String,
        selectedColor: String,
        image: String,
      },
    ],
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, default: "Cash on Delivery" },
    shippingAddress: {
      address1: String,
      address2: String,
      city: String,
      postalCode: String,
      country: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", OrderSchema);
