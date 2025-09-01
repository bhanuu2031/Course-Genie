// server/services/tutorEngine.js
import ollama from "ollama";
import { updateProgress, getUserProgress } from "./progressStore.js";

const MODEL = process.env.OLLAMA_MODEL || "llama3";

// Helper to call Ollama
async function queryOllama(prompt, format = "json") {
  const response = await ollama.chat({
    model: MODEL,
    messages: [{ role: "user", content: prompt }],
    format
  });

  try {
    return JSON.parse(response.message.content);
  } catch {
    return { fallback: response.message.content }; // fallback if JSON parse fails
  }
}

export async function generatePlan(course) {
  const prompt = `
  Create a WEEKLY lesson plan for the course:
  Topic: ${course.topic}, Level: ${course.level}, Duration: ${course.duration}, Style: ${course.style}.
  Format in JSON:
  [
    { "week": 1, "goals": ["..."], "dailyTasks": [ {"day":"Day 1","task":"..."} ] }
  ]`;
  return queryOllama(prompt, "json");
}

export async function askTutor(question, context = {}) {
  const prompt = `
  You are a Socratic AI Tutor.
  Student Question: "${question}"
  Context: ${JSON.stringify(context)}

  Answer in JSON:
  {
    "hint": "short hint first",
    "answer": "full explanation",
    "followup": ["related topic 1", "related topic 2"]
  }`;
  return queryOllama(prompt, "json");
}

export async function generateQuiz(module) {
  const prompt = `
  Generate 3-5 MCQs for module: ${module}.
  Format JSON:
  [
    {
      "question": "...",
      "options": ["A", "B", "C", "D"],
      "correct": "B",
      "explanation": "Why B is correct..."
    }
  ]`;
  return queryOllama(prompt, "json");
}

export async function generateHomework(module) {
  const prompt = `
  Suggest 1-2 practical projects or homework for module: ${module}.
  Provide rubric with criteria and grading.
  Format JSON:
  {
    "tasks": ["..."],
    "rubric": [
      {"criteria":"Creativity","points":10},
      {"criteria":"Completeness","points":10}
    ]
  }`;
  return queryOllama(prompt, "json");
}

export async function saveProgress(userId, progress) {
  return updateProgress(userId, progress);
}

export async function getRevisit(userId) {
  const data = getUserProgress(userId);
  // simple spaced repetition = revisit weak topics after 1,2,4 days
  return {
    weakTopics: data?.weakTopics || [],
    schedule: ["Day 1", "Day 2", "Day 4"]
  };
}
