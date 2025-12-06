// controllers/orderController.js
import { sendMail } from "../utils/mailer.js";

export const placeOrder = async (req, res) => {
  try {
    const { name, email, items, total } = req.body;

    // 🧾 Example: save order logic (you can add your model here)
    console.log("Order placed by:", name, "Total:", total);

    // 📧 Send confirmation mail
    await sendMail(
      email,
      "Order Confirmation - Your Shop",
      `Hi ${name}, your order totaling $${total} has been placed successfully!`
    );

    res.status(200).json({ message: "Order placed and confirmation email sent!" });
  } catch (error) {
    console.error("❌ Order placement failed:", error);
    res.status(500).json({ message: "Order failed!" });
  }
};
