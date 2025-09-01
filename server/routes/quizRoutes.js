import express from "express";
import { User, Course, QuizResult } from "../models/User.js";

const router = express.Router();

router.post("/submit-quiz", async (req, res) => {
  try {
    const { userId, courseId, moduleIndex, answers } = req.body;

    // simple scoring (replace with AI/logic)
    let score = 0;
    const total = Object.keys(answers).length * 5;

    // ✅ Save to user quiz history
    if (userId) {
      await User.findByIdAndUpdate(userId, {
        $push: {
          quizResults: { courseId, moduleIndex, score, total, answers }
        }
      });
    }

    res.json({ score });
  } catch (err) {
    res.status(500).json({ error: "Quiz submission failed" });
  }
});

export default router;
