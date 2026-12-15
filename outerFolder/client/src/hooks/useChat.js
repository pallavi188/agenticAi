import { useCallback, useRef, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

const newId = () => crypto.randomUUID();

export default function useChat() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const sessionId = useRef(newId());

  const send = useCallback(async (text) => {
    const message = text.trim();
    if (!message || loading) return;

    setError("");
    setLoading(true);
    setMessages((m) => [...m, { role: "user", text: message }, { role: "ai", text: "" }]);

    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, sessionId: sessionId.current }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Request failed.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setMessages((m) => {
          const copy = [...m];
          const last = copy[copy.length - 1];
          copy[copy.length - 1] = { ...last, text: last.text + chunk };
          return copy;
        });
      }
    } catch (err) {
      setError(err.message || "Could not reach the server. Is it running on port 3000?");
      setMessages((m) => (m[m.length - 1]?.text === "" ? m.slice(0, -1) : m));
    } finally {
      setLoading(false);
    }
  }, [loading]);

  const reset = useCallback(async () => {
    fetch(`${API_URL}/api/chat/${sessionId.current}`, { method: "DELETE" }).catch(() => {});
    sessionId.current = newId();
    setMessages([]);
    setError("");
  }, []);

  return { messages, loading, error, send, reset };
}
