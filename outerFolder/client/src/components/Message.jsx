import { useState } from "react";
import ReactMarkdown from "react-markdown";

function CodeBlock({ children, className }) {
  const [copied, setCopied] = useState(false);
  const code = String(children).replace(/\n$/, "");
  const lang = /language-(\w+)/.exec(className || "")?.[1];

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="code">
      <div className="code-bar">
        <span>{lang || "code"}</span>
        <button onClick={copy}>{copied ? "Copied" : "Copy code"}</button>
      </div>
      <pre><code>{code}</code></pre>
    </div>
  );
}

const components = {
  code({ inline, className, children }) {
    const isBlock = !inline && (/language-/.test(className || "") || String(children).includes("\n"));
    return isBlock ? <CodeBlock className={className}>{children}</CodeBlock> : <code className="inline">{children}</code>;
  },
  pre: ({ children }) => <>{children}</>,
};

export default function Message({ role, text, streaming }) {
  if (role === "user") {
    return <div className="msg user"><p>{text}</p></div>;
  }
  return (
    <div className="msg ai">
      <div className="who">Adarsh</div>
      {text ? <ReactMarkdown components={components}>{text}</ReactMarkdown> : null}
      {streaming && !text && <span className="typing" aria-label="Adarsh is thinking"><i /><i /><i /></span>}
    </div>
  );
}
