// src/utils/api.js
const API_ROOT = (import.meta.env.VITE_API_URL || "http://127.0.0.1:5000").replace(/\/+$/, "");

// ----- Existing -----
export const generateCourse = async (subject) => {
  const res = await fetch(`${API_ROOT}/api/generate-course`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ subject }),
  });
  if (!res.ok) throw new Error("Failed to generate course");
  return res.json();
};

export const askChatbot = async (question) => {
  const res = await fetch(`${API_ROOT}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });
  if (!res.ok) throw new Error("Failed to ask chatbot");
  return res.json();
};

// ----- Fixed Tutor API -----
export const TutorAPI = {
  start: async (courseJson) => {
    const res = await fetch(`${API_ROOT}/api/tutor/start`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ course: courseJson }),
    });
    if (!res.ok) throw new Error("Failed to start tutor session");
    return res.json();
  },

  getLessons: async (sessionId) => {
    const res = await fetch(`${API_ROOT}/api/tutor/lessons/${sessionId}`);
    if (!res.ok) throw new Error("Failed to get lessons");
    return res.json();
  },

  startQuiz: async ({ courseId, moduleIndex, course }) => {
    const res = await fetch(`${API_ROOT}/api/tutor/quiz`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId, moduleIndex, course }),
    });
    if (!res.ok) throw new Error("Failed to start quiz");
    return res.json();
  },

  submitQuiz: async ({ courseId, moduleIndex, answers }) => {
    const res = await fetch(`${API_ROOT}/api/tutor/submit-quiz`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId, moduleIndex, answers }),
    });
    if (!res.ok) throw new Error("Failed to submit quiz");
    return res.json();
  },

  completeLesson: async ({ courseId, moduleIndex, completed = true }) => {
    const res = await fetch(`${API_ROOT}/api/tutor/complete`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId, moduleIndex, completed }),
    });
    if (!res.ok) throw new Error("Failed to complete lesson");
    return res.json();
  },

  ask: async ({ sessionId, question }) => {
    const res = await fetch(`${API_ROOT}/api/tutor/ask`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, question }),
    });
    if (!res.ok) throw new Error("Tutor failed to answer");
    return res.json();
  },

  resources: async ({ topic }) => {
    const res = await fetch(`${API_ROOT}/api/tutor/resources`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic }),
    });
    if (!res.ok) throw new Error("Failed to fetch resources");
    return res.json();
  },
};
