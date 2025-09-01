import React from "react";

export default function CourseForm({ formData, handleInputChange, handleSubmit }) {
  return (
    <form
      onSubmit={handleSubmit}
      className="p-10 rounded-3xl space-y-10 text-white bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 shadow-2xl animate-fadeIn"
    >
      {/* Title */}
      <h2 className="text-4xl font-extrabold text-center bg-gradient-to-r from-yellow-300 via-pink-400 to-red-500 bg-clip-text text-transparent">
        🎓 Customize Your Course
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Course Topic */}
        <div>
          <label className="block mb-2 font-semibold">Course Topic *</label>
          <input
            type="text"
            name="topic"
            placeholder="e.g., Machine Learning Basics"
            value={formData.topic}
            onChange={handleInputChange}
            className="w-full px-5 py-3 rounded-xl bg-white/20 backdrop-blur-md text-white placeholder-gray-200 shadow-md focus:ring-2 focus:ring-pink-400 outline-none"
            required
          />
        </div>

        {/* Difficulty Level */}
        <div>
          <label className="block mb-2 font-semibold">Difficulty Level</label>
<select
  name="level"
  value={formData.level}
  onChange={handleInputChange}
  className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 appearance-none"
>
  <option className="bg-purple-700 text-white" value="beginner">Beginner</option>
  <option className="bg-purple-700 text-white" value="intermediate">Intermediate</option>
  <option className="bg-purple-700 text-white" value="advanced">Advanced</option>
          </select>
        </div>

        {/* Duration */}
        <div>
          <label className="block mb-2 font-semibold">Duration (weeks)</label>
          <input
            type="number"
            name="duration"
            value={formData.duration}
            onChange={handleInputChange}
            className="w-full px-5 py-3 rounded-xl bg-white/20 backdrop-blur-md text-white shadow-md focus:ring-2 focus:ring-yellow-400 outline-none"
          />
        </div>

        {/* Learning Objectives */}
        <div>
          <label className="block mb-2 font-semibold">Learning Objectives</label>
          <textarea
            name="learningObjectives"
            value={formData.learningObjectives}
            onChange={handleInputChange}
            className="w-full px-5 py-3 rounded-xl bg-white/20 backdrop-blur-md text-white placeholder-gray-200 shadow-md focus:ring-2 focus:ring-purple-400 outline-none"
            placeholder="e.g., Understand basics of ML, implement models..."
          />
        </div>

        {/* Preferred Learning Style */}
        <div>
          <label className="block mb-2 font-semibold">Preferred Learning Style</label>
          <select
            name="preferredStyle"
            value={formData.preferredStyle}
            onChange={handleInputChange}
            className="w-full px-5 py-3 rounded-xl bg-white/20 backdrop-blur-md text-white shadow-md focus:ring-2 focus:ring-pink-400 outline-none"
          >
  <option className="bg-purple-700 text-white" value="beginner">Interactive</option>
  <option className="bg-purple-700 text-white" value="intermediate">Theory-Based</option>
  <option className="bg-purple-700 text-white" value="advanced">Practical-Based</option>
          </select>
        </div>

        {/* Target Audience */}
        <div>
          <label className="block mb-2 font-semibold">Target Audience</label>
          <input
            type="text"
            name="targetAudience"
            placeholder="e.g., Students, professionals"
            value={formData.targetAudience}
            onChange={handleInputChange}
            className="w-full px-5 py-3 rounded-xl bg-white/20 backdrop-blur-md text-white placeholder-gray-200 shadow-md focus:ring-2 focus:ring-red-400 outline-none"
          />
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full py-4 rounded-2xl font-bold text-lg shadow-lg bg-gradient-to-r from-yellow-400 via-pink-500 to-red-500 hover:scale-105 hover:shadow-2xl transition transform duration-300"
      >
        🚀 Generate Course
      </button>
    </form>
  );
}
