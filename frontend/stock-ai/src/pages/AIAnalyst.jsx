
import { useState } from "react";
import { sendAIMessage } from "../services/api";

export default function AIAnalyst() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Namaste! I am your NEPSE AI Analyst. Ask me anything about the stock market!",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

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
      const data = await sendAIMessage(message);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply || "No response received.",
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
    <div className="min-h-screen bg-slate-950 p-4 text-white md:p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold">
          AI Stock Analyst
        </h1>

        <p className="mt-2 text-slate-400">
          Your intelligent NEPSE stock analysis assistant.
        </p>

        <div className="mt-8 flex h-[500px] flex-col rounded-2xl border border-slate-700 bg-slate-900">
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 ${
                    msg.role === "user"
                      ? "bg-blue-600"
                      : "bg-slate-800"
                  }`}
                >
                  <p className="mb-1 text-xs font-semibold opacity-70">
                    {msg.role === "user" ? "You" : "AI Analyst"}
                  </p>
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <p className="text-sm text-slate-400">
                AI Analyst is thinking...
              </p>
            )}
          </div>

          <form
            onSubmit={handleSend}
            className="flex gap-2 border-t border-slate-700 p-4"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about NEPSE stocks..."
              disabled={loading}
              className="min-w-0 flex-1 rounded-xl border border-slate-600 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-700 disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
