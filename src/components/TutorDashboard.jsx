import React from "react";
import {
  BookOpen,
  ClipboardList,
  Folder,
  AlertTriangle,
  Clock,
  Award,
} from "lucide-react";

export default function TutorDashboard({ progress = {} }) {
  const modulesCompleted = progress.modulesCompleted ?? 0;
  const totalModules = progress.totalModules ?? 0;
  const quizzesTaken = progress.quizzesTaken ?? 0;
  const homeworkSubmitted = progress.homeworkSubmitted ?? false;
  const weakTopics = progress.weakTopics ?? [];
  const schedule = progress.schedule ?? [];
  const totalMarks = progress.totalMarks ?? 0;
  const modules = progress.modules ?? [];

  const percentModules = totalModules
    ? Math.round((modulesCompleted / totalModules) * 100)
    : 0;

  const attemptedModules = modules.filter((m) => m.quizScore !== null).length;
  const averageScore =
    attemptedModules > 0
      ? Math.round(totalMarks / (attemptedModules * 50) * 100)
      : 0;

  return (
    <div className="p-6 rounded-2xl shadow-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
      <h2 className="text-2xl font-bold mb-6">📊 Your Progress</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Modules */}
        <div className="bg-white text-gray-800 p-4 rounded-xl shadow">
          <p className="flex items-center gap-2 font-semibold">
            <BookOpen size={20} /> Modules Completed
          </p>
          <p className="text-lg">
            {modulesCompleted}/{totalModules}
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="bg-green-500 h-2 rounded-full"
              style={{ width: `${percentModules}%` }}
            />
          </div>
        </div>

        {/* Quizzes */}
        <div className="bg-white text-gray-800 p-4 rounded-xl shadow">
          <p className="flex items-center gap-2 font-semibold">
            <ClipboardList size={20} /> Quizzes Taken
          </p>
          <p className="text-lg">{quizzesTaken}</p>
        </div>

        {/* Total Marks */}
        <div className="bg-white text-gray-800 p-4 rounded-xl shadow">
          <p className="flex items-center gap-2 font-semibold">
            <Award size={20} /> Total Marks
          </p>
          <p className="text-lg">{totalMarks}</p>
        </div>

        {/* Average Score */}
        <div className="bg-white text-gray-800 p-4 rounded-xl shadow">
          <p className="flex items-center gap-2 font-semibold">
            <Award size={20} /> Avg Quiz Performance
          </p>
          <p className="text-lg">{averageScore}%</p>
        </div>

        {/* Weak Topics */}
        <div className="bg-white text-gray-800 p-4 rounded-xl shadow">
          <p className="flex items-center gap-2 font-semibold">
            <AlertTriangle size={20} /> Weak Topics
          </p>
          <p>{weakTopics.length > 0 ? weakTopics.join(", ") : "None 🎉"}</p>
        </div>

        {/* Spaced Repetition */}
        <div className="bg-white text-gray-800 p-4 rounded-xl shadow">
          <p className="flex items-center gap-2 font-semibold">
            <Clock size={20} /> Spaced Repetition Schedule
          </p>
          <p>{schedule.length > 0 ? schedule.join(", ") : "Not yet scheduled"}</p>
        </div>
      </div>

      {/* ✅ Per Module Quiz Scores */}
      {modules.length > 0 && (
        <div className="mt-6 bg-white text-gray-800 p-4 rounded-xl shadow">
          <p className="font-semibold mb-2">🎯 Quiz Scores per Module</p>
          <ul className="space-y-1">
            {modules.map((m, idx) => (
              <li key={idx} className="text-sm">
                Module {idx + 1}:{" "}
                {m.quizScore !== null ? (
                  <span className="text-green-600 font-medium">
                    {m.quizScore} / 50
                  </span>
                ) : (
                  <span className="text-gray-500">Not Attempted</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
