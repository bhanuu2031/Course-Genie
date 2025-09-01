import React, { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function QuizPage({ user }) {
  const { id } = useParams(); // module index
  const location = useLocation();
  const navigate = useNavigate();

  const course = location.state?.course || JSON.parse(localStorage.getItem("course"));
  const moduleIndex = Number(id);

  const [quiz, setQuiz] = useState([]);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  // ✅ fetch quiz
  useEffect(() => {
    if (!course) {
      navigate("/");
      return;
    }

    fetch(`${API_BASE}/api/tutor/quiz`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: user?.id || "demoUser",  // ✅ safe fallback
        courseId: course.id || "demoCourse",
        moduleIndex,
        course,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
          setQuiz([]);
        } else {
          setQuiz(Array.isArray(data.quiz) ? data.quiz : []);
        }
      })
      .catch((err) => {
        console.error("Quiz fetch error:", err);
        setError("Failed to load quiz. Please try again.");
      });
  }, [course, moduleIndex, navigate, user]);

  const handleOptionChange = (qId, option) => {
    setAnswers((prev) => ({ ...prev, [qId]: option }));
  };

 const handleSubmit = () => {
  fetch(`${API_BASE}/api/tutor/submit-quiz`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId: user?.id || "demoUser",
      courseId: course.id || "demoCourse",
      moduleIndex,
      answers,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.error) {
        setError(data.error);
      } else {
        setScore(data.score);
        setSubmitted(true);
      }
    })
    .catch((err) => {
      console.error("Submit error:", err);
      setError("Failed to submit quiz.");
    });
};

  if (!quiz.length && !error && !submitted) {
    return <p className="p-8 text-center">Loading quiz...</p>;
  }

  if (error) {
    return (
      <div className="p-8 text-center text-red-500 font-semibold">
        ⚠️ {error}
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        📝 Module {moduleIndex + 1}: {course?.modules?.[moduleIndex]?.title} – Quiz
      </h1>

      {quiz.map((q, i) => (
        <div
          key={q.id || i}
          className="bg-gray-800 text-white p-4 rounded-xl shadow space-y-2"
        >
          <p className="font-medium">
            {i + 1}. {q.question}
          </p>
          {q.options?.map((opt, j) => {
            const isCorrect = submitted && opt === q.answer;
            const isWrong =
              submitted && answers[q.id] === opt && answers[q.id] !== q.answer;

            return (
              <label
                key={`${q.id}-${j}`}
                className={`block p-2 rounded cursor-pointer ${
                  isCorrect
                    ? "bg-green-600"
                    : isWrong
                    ? "bg-red-600"
                    : "hover:bg-gray-700"
                }`}
              >
                <input
                  type="radio"
                  name={`q-${q.id}`}
                  value={opt}
                  disabled={submitted}
                  checked={answers[q.id] === opt}
                  onChange={() => handleOptionChange(q.id, opt)}
                  className="mr-2"
                />
                {opt}
              </label>
            );
          })}
        </div>
      ))}

      {!submitted ? (
        <button
          onClick={handleSubmit}
          className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-white font-semibold"
        >
          Submit Quiz
        </button>
      ) : (
        <p className="text-lg font-bold text-green-400 mt-4">
          ✅ Your Score: {score} / {quiz.length * 5}
        </p>
      )}
    </div>
  );
}
