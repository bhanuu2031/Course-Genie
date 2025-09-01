import React, { useState } from "react";

export default function Quiz({ questions }) {
  const [answers, setAnswers] = useState({});

  const handleAnswer = (idx, opt) => {
    setAnswers({ ...answers, [idx]: opt });
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-900 rounded-xl shadow">
      <h2 className="text-xl font-bold">📝 Quiz</h2>
      {questions.map((q, idx) => (
        <div key={idx} className="mt-3">
          <p>{q.question}</p>
          {q.options.map(opt => (
            <button
              key={opt}
              className={`px-2 py-1 border rounded m-1 ${
                answers[idx] === opt ? "bg-blue-500 text-white" : "bg-gray-200"
              }`}
              onClick={() => handleAnswer(idx, opt)}
            >
              {opt}
            </button>
          ))}
          {answers[idx] && (
            <p className="mt-1 text-sm">
              {answers[idx] === q.correct ? "✅ Correct!" : `❌ Wrong! Correct: ${q.correct}`}  
              <br /> {q.explanation}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
