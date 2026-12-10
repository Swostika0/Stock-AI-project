
import { useState } from "react";
import { getAIAgentStatus } from "../services/api";

export default function AIAnalyst() {
  const [status, setStatus] = useState("Not tested");
  const [loading, setLoading] = useState(false);

  async function testConnection() {
    try {
      setLoading(true);
      const data = await getAIAgentStatus();
      setStatus(data.message);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">AI Stock Analyst</h1>

      <p className="mt-2">
        Your intelligent NEPSE stock analysis assistant.
      </p>

      <button
        onClick={testConnection}
        disabled={loading}
        className="mt-5 rounded-lg bg-blue-600 px-5 py-2 text-white"
      >
        {loading ? "Testing..." : "Test AI Connection"}
      </button>

      <p className="mt-4">{status}</p>
    </div>
  );
}
