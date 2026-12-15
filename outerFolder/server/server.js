import express from "express";
import cors from "cors";
import { HumanMessage, AIMessage } from "langchain";
import { agent, createSystemMessage } from "./agent.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: [
  "http://localhost:5173",
  "https://agentic-ai-black-nine.vercel.app"
] }));
app.use(express.json({ limit: "1mb" }));

// One conversation history per session (in memory, resets when the server restarts)
const sessions = new Map();

function getSession(sessionId) {
  if (!sessions.has(sessionId)) sessions.set(sessionId, [createSystemMessage()]);
  return sessions.get(sessionId);
}

app.post("/api/chat", async (req, res) => {
  const { message, sessionId } = req.body ?? {};

  if (!message?.trim() || !sessionId) {
    return res.status(400).json({ error: "Both message and sessionId are required." });
  }

  const messages = getSession(sessionId);
  messages.push(new HumanMessage(message));

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("X-Accel-Buffering", "no");

  try {
    const stream = await agent.stream({ messages }, { streamMode: "messages" });

    let aiResponse = "";
    for await (const [chunk] of stream) {
      const type = chunk.getType?.() ?? chunk._getType?.();
      if (type === "tool") continue; // do not show raw search results
      const text = chunk.text ?? "";
      if (!text) continue;
      aiResponse += text;
      res.write(text);
    }

    messages.push(new AIMessage(aiResponse));
    res.end();
  } catch (err) {
    console.error("Chat error:", err);
    messages.pop(); // drop the question that failed so history stays clean
    if (!res.headersSent) {
      res.status(500).json({ error: "The model could not answer. Check your API keys and try again." });
    } else {
      res.end("\n\n[Something went wrong while answering. Please try again.]");
    }
  }
});

app.delete("/api/chat/:sessionId", (req, res) => {
  sessions.delete(req.params.sessionId);
  res.json({ ok: true });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
