import express from "express";
import Order from "../models/Order.js";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { userEmail, items, totalAmount, paymentMethod, shippingAddress } = req.body;

    if (!userEmail || !items || !totalAmount) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    // ✅ Save order
    const newOrder = new Order({
      userEmail,
      items,
      totalAmount,
      paymentMethod,
      shippingAddress,
    });
    const savedOrder = await newOrder.save();

    // ✅ Email setup (using .env)
    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port: process.env.MAIL_PORT,
      secure: false, // Gmail TLS
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    // ✅ Order summary
    const productList = items
      .map(
        (i) =>
          `• ${i.name} (${i.quantity} × LKR ${i.price}) = LKR ${i.price * i.quantity}`
      )
      .join("\n");

    // ✅ Email content
    const mailOptions = {
      from: process.env.MAIL_FROM,
      to: userEmail,
      subject: "Order Confirmation - DressUp Studio",
      text: `Hi there!\n\nThank you for your order at DressUp Studio 💖\n\nHere’s your order summary:\n${productList}\n\nTotal: LKR ${totalAmount}\nPayment: ${paymentMethod}\n\nWe'll contact you soon for delivery.\n\nWith love,\nDressUp Studio Team 👗`,
    };

    await transporter.sendMail(mailOptions);

    console.log("✅ Email sent successfully to", userEmail);

    res.status(201).json({
      success: true,
      message: "Order placed successfully and confirmation email sent!",
      order: savedOrder,
    });
  } catch (err) {
    console.error("❌ Order creation or email error:", err);
    res.status(500).json({ success: false, message: "Order failed", error: err.message });
  }
});

export default router;
