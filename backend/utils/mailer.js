// utils/mailer.js
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // your Gmail address
    pass: process.env.EMAIL_PASS, // your app password (NOT your real Gmail password)
  },
});

export const sendMail = async (to, subject, text, html = null) => {
  try {
    const mailOptions = {
      from: `"Your Shop" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html, // optional: you can send HTML emails too
    };

    await transporter.sendMail(mailOptions);
    console.log("✅ Email sent successfully to:", to);
  } catch (error) {
    console.error("❌ Failed to send email:", error);
  }
};
