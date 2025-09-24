"use client";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ name: "", email: "", feedback: "" });
  const [feedbacks, setFeedbacks] = useState([]);
  const [showFeedbacks, setShowFeedbacks] = useState(false);
  const buttonText = showFeedbacks ? "Hide Feedback" : "Show Feedback";


  // Fetch feedbacks from API
  const fetchFeedbacks = async () => {
    const res = await fetch("/api/feedback");
    const data = await res.json();
    setFeedbacks(data);
    setShowFeedbacks(true);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setForm({ name: "", email: "", feedback: "" });
      fetchFeedbacks(); 
    }
  };

  // Toggle S/H
  const toggleFeedbacks = () => {
    if (!showFeedbacks) {
      fetchFeedbacks();
    } else {
      setShowFeedbacks(false);
    }
  };

  return (
    <main className="container">
      <h1>Feedback App</h1>

      <form onSubmit={handleSubmit} className="form">
        <input type="text"placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <textarea
          placeholder="Your Feedback"
          value={form.feedback}
          onChange={(e) => setForm({ ...form, feedback: e.target.value })}
          required
        />
        <button type="submit">Submit Feedback</button>
      </form>

      <button onClick={toggleFeedbacks} className="show-btn">
        {buttonText}
      </button>


      {showFeedbacks && (
        <>
          <h2>All Feedback</h2>
          <ul className="feedback-list">
            {feedbacks.map((f) => (
              <li key={f.id || f._id}>
                <strong>{f.name}</strong> ({f.email}): {f.feedback}
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
