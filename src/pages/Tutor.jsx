import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import TutorDashboard from "../components/TutorDashboard";
import VoiceTutor from "../components/VoiceTutor";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Tutor() {
  const location = useLocation();
  const navigate = useNavigate();
  const course = location.state?.course;

  const [progress, setProgress] = useState({
    modules: [],
    overall: {
      modulesCompleted: 0,
      totalModules: 0,
      quizzesTaken: 0,
      homeworkSubmitted: false,
      weakTopics: [],
      schedule: []
    }
  });

  // redirect if no course
  useEffect(() => {
    if (!course) navigate("/");
  }, [course, navigate]);

  // fetch progress
  useEffect(() => {
    if (course) {
      fetch(`${API_BASE}/api/tutor/progress`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId: course.id || "demoUser", course }),
      })
        .then((res) => res.json())
        .then((data) => setProgress(data));
    }
  }, [course]);

  // mark module complete
  const handleComplete = async (idx) => {
    const res = await fetch(`${API_BASE}/api/tutor/complete`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId: course.id || "demoUser", moduleIndex: idx }),
    });
    const updated = await res.json();
    setProgress(updated); // ✅ update state so dashboard shows
  };

  // submit homework
  const handleHomeworkUpload = async (e, idx) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("homeworkZip", file);

    await fetch(`${API_BASE}/api/tutor/upload-homework`, {
      method: "POST",
      body: formData,
    });

    // ✅ mark homework submitted
    setProgress((prev) => ({
      ...prev,
      overall: { ...prev.overall, homeworkSubmitted: true }
    }));
  };

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-2xl p-6 shadow-lg">
        <h1 className="text-4xl font-bold">🧑‍🏫 Virtual Tutor Dashboard</h1>
        <p className="text-lg mt-2 opacity-90">
          Track your progress, explore modules, and interact with your AI tutor.
        </p>
      </div>

      {/* Progress Overview */}
      <TutorDashboard progress={progress.overall} />

      {/* Modules Grid */}
      <div className="bg-gray-900 text-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-semibold mb-6">📚 Modules</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {course?.modules?.map((m, idx) => {
            const moduleProgress =
              (progress.modules || []).find((p) => p.index === idx) || {
                completedTopics: 0,
                totalTopics: m.topics.length,
                completed: false,
              };

            const percent = Math.round(
              (moduleProgress.completedTopics / moduleProgress.totalTopics) * 100
            );

            return (
              <div
                key={idx}
                className={`p-6 rounded-2xl shadow transition transform hover:-translate-y-1
                  ${moduleProgress.completed ? "bg-green-700" : "bg-gray-800 hover:shadow-2xl"}
                `}
              >
                <h3 className="font-semibold text-lg mb-2">
                  Module {idx + 1}: {m.title}
                </h3>
                <p className="text-sm text-gray-300 mb-3">
                  {m.topics?.slice(0, 3).join(", ")}...
                </p>

                {/* Stats */}
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs bg-indigo-200 text-indigo-800 px-2 py-1 rounded-full">
                    {m.topics.length} Topics
                  </span>
                  <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded-full">
                    {percent}% Complete
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-700 rounded-full h-2 mb-3">
                  <div
                    className="bg-green-400 h-2 rounded-full transition-all"
                    style={{ width: `${percent}%` }}
                  />
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      navigate(`/tutor/module/${idx}`, { state: { course, progress } })
                    }
                    className="px-3 py-1 rounded bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    Open
                  </button>

                  <button
                    onClick={() => handleComplete(idx)}
                    className="px-3 py-1 rounded bg-green-600 hover:bg-green-700 text-white"
                  >
                    {moduleProgress.completed ? "Completed" : "Mark Complete"}
                  </button>
                </div>

                {/* Homework */}
                <div className="mt-3">
                  <label className="block text-sm font-medium mb-1">
                    Submit Homework (.zip)
                  </label>
                  <input
                    type="file"
                    accept=".zip"
                    onChange={(e) => handleHomeworkUpload(e, idx)}
                    className="block w-full text-sm text-gray-300 file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-yellow-500 file:text-white hover:file:bg-yellow-600"
                  />
                  {progress.overall.homeworkSubmitted && (
                    <p className="mt-1 text-green-400 text-sm">✅ Homework submitted</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Voice Tutor */}
      <div className="sticky bottom-6">
        <VoiceTutor />
      </div>
    </div>
  );
}
