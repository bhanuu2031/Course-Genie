🎓 Course Genie – AI-Powered Course & Tutor Platform
Course Genie is an AI-powered platform that helps learners generate personalized courses, interact with an AI tutor, take auto-generated quizzes, and track their progress with resources & assignments. It’s built with React (Vite + TailwindCSS) on the frontend, and Node.js + Express + Ollama (LLM backend) on the backend.

✨ Features

📝 Course Generator
Enter topic, level, duration, style, and objectives.
Get a structured course syllabus with:
Overview
Modules with subtopics
Curated learning resources (YouTube, Coursera, Wikipedia, etc.).

🤖 AI Tutor (Virtual Assistant)
Chat with an AI tutor for explanations.
Get bullet-point hints for problem solving.
Provides real resource links for deeper learning.

🧪 Quiz System
Auto-generates topic-specific MCQs using Ollama (Llama3).
Grading system: calculates marks, shows per-question feedback.
Tracks weak topics for revision.

📊 Progress Tracker
Tracks modules completed, quizzes taken, total marks.
Monitors weak areas and suggests revisions.
Homework upload support (.zip).

🎨 UI/UX
Built with React + TailwindCSS.
Dark mode toggle.
Floating chatbot with minimize button.
Interactive quiz interface with correct/wrong answer highlighting.

🛠️ Tech Stack

Frontend
React 18 (Vite)
TailwindCSS
Framer Motion (animations)
Lucide-react (icons)

Backend
Node.js + Express
Ollama (local LLM runtime, e.g. llama3.2:3b)
MongoDB Atlas (user & course persistence)

Other Tools
Multer (homework upload)
dotenv (config)
CORS middleware

⚙️ Setup & Installation
1️⃣ Clone Repo
git clone https://github.com/yourusername/course-genie.git
cd course-genie

2️⃣ Backend Setup
cd server
npm install
Install Ollama locally → Ollama Docs
Pull a model (e.g., llama3.2:3b):
ollama pull llama3.2:3b


Create .env file:
PORT=5000
OLLAMA_MODEL=llama3.2:3b
OLLAMA_HOST=http://127.0.0.1:11434
MONGO_URI=your_mongodb_connection_string


Start backend:
node index.js

3️⃣ Frontend Setup
cd ..
npm install
npm run dev

🚀 Usage
Open http://localhost:5173 in your browser.
Enter a topic and generate a course.
Chat with the AI tutor for explanations & resources.
Take quizzes and check your scores.
Track progress & upload homework.

✅ Roadmap
 User authentication (login/signup).
 Store user progress in MongoDB.
 Export course syllabus as PDF.
 Gamified badges & leaderboards.
 Add spaced repetition reminders.

🤝 Contributing
Pull requests are welcome! Please fork the repo and create a feature branch.

📜 License
MIT License © 2025 [Chitrabhanu Srivastava]