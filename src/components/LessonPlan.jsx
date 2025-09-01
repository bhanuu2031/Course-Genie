import React from "react";

export default function LessonPlan({ plan }) {
  if (!plan || plan.length === 0) return null;

  return (
    <div className="p-4 bg-white dark:bg-gray-900 rounded-xl shadow">
      <h2 className="text-xl font-bold">📅 Lesson Plan</h2>
      {plan.map(week => (
        <div key={week.week} className="mt-3">
          <h3 className="font-semibold">Week {week.week}</h3>
          <p>Goals: {week.goals.join(", ")}</p>
          <ul className="list-disc pl-6">
            {week.dailyTasks.map((t, i) => (
              <li key={i}>{t.day}: {t.task}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
