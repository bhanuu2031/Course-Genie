import express from "express";
import { User, Course, QuizResult } from "../models/User.js";

const router = express.Router();

router.post("/generate-course", async (req, res) => {
  try {
    const { userId, ...courseData } = req.body;

    // Your AI course generation logic...
    const generatedCourse = { ...courseData };

    // ✅ Save to user’s history
    if (userId) {
      await User.findByIdAndUpdate(userId, {
        $push: { courses: generatedCourse }
      });
    }

    res.json({ course: generatedCourse });
  } catch (err) {
    res.status(500).json({ error: "Course generation failed" });
  }
});

export default router;
