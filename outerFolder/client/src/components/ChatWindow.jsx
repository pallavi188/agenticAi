import { useEffect, useRef } from "react";
import Message from "./Message.jsx";

const STARTERS = [
  "Explain how JWT login works in a MERN app",
  "What changed in the latest React release?",
  "Show me an Express route with error handling",
];

export default function ChatWindow({ messages, loading, onPick }) {
  const end = useRef(null);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="empty">
        <h2>What are we building today?</h2>
        <p>I explain MERN stack topics and can look up the latest information on the web.</p>
        <div className="starters">
          {STARTERS.map((s) => (
            <button key={s} onClick={() => onPick(s)}>{s}</button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="messages">
      {messages.map((m, i) => (
        <Message key={i} {...m} streaming={loading && i === messages.length - 1} />
      ))}
      <div ref={end} />
    </div>
  );
}
