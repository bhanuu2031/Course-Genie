import mongoose from "mongoose";

// --- Quiz Result Schema ---
const quizResultSchema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
  moduleIndex: { type: Number, required: true },
  score: { type: Number, required: true },
  total: { type: Number, required: true },
  answers: { type: Object, default: {} },
  date: { type: Date, default: Date.now }
});

// --- Course Schema ---
const courseSchema = new mongoose.Schema({
  topic: { type: String, required: true },
  level: { type: String, default: "beginner" },
  duration: { type: Number, default: 4 },  // keep consistent with userSchema
  learningObjectives: { type: String },
  preferredStyle: { type: String },
  targetAudience: { type: String },
  modules: { type: [String], default: [] }, // store modules cleanly
  generatedAt: { type: Date, default: Date.now }
});

// --- User Schema ---
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  // Saved/generated courses
  courses: [
    {
      course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
      progress: {
        completedModules: { type: Number, default: 0 },
        quizzesTaken: { type: Number, default: 0 },
        homeworkSubmitted: { type: Boolean, default: false },
      },
      quizResults: [{ type: mongoose.Schema.Types.ObjectId, ref: "QuizResult" }],
    },
  ],
}, { timestamps: true });

// --- Models ---
export const User = mongoose.model("User", userSchema);
export const Course = mongoose.model("Course", courseSchema);
export const QuizResult = mongoose.model("QuizResult", quizResultSchema);
