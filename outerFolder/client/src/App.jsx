import useChat from "./hooks/useChat.js";
import ChatWindow from "./components/ChatWindow.jsx";
import ChatInput from "./components/ChatInput.jsx";

export default function App() {
  const { messages, loading, error, send, reset } = useChat();

  return (
    <div className="app">
      <header>
        <h1>Adarsh<span>MERN mentor</span></h1>
        <button onClick={reset} disabled={loading || messages.length === 0}>New chat</button>
      </header>

      <main>
        <ChatWindow messages={messages} loading={loading} onPick={send} />
      </main>

      <footer>
        {error && <div className="error" role="alert">{error}</div>}
        <ChatInput onSend={send} disabled={loading} />
      </footer>
    </div>
  );
}
