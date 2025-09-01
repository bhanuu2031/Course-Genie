import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Dashboard({ user }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${API_BASE}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        if (data?.courses) {
          // unwrap `courses.course` (populated by backend)
          const parsed = data.courses.map((c) => ({
            ...c.course,
            progress: c.progress || {},
          }));
          setCourses(parsed);
        }
      } catch (err) {
        console.error("Error loading courses:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return <p className="text-center p-8 text-white">Loading your courses...</p>;
  }

  if (!courses.length) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center text-white">
        <p className="text-xl font-semibold">
          No courses found. 🚀 Generate your first course!
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-8">
      <h1 className="text-3xl font-bold text-white mb-8">📚 Your Courses</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course, i) => (
          <div
            key={course._id || i}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20 hover:scale-105 transition-transform duration-300"
          >
            <h2 className="text-xl font-bold text-yellow-300 mb-2">
              {course.topic}
            </h2>
            <p className="text-gray-200 text-sm mb-3">
              Level: <span className="capitalize">{course.level}</span> • {course.duration} weeks
            </p>

            <p className="text-gray-300 text-sm mb-4 line-clamp-2">
              {course.learningObjectives || "No objectives provided."}
            </p>

            <button
              onClick={() => navigate("/tutor", { state: { course } })}
              className="w-full py-2 rounded-lg font-semibold bg-gradient-to-r from-yellow-400 to-pink-500 text-white shadow-md hover:opacity-90 transition"
            >
              Resume Course
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
