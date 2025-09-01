import React, { useState, useEffect } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function ModulePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [course, setCourse] = useState(location.state?.course || null);
  const [progress, setProgress] = useState(location.state?.progress || null);
  const [resources, setResources] = useState([]);
  const [quiz, setQuiz] = useState(null);

  // restore course/progress from localStorage if missing
  useEffect(() => {
    if (!course) {
      const stored = localStorage.getItem("course");
      if (stored) setCourse(JSON.parse(stored));
    }
  }, [course]);

  const moduleIndex = parseInt(id, 10);
  const moduleData = course?.modules?.[moduleIndex];

  // fetch resources
  useEffect(() => {
    if (moduleData?.title) {
      fetch(`${API_BASE}/api/tutor/resources`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: moduleData.title }),
      })
        .then((res) => res.json())
        .then((data) => setResources(data.resources || []));
    }
  }, [moduleData]);

  // mark as complete (✅ only updates, no redirect)
  const markComplete = async () => {
    await fetch(`${API_BASE}/api/tutor/complete`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId: course.id || "demoUser", moduleIndex }),
    });

    // update local UI progress
    setProgress((prev) => {
      if (!prev) return prev;
      const updated = { ...prev };
      const mod = updated.modules?.find((m) => m.index === moduleIndex);
      if (mod) {
        mod.completed = true;
        mod.completedTopics = mod.totalTopics;
      }
      updated.overall.modulesCompleted++;
      return updated;
    });
  };

  // fetch quiz
  const fetchQuiz = async () => {
    const res = await fetch(`${API_BASE}/api/tutor/quiz`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ module: moduleData.title }),
    });
    const data = await res.json();
    setQuiz(data.quiz || []);
  };

  if (!moduleData) return <p className="p-8">Module not found</p>;

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl p-6 shadow-lg">
        <h1 className="text-3xl font-bold">Module {moduleIndex + 1}: {moduleData.title}</h1>
        <p className="mt-2 opacity-90">Explore topics, resources, and tasks.</p>
      </div>

      {/* Topics */}
      <div className="bg-gray-900 text-white rounded-xl p-6 shadow">
        <h2 className="text-xl font-semibold mb-3">📖 Topics</h2>
        <ul className="list-disc pl-6 space-y-1">
          {moduleData.topics.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </div>

      {/* Resources */}
      <div className="bg-gray-900 text-white rounded-xl p-6 shadow">
        <h2 className="text-xl font-semibold mb-3">📚 Resources</h2>
        {resources.length > 0 ? (
          <ul className="list-disc pl-6 space-y-2">
            {resources.map((r, i) => (
              <li key={i}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  {r.title}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p>No resources available.</p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          onClick={markComplete}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded shadow"
        >
          Mark as Complete
        </button>

        <button
          onClick={() => navigate(-1)} // ✅ go back in history
          className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded shadow"
        >
          Back
        </button>
      </div>

      <button
      className="px-4 py-2 bg-blue-600 text-white rounded"
      onClick={() =>
        navigate(`/tutor/module/${id}/quiz`, { state: { course } })
        }
        >
          Take Exam
          </button>

      {/* Quiz Display */}
      {quiz && quiz.length > 0 && (
        <div className="bg-gray-800 text-white p-6 rounded-xl mt-6">
          <h2 className="text-lg font-semibold mb-4">📝 Quiz</h2>
          <ul className="space-y-3">
            {quiz.map((q, i) => (
              <li key={i} className="bg-gray-700 p-3 rounded">
                {q.question}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
