import express from "express";
import { User, Course } from "../models/User.js";
import jwt from "jsonwebtoken";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

// Middleware to check token
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "No token provided" });

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
}

// ---------------- Get User Courses ----------------
router.get("/courses", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .populate("courses.course")
      .select("courses");

    if (!user) return res.status(404).json({ error: "User not found" });

    res.json(user.courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
