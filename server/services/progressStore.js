// server/services/progressStore.js
// In-memory store (later replace with DB)

const userProgress = {};

export function updateProgress(userId, newProgress) {
  if (!userProgress[userId]) userProgress[userId] = { lessons: [], quizzes: [], weakTopics: [] };

  // Merge progress (lessons completed, quiz results, weak topics)
  const existing = userProgress[userId];
  const updated = {
    ...existing,
    ...newProgress,
    lessons: [...(existing.lessons || []), ...(newProgress.lessons || [])],
    quizzes: [...(existing.quizzes || []), ...(newProgress.quizzes || [])],
    weakTopics: [...new Set([...(existing.weakTopics || []), ...(newProgress.weakTopics || [])])]
  };

  userProgress[userId] = updated;
  return updated;
}

export function getUserProgress(userId) {
  return userProgress[userId] || null;
}
