import React from "react";

export default function Homework({ data }) {
  return (
    <div className="p-4 bg-white dark:bg-gray-900 rounded-xl shadow">
      <h2 className="text-xl font-bold">📂 Homework</h2>
      <ul className="list-disc pl-6">
        {data.tasks.map((t, i) => <li key={i}>{t}</li>)}
      </ul>
      <h3 className="mt-3 font-semibold">Rubric</h3>
      <ul>
        {data.rubric.map((r, i) => (
          <li key={i}>{r.criteria} ({r.points} pts)</li>
        ))}
      </ul>
    </div>
  );
}
