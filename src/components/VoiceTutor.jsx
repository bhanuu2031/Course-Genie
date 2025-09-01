import React, { useState } from "react";

export default function VoiceTutor() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleAsk = async () => {
    const res = await fetch("/api/tutor/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question })
    });
    const data = await res.json();
    setAnswer(data.answer?.answer || "No response");

    // TTS
    const utter = new SpeechSynthesisUtterance(data.answer?.answer);
    speechSynthesis.speak(utter);
  };

  const handleVoice = () => {
    const rec = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    rec.onresult = e => setQuestion(e.results[0][0].transcript);
    rec.start();
  };


}
