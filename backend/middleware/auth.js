// backend/middleware/auth.js
import jwt from "jsonwebtoken";

export default function auth(req, res, next) {
  try {
    // ✅ Get Authorization header (e.g., "Bearer <token>")
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.split(" ")[1] : null;

    if (!token) {
      return res.status(401).json({ message: "Access denied. No token provided." });
    }

    // ✅ Verify JWT token using secret from .env
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Attach userId to request (important for cart routes)
    req.userId = decoded.id;

    // ✅ Continue to next middleware
    next();
  } catch (error) {
    console.error("❌ Auth Middleware Error:", error.message);
    return res.status(401).json({ message: "Invalid or expired token." });
  }
}
