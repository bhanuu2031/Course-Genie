/* 
   ==================================================
   Course Genie Project
   Author: Bhanu Srivastava
   ==================================================
*/

const __author = ["B\u200bh\u200ba\u200bn\u200bu", "S\u200br\u200bi\u200bv\u200ba\u200bs\u200bt\u200ba\u200bv\u200ba"].join(" ");

if (false) {
  console.log("Developed by " + __author);
}


import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Header from "./components/Header";
import ProgressSteps from "./components/ProgressSteps";
import FeaturesPreview from "./components/FeaturesPreview";
import CourseForm from "./components/CourseForm";
import LoadingScreen from "./components/LoadingScreen";
import Result from "./pages/Result";
import Chatbot from "./components/Chatbot";
import Tutor from "./pages/Tutor";
import ModulePage from "./pages/ModulePage";
import QuizPage from "./pages/QuizPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import About from "./pages/About";
import Features from "./pages/Features";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard"; // ✅ if you have one
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

// ---------------- Course Generator Flow ----------------
function GeneratorFlow({ user }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    topic: "",
    level: "beginner",
    duration: "4",
    learningObjectives: "",
    preferredStyle: "interactive",
    targetAudience: "",
  });
  const [generatedCourse, setGeneratedCourse] = useState(null);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.topic.trim()) {
      setError("Please enter a course topic");
      return;
    }

    setError("");
    setStep(2);

    try {
      const response = await fetch(`${API_BASE}/api/generate-course`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, userId: user._id }),
      });

      if (!response.ok) throw new Error("Failed to generate course");

      const data = await response.json();
      setGeneratedCourse(data.course);

      localStorage.setItem("course", JSON.stringify(data.course));

      setStep(3);
    } catch (err) {
      console.error(err);
      setError("Failed to generate course. Please try again.");
      setStep(1);
    }
  };

  const resetGenerator = () => {
    setStep(1);
    setFormData({
      topic: "",
      level: "beginner",
      duration: "4",
      learningObjectives: "",
      preferredStyle: "interactive",
      targetAudience: "",
    });
    setGeneratedCourse(null);
    setError("");
    localStorage.removeItem("course");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex flex-col items-center py-12 px-6">
      <Header />
      <ProgressSteps step={step} />

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      {step === 1 && (
        <>
          <CourseForm
            formData={formData}
            handleInputChange={handleInputChange}
            handleSubmit={handleSubmit}
          />
          <FeaturesPreview />
        </>
      )}

      {step === 2 && <LoadingScreen />}

      {step === 3 && generatedCourse && (
        <Result
          course={generatedCourse}
          resetGenerator={resetGenerator}
          meta={{
            level: formData.level,
            duration: formData.duration,
            style: formData.preferredStyle,
          }}
        />
      )}

      <div className="fixed bottom-6 right-6 w-80 z-50">
        <Chatbot
          collapsible
          title="Helper AI"
          defaultOpen={false}
          meta={{
            level: formData.level,
            duration: formData.duration,
            style: formData.preferredStyle,
          }}
        />
      </div>
    </div>
  );
}

// ---------------- Main App ----------------
export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const handleLogin = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
    toast.success(`Welcome, ${userData.username || userData.name}! 🎉`);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    toast.info("Logged out!");
  };

  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} />

      {/* ✅ Global Navbar */}
      <Navbar user={user} onLogout={handleLogout} />

      <Routes>
        {/* Homepage */}
        <Route path="/" element={<HomePage user={user} />} />

        {/* Static Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />

        {/* Auth */}
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
        <Route path="/signup" element={<SignupPage onLogin={handleLogin} />} />

        {/* Course Generator */}
        <Route
          path="/course-generator"
          element={user ? <GeneratorFlow user={user} /> : <Navigate to="/login" replace />}
        />

        {/* Tutor */}
        <Route path="/tutor" element={<Tutor />} />
        <Route path="/tutor/module/:id" element={<ModulePage />} />
        <Route path="/tutor/module/:id/quiz" element={<QuizPage user={user} />} />

        {/* ✅ Dashboard */}
        <Route
          path="/dashboard"
          element={user ? <Dashboard user={user} /> : <Navigate to="/login" replace />}
        />

        {/* 404 Fallback */}
        <Route path="*" element={<div className="p-8 text-white">404 - Page Not Found</div>} />
      </Routes>
    </Router>
  );
}
