
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { sendAIMessage } from "../services/api";
import sinchanImage from "../assets/sinchan.jpg";

// Formats AI responses using Markdown
function MarkdownMessage({ text }) {
  return (
    <div className="text-sm leading-6 text-slate-100 [&_p]:mb-3 [&_p:last-child]:mb-0 [&_h1]:mb-2 [&_h1]:mt-4 [&_h1]:text-lg [&_h1]:font-bold [&_h2]:mb-2 [&_h2]:mt-4 [&_h2]:text-base [&_h2]:font-bold [&_h3]:mb-2 [&_h3]:mt-3 [&_h3]:font-bold [&_strong]:font-bold [&_strong]:text-white [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_ol]:mb-3 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_li]:pl-1 [&_a]:text-blue-400 [&_a]:underline [&_blockquote]:my-3 [&_blockquote]:border-l-2 [&_blockquote]:border-blue-400 [&_blockquote]:pl-3 [&_blockquote]:text-slate-300 [&_hr]:my-3 [&_hr]:border-slate-600 [&_table]:w-full [&_table]:border-collapse [&_th]:border [&_th]:border-slate-600 [&_th]:bg-slate-700 [&_th]:p-2 [&_td]:border [&_td]:border-slate-600 [&_td]:p-2 [&_code]:rounded [&_code]:bg-slate-700 [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-blue-200 [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-slate-900 [&_pre]:p-3 [&_pre_code]:bg-transparent [&_pre_code]:p-0">
      <ReactMarkdown
        components={{
          a: ({ children, ...props }) => (
            <a
              {...props}
              target="_blank"
              rel="noopener noreferrer"
            >
              {children}
            </a>
          ),
          table: ({ children, ...props }) => (
            <div className="my-3 overflow-x-auto">
              <table {...props}>{children}</table>
            </div>
          ),
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hii! 💗 I'm your NEPSE AI assistant. What would you like to know?",
    },
  ]);

  async function handleSend(e) {
    e.preventDefault();

    const message = input.trim();
    if (!message || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: message },
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await sendAIMessage(message);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: response.reply || "No response received.",
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: error.message || "Unable to connect to AI.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">

      {/* Chat window */}
      {isOpen && (
        <div className="flex h-[min(560px,calc(100dvh-120px))] w-[min(380px,calc(100vw-32px))] flex-col overflow-hidden rounded-3xl border border-slate-700/80 bg-slate-950 shadow-[0_20px_70px_rgba(0,0,0,0.55)]">

          {/* Header */}
          <div className="flex shrink-0 items-center justify-between bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-4">
            <div className="flex items-center gap-3">
              <img
                src={sinchanImage}
                alt="AI Assistant"
                className="h-11 w-11 rounded-full border-2 border-white/70 bg-white object-cover"
              />

              <div>
                <h3 className="font-bold text-white">
                  AI Stock Assistant 💗
                </h3>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-blue-100">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  Your NEPSE companion
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="flex h-8 w-8 items-center justify-center rounded-full text-xl text-white transition hover:bg-white/20"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto bg-slate-950 p-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex w-full ${
                  msg.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[88%] break-words rounded-2xl px-4 py-3 ${
                    msg.role === "user"
                      ? "rounded-br-md bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm leading-6"
                      : "rounded-bl-md border border-slate-700 bg-slate-800"
                  }`}
                >
                  {msg.role === "assistant" ? (
                    <MarkdownMessage text={msg.text} />
                  ) : (
                    msg.text
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-md border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-slate-300">
                  Thinking
                  <span className="ml-1 animate-pulse">•••</span>
                </div>
              </div>
            )}
          </div>

          {/* Input area */}
          <form
            onSubmit={handleSend}
            className="flex shrink-0 items-center gap-2 border-t border-slate-800 bg-slate-900 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me about NEPSE..."
              disabled={loading}
              className="h-11 min-w-0 flex-1 rounded-full border border-slate-700 bg-slate-800 px-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-11 shrink-0 items-center justify-center rounded-full bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Floating mascot button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
        className="group flex flex-col items-center gap-2"
      >
        {!isOpen && (
          <span className="rounded-full border border-pink-200 bg-white px-4 py-2 text-xs font-bold text-slate-800 shadow-lg transition group-hover:-translate-y-1">
            Ask me about NEPSE! 💗
          </span>
        )}

        <img
          src={sinchanImage}
          alt="AI Assistant"
          className="ai-mascot-float h-14 w-14 rounded-full border-2 border-pink-400 bg-white object-cover shadow-xl transition-transform group-hover:scale-110"
        />

        <span className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg transition group-hover:scale-105">
          ✨ {isOpen ? "Close Chat" : "AI Analyst"}
        </span>
      </button>
    </div>
  );
}
