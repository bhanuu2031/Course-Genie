    import React from "react";

export default function Features() {
  const features = [
    {
      title: "🤖 AI-Powered Course Generation",
      desc: "Instantly generate a tailored syllabus with modules, topics, and resources.",
    },
    {
      title: "📚 Interactive Learning",
      desc: "Includes quizzes, tutor sessions, and homework to reinforce learning.",
    },
    {
      title: "🎯 Personalized Roadmap",
      desc: "Customized to your skill level, duration, and preferred learning style.",
    },
    {
      title: "🧠 Smart Tutor",
      desc: "Ask questions anytime and get instant AI-driven explanations.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-600 to-orange-400 text-white p-12">
      <h1 className="text-4xl font-bold text-center mb-10">✨ Features</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {features.map((f, idx) => (
          <div
            key={idx}
            className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg hover:scale-105 transition"
          >
            <h2 className="text-2xl font-semibold mb-2">{f.title}</h2>
            <p className="text-gray-100">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
