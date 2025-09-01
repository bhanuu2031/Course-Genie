import React from "react";
import CourseOverview from "../components/CourseOverview";
import CourseModules from "../components/CourseModules";
import CourseResources from "../components/CourseResources";
import ActionButtons from "../components/ActionButtons";
import Chatbot from "../components/Chatbot";
import { useNavigate } from "react-router-dom";

export default function Result({ course, resetGenerator, meta }) {
  const navigate = useNavigate();

  const handleStartTutor = () => {
    // ✅ Save course in localStorage
    localStorage.setItem("course", JSON.stringify(course));

    // ✅ Go to Tutor Dashboard
    navigate("/tutor", { state: { course } });
  };

  return (
    <div className="space-y-8 p-6">
      {/* Overview, Modules, Resources */}
      <CourseOverview course={course} meta={meta} />
      <CourseModules modules={course.modules} />
      <CourseResources resources={course.resources} />

      {/* Action buttons */}
      <ActionButtons resetGenerator={resetGenerator} />

      {/* Start Tutor button */}
      <div className="mt-6 flex justify-center">
        <button
          onClick={handleStartTutor}
          className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg shadow-lg hover:scale-105 transform transition"
        >
          🚀 Start Tutor
        </button>
      </div>

      {/* Embedded Chatbot */}
      <div className="mt-10 bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">
          Ask Doubts to AI Tutor
        </h2>
        <Chatbot meta={meta} />
      </div>
    </div>
  );
}
