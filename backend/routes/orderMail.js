// backend/routes/orderMail.js
import express from "express";
import nodemailer from "nodemailer";

const router = express.Router();

router.post("/send-confirmation", async (req, res) => {
  const { email, total } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "youremail@gmail.com", // 🔒 your Gmail address
        pass: "your-app-password",   // 🔒 Gmail App Password (not normal password)
      },
    });

    const mailOptions = {
      from: "youremail@gmail.com",
      to: email,
      subject: "Order Confirmation – Clothing Store",
      html: `
        <h2>Thank you for your order! 🎉</h2>
        <p>We’ve received your order successfully.</p>
        <p><strong>Total Amount:</strong> LKR ${total.toLocaleString()}</p>
        <p>Your order will be processed shortly.</p>
        <br/>
        <p>— Clothing Store Team</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    res.json({ success: true });
  } catch (err) {
    console.error("Email sending error:", err);
    res.json({ success: false, message: "Failed to send email" });
  }
});

export default router;
