import React from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex flex-col text-white">
      
      {/* 🌟 Hero Section */}
      <main className="flex flex-col items-center justify-center flex-1 text-center px-6 relative">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-yellow-300 via-pink-400 to-red-500 bg-clip-text text-transparent animate-fadeIn">
          Build Smarter Courses with AI
        </h2>
        <p className="max-w-2xl text-lg text-gray-200 mb-8 animate-fadeIn delay-200">
          Instantly generate personalized learning paths tailored to your 
          skills, goals, and interests. Choose your topic, and let AI 
          create the roadmap. 🚀
        </p>

        <div className="space-x-4">
          <Link
            to="/course-generator"
            className="px-8 py-3 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-xl font-bold shadow-lg hover:scale-105 transform transition"
          >
            Get Started
          </Link>
          <Link
            to="/about"
            className="px-8 py-3 bg-white/20 hover:bg-white/30 rounded-xl font-bold transition"
          >
            Learn More
          </Link>
        </div>

        {/* Decorative glowing shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-pink-400/30 rounded-full blur-3xl animate-bounce-slow"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-yellow-400/30 rounded-full blur-2xl animate-bounce-slow delay-300"></div>
      </main>

      {/* 🌟 Footer (Contact Section) */}
      <footer
        id="contact"
        className="bg-white/10 backdrop-blur-md py-6 text-center text-gray-200 text-sm"
      >
        <p className="mb-1">
          📩 Bhanu Srivastava –{" "}
          <a
            href="mailto:bhannuu2031@gmail.com"
            className="underline hover:text-yellow-300"
          >
            bhannuu2031@gmail.com
          </a>
        </p>
        <p>© {new Date().getFullYear()} AI CourseGen. All rights reserved.</p>
      </footer>
    </div>
  );
}
