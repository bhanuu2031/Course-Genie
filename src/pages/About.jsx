import React from "react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white p-8">
      <h1 className="text-4xl font-bold mb-4">📘 About AI CourseGen</h1>
      <p className="text-lg max-w-3xl text-center leading-relaxed">
        AI CourseGen is your personal AI-powered tutor that designs structured
        courses based on your needs. Enter your topic, difficulty, and learning
        style, and let AI build a complete syllabus with modules, resources, and
        quizzes.
      </p>
      <p className="mt-6 text-yellow-300 font-semibold">
        🚀 Built by Bhanu Srivastava
      </p>
    </div>
  );
}
