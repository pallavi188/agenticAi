# Adarsh – MERN Mentor Chatbot

A web chatbot built on an agentic AI project. "Adarsh" is a joyful senior developer who explains MERN stack topics, remembers the conversation, and can search the web for up-to-date information. Answers stream into the browser as they are generated.

<p align="center">
  <img src="screenshots/chat-1.png" alt="Chat answering a JavaScript question" width="48%" />
  <img src="screenshots/chat-2.png" alt="Chat with a numbered list and inline code" width="48%" />
</p>

## Features

- Streaming replies, shown word by word
- Markdown rendering with code blocks and a copy button
- Web search through Tavily for current information
- Conversation memory for each browser session
- "New chat" button to reset the conversation
- Light and dark themes that follow the system setting
- The original terminal version (`index.js`) still works

## Tech stack

- **Frontend:** React, Vite, react-markdown
- **Backend:** Node.js, Express
- **AI:** LangChain agent with Google Gemini (`gemini-3.5-flash-lite`)
- **Search tool:** Tavily

## Project structure

```
outerFolder/
├── client/            React + Vite frontend
│   └── src/
│       ├── components/    ChatWindow, Message, ChatInput
│       └── hooks/         useChat (handles streaming)
└── server/
    ├── index.js       Original terminal chatbot
    ├── agent.js       Model, search tool and agent
    └── server.js      Express API (POST /api/chat)
```

## Getting started

Requires Node.js 20 or newer.

1. Clone the repo and open it:
   ```
   git clone <your-repo-url>
   cd <repo-folder>/outerFolder
   ```

2. Create `server/.env` with your keys (see `server/.env.example`):
   ```
   GOOGLE_API_KEY=your_google_api_key
   TAVILY_API_KEY=your_tavily_api_key
   ```

3. Start the server:
   ```
   cd server
   npm install
   npm run dev
   ```

4. In a second terminal, start the client:
   ```
   cd client
   npm install
   npm run dev
   ```

5. Open http://localhost:5173

To use the original terminal version instead, run `npm run terminal` inside `server`.

## Roadmap

- MongoDB for permanent chat history
- Sidebar with past conversations
- Login and signup
- "Searching the web…" indicator while the tool runs
