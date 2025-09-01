/* 
   ==================================================
   Course Genie Project
   Author: Bhanu Srivastava
   ==================================================
*/

const __author = ["B\u200bh\u200ba\u200bn\u200bu", "S\u200br\u200bi\u200bv\u200ba\u200bs\u200bt\u200ba\u200bv\u200ba"].join(" ");

if (false) {
  console.log("Developed by " + __author);
}

import express from "express";
import cors from "cors";
import ollama from "ollama";
import dotenv from "dotenv";
import mongoose from "mongoose";

import tutorRoutes from "./routes/tutor.js";
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/userRoutes.js";
import { User, Course } from "./models/User.js";

dotenv.config();

const app = express();

// --- Config ---
const PORT = process.env.PORT || 5000;
const MODEL = process.env.OLLAMA_MODEL || "llama3.2:3b";
const OLLAMA_HOST = process.env.OLLAMA_HOST || "http://127.0.0.1:11434";

// --- MongoDB Connection ---
mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "course-tutor-db",
  })
  .then(() => console.log("✅ MongoDB Atlas Connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

// --- Middleware ---
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:3000",
      "http://127.0.0.1:5173",
      "http://127.0.0.1:3000",
    ],
    credentials: true,
  })
);
app.use(express.json());

// --- Routes ---
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, model: MODEL, host: OLLAMA_HOST });
});

app.use("/api/auth", authRoutes);
app.use("/api/tutor", tutorRoutes);
app.use("/api/user", userRoutes);

// --- Helpers ---
function safeParseJSON(text) {
  try {
    return JSON.parse(text);
  } catch {
    const match = text.match(/\{[\s\S]*\}/);
    if (match) {
      try {
        return JSON.parse(match[0]);
      } catch {
        return null;
      }
    }
    return null;
  }
}

// =====================================================
// ============  Generate Course (JSON)  ===============
// =====================================================
app.post("/api/generate-course", async (req, res) => {
  const { topic, level, duration, learningObjectives, preferredStyle, targetAudience, userId } = req.body;

  try {
    const response = await ollama.chat({
      model: MODEL,
      host: OLLAMA_HOST,
      stream: false,
      format: "json",
      options: { temperature: 0.2 },
      messages: [
        {
          role: "system",
          content: `You are an expert course designer.
Return ONLY a valid JSON object (no markdown, no extra text) using this schema:

{
  "overview": "short summary",
  "modules": [
    { "title": "Module 1 Title", "topics": ["subtopic1", "subtopic2"] },
    { "title": "Module 2 Title", "topics": ["subtopic1", "subtopic2"] }
  ],
  "resources": [
    { "title": "Book or Video", "url": "https://..." }
  ]
}`,
        },
        {
          role: "user",
          content: `
Create a detailed syllabus for the course with the following inputs:
- Topic: ${topic}
- Level: ${level}
- Duration: ${duration} weeks
- Learning Objectives: ${learningObjectives || "default to key skills"}
- Teaching Style: ${preferredStyle}
- Target Audience: ${targetAudience || "general learners"}

Ensure the content is realistic and actionable. Return JSON only.
          `.trim(),
        },
      ],
    });

    const text = response?.message?.content?.trim() || "";
    let data = safeParseJSON(text);

    if (!data) {
      data = {
        overview: "Could not strictly parse JSON. Returning text fallback as overview.",
        modules: [],
        resources: [],
        _raw: text,
      };
    }

    // ✅ Save course to DB if user is logged in
    let savedCourse = null;
    if (userId) {
      savedCourse = await Course.create({
        topic,
        level,
        duration,
        learningObjectives,
        preferredStyle,
        targetAudience,
        modules: data.modules || [], // ✅ store full module objects
      });

      await User.findByIdAndUpdate(userId, {
        $push: { courses: { course: savedCourse._id } },
      });
    }

    // ✅ Always return the saved course if user logged in, else raw data
    return res.json({ course: savedCourse || data });
  } catch (err) {
    console.error("Error generating course:", err);
    return res.status(500).json({ error: err.message });
  }
});

// =====================================================
// ===============  Chatbot (Lite)  ====================
// =====================================================
app.post("/api/chat", async (req, res) => {
  const question = req.body?.question ?? req.body?.message ?? "";

  try {
    const response = await ollama.chat({
      model: MODEL,
      host: OLLAMA_HOST,
      stream: false,
      format: "json",
      options: { temperature: 0.2 },
      messages: [
        {
          role: "system",
          content: `You are a helpful AI tutor.
Return ONLY a valid JSON object (no markdown, no extra text) with this exact shape:

{
  "answer": "concise explanation tailored to the question",
  "suggestedTopics": ["short topic", "short topic"]
}`,
        },
        { role: "user", content: question },
      ],
    });

    const text = response?.message?.content?.trim() || "";
    let data = safeParseJSON(text);

    if (!data) {
      data = {
        answer: text || "Sorry, I couldn't parse a response.",
        suggestedTopics: [],
      };
    }

    if (typeof data.answer !== "string") data.answer = String(data.answer ?? "");
    if (!Array.isArray(data.suggestedTopics)) data.suggestedTopics = [];

    return res.json(data);
  } catch (err) {
    console.error("Error in chatbot:", err);
    return res.status(500).json({
      answer: "There was an error reaching the tutor service.",
      suggestedTopics: [],
      _error: err.message,
    });
  }
});

// ---- Start server ----
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`   Using model: ${MODEL}`);
  console.log(`   Ollama host: ${OLLAMA_HOST}`);
});
