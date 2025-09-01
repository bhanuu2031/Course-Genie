// server/routes/tutor.js
import express from "express";
import multer from "multer";
import ollama from "ollama";

const router = express.Router();

// ✅ Multer config for .zip homework uploads
const upload = multer({
  dest: "uploads/",
  fileFilter: (req, file, cb) => {
    if (
      file.mimetype === "application/zip" ||
      file.originalname.endsWith(".zip")
    ) {
      cb(null, true);
    } else {
      cb(new Error("Only .zip files are allowed!"), false);
    }
  },
});

// ✅ In-memory user progress (replace with DB later)
let userProgress = {};

// --- Utility: Safe JSON Parse ---
function safeParseJSON(str) {
  try {
    return JSON.parse(str);
  } catch {
    try {
      const match = str.match(/\{[\s\S]*\}/);
      return match ? JSON.parse(match[0]) : null;
    } catch {
      return null;
    }
  }
}

// --- Progress Route ---
router.post("/progress", (req, res) => {
  const { courseId, course } = req.body;
  const userId = courseId || "demoUser";

  if (!course) {
    return res.status(400).json({ error: "Course data is required" });
  }

  if (!userProgress[userId]) {
    userProgress[userId] = {
      overall: {
        modulesCompleted: 0,
        totalModules: course?.duration || course?.modules?.length || 0,
        quizzesTaken: 0,
        homeworkSubmitted: false,
        weakTopics: [],
        schedule: ["Day 1", "Day 3", "Day 7"],
        totalMarks: 0,
      },
      modules: course.modules.map((m, idx) => ({
        index: idx,
        completedTopics: 0,
        totalTopics: m.topics.length,
        completed: false,
        homeworkSubmitted: false,
        quizScore: null,
        lastQuiz: [],
      })),
    };
  }

  return res.json(userProgress[userId]);
});

// --- Mark Module Complete ---
router.post("/complete", (req, res) => {
  const { courseId, moduleIndex, completed = true } = req.body;
  const userId = courseId || "demoUser";

  const data = userProgress[userId];
  if (!data) return res.status(404).json({ error: "User progress not found" });

  const mod = data.modules.find((m) => m.index == moduleIndex);
  if (mod) {
    if (completed && !mod.completed) {
      mod.completed = true;
      mod.completedTopics = mod.totalTopics;
      data.overall.modulesCompleted++;
    } else if (!completed && mod.completed) {
      mod.completed = false;
      mod.completedTopics = 0;
      data.overall.modulesCompleted--;
    }
  }

  return res.json(data);
});

// --- Generate Quiz (FAST with llama3.2:3b) ---
router.post("/quiz", async (req, res) => {
  const { courseId, moduleIndex, course } = req.body;
  const userId = courseId || "demoUser";

  if (!course || !course.modules?.[moduleIndex]) {
    return res.status(404).json({ error: "Module not found" });
  }

  const moduleData = course.modules[moduleIndex];
  const moduleTitle = moduleData.title;
  const topics = moduleData.topics.join(", ");

  let quiz = [];

  try {
    const response = await ollama.chat({
      model: "llama3.2:3b", // ✅ smaller, faster model just for quiz
      host: process.env.OLLAMA_HOST || "http://127.0.0.1:11434",
      stream: false,
      format: "json",
      messages: [
        {
          role: "system",
          content: `You are an expert quiz generator. 
Return ONLY valid JSON with this schema:

{
  "quiz": [
    { "id": 1, "question": "string", "options": ["A","B","C","D"], "answer": "string", "marks": 5 }
  ]
}`,
        },
        {
          role: "user",
          content: `Generate 10 multiple-choice questions (5 marks each) for:
- Title: ${moduleTitle}
- Topics: ${topics}

Rules:
- 10 unique, clear, non-repetitive questions
- 4 options each
- One correct answer (must match an option)
- Output JSON only`,
        },
      ],
    });

    const parsed = safeParseJSON(response?.message?.content || "{}");
    if (parsed && Array.isArray(parsed.quiz)) {
      quiz = parsed.quiz;
    }
  } catch (err) {
    console.error("❌ Ollama quiz error:", err.message);
  }

  // ✅ Fallback if no quiz generated
  if (!quiz.length) {
    quiz = Array.from({ length: 5 }).map((_, i) => ({
      id: i + 1,
      question: `Fallback Q${i + 1}: Example question about ${moduleTitle}?`,
      options: ["Option A", "Option B", "Option C", "Option D"],
      answer: "Option A",
      marks: 5,
    }));
  }

  if (userProgress[userId]) {
    userProgress[userId].modules[moduleIndex].lastQuiz = quiz;
    userProgress[userId].overall.quizzesTaken++;
  }

  return res.json({ quiz });
});

// --- Submit Quiz ---
router.post("/submit-quiz", (req, res) => {
  console.log("📩 Incoming /submit-quiz:", req.body);

  try {
    const { courseId, moduleIndex, answers } = req.body;

    if (!courseId || moduleIndex === undefined || !answers) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // fake grading for now
    const score = Object.keys(answers).length * 5;

    return res.json({
      success: true,
      score,
      results: answers
    });
  } catch (err) {
    console.error("❌ submit-quiz error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});


// --- Homework Upload ---
router.post("/upload-homework", upload.single("homeworkZip"), (req, res) => {
  const { courseId, moduleIndex } = req.body;
  const userId = courseId || "demoUser";

  if (!userProgress[userId]) {
    return res.status(404).json({ error: "User progress not found" });
  }

  const mod = userProgress[userId].modules.find((m) => m.index == moduleIndex);
  if (mod) {
    mod.homeworkSubmitted = true;
  }

  userProgress[userId].overall.homeworkSubmitted = true;

  return res.json({
    success: true,
    message: "Homework uploaded successfully!",
    file: req.file,
    progress: userProgress[userId],
  });
});

// --- Resources Route ---
router.post("/resources", async (req, res) => {
  const { topic } = req.body;

  const resources = [
    {
      title: `${topic} - YouTube Tutorials`,
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(
        topic
      )}`,
    },
    {
      title: `${topic} - Coursera Courses`,
      url: `https://www.coursera.org/search?query=${encodeURIComponent(topic)}`,
    },
    {
      title: `${topic} - Wikipedia Article`,
      url: `https://en.wikipedia.org/wiki/${encodeURIComponent(topic)}`,
    },
    {
      title: `${topic} - MDN Docs`,
      url: `https://developer.mozilla.org/en-US/search?q=${encodeURIComponent(
        topic
      )}`,
    },
    {
      title: `${topic} - Google Search`,
      url: `https://www.google.com/search?q=${encodeURIComponent(topic)}`,
    },
  ];

  res.json({ resources });
});

export default router;

