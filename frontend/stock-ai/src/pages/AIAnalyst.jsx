
import { useState } from "react";
import { sendAIMessage } from "../services/api";

// Interactive forecast chart
function ForecastChart({ stock }) {
  const [selectedModel, setSelectedModel] = useState("linear");

  if (!stock || !stock.recent_closing_prices?.length) {
    return null;
  }

  const historical = stock.recent_closing_prices;
  const models = stock.model_results || {};
  const selected = models[selectedModel];

  if (!selected || !selected.forecast?.length) {
    return (
      <div className="mt-4 rounded-xl bg-slate-800 p-4 text-slate-300">
        Forecast data is not available for this model.
      </div>
    );
  }

  const forecast = selected.forecast.map(Number);
  const historicalPrices = historical.map((item) =>
    Number(item.close)
  );

  const allPrices = [...historicalPrices, ...forecast];

  const minPrice = Math.min(...allPrices) - 2;
  const maxPrice = Math.max(...allPrices) + 2;
  const priceRange = maxPrice - minPrice || 1;

  const width = 760;
  const height = 300;

  const left = 65;
  const right = 20;
  const top = 25;
  const bottom = 45;

  const chartWidth = width - left - right;
  const chartHeight = height - top - bottom;

  const totalPoints = historical.length + forecast.length - 1;

  function getX(index) {
    return left + (index / totalPoints) * chartWidth;
  }

  function getY(price) {
    return top +
      ((maxPrice - price) / priceRange) * chartHeight;
  }

  const historicalPoints = historicalPrices
    .map((price, index) =>
      `${getX(index)},${getY(price)}`
    )
    .join(" ");

  const forecastPoints = [
    `${getX(historical.length - 1)},${getY(
      historicalPrices[historicalPrices.length - 1]
    )}`,
    ...forecast.map((price, index) =>
      `${getX(historical.length + index)},${getY(price)}`
    ),
  ].join(" ");

  const modelsList = [
    { id: "linear", label: "Linear Regression" },
    { id: "moving_avg", label: "Moving Average" },
    { id: "naive", label: "Naive" },
    { id: "arima", label: "ARIMA" },
  ];

  return (
    <div className="mt-5 rounded-2xl border border-slate-700 bg-slate-900 p-4">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-white">
          {stock.symbol} Price Forecast
        </h3>

        <p className="text-sm text-slate-400">
          Historical closing prices and 5-day model forecast
        </p>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {modelsList.map((model) => {
          const available = models[model.id]?.forecast;

          return (
            <button
              key={model.id}
              type="button"
              disabled={!available}
              onClick={() => setSelectedModel(model.id)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                selectedModel === model.id
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              } disabled:cursor-not-allowed disabled:opacity-40`}
            >
              {model.label}
            </button>
          );
        })}
      </div>

      <div className="mb-3 flex flex-wrap gap-4 text-xs text-slate-300">
        <span className="flex items-center gap-2">
          <span className="h-1 w-5 rounded bg-blue-400" />
          Historical
        </span>

        <span className="flex items-center gap-2">
          <span className="h-1 w-5 rounded bg-emerald-400" />
          Forecast
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[500px]"
          role="img"
          aria-label={`${stock.symbol} historical prices and ${selectedModel} forecast`}
        >
          {/* Horizontal grid lines and price labels */}
          {[0, 1, 2, 3, 4].map((i) => {
            const price = maxPrice - (priceRange * i) / 4;
            const y = getY(price);

            return (
              <g key={i}>
                <line
                  x1={left}
                  y1={y}
                  x2={width - right}
                  y2={y}
                  stroke="#334155"
                  strokeDasharray="4 4"
                />

                <text
                  x={left - 10}
                  y={y + 4}
                  fill="#94a3b8"
                  fontSize="11"
                  textAnchor="end"
                >
                  {price.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* Historical price line */}
          <polyline
            points={historicalPoints}
            fill="none"
            stroke="#60a5fa"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Forecast line */}
          <polyline
            points={forecastPoints}
            fill="none"
            stroke="#34d399"
            strokeWidth="3"
            strokeDasharray="7 5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Historical points */}
          {historicalPrices.map((price, index) => (
            <circle
              key={`history-${index}`}
              cx={getX(index)}
              cy={getY(price)}
              r="4"
              fill="#60a5fa"
            >
              <title>
                {historical[index].date}: NPR {price.toFixed(2)}
              </title>
            </circle>
          ))}

          {/* Forecast points */}
          {forecast.map((price, index) => (
            <circle
              key={`forecast-${index}`}
              cx={getX(historical.length + index)}
              cy={getY(price)}
              r="4"
              fill="#34d399"
            >
              <title>
                Day {index + 1}: NPR {price.toFixed(2)}
              </title>
            </circle>
          ))}

          {/* Forecast separator */}
          <line
            x1={getX(historical.length - 1)}
            y1={top}
            x2={getX(historical.length - 1)}
            y2={height - bottom}
            stroke="#64748b"
            strokeDasharray="4 5"
          />

          {/* X-axis labels */}
          <text
            x={getX(0)}
            y={height - 12}
            fill="#94a3b8"
            fontSize="11"
            textAnchor="start"
          >
            {historical[0].date}
          </text>

          <text
            x={getX(historical.length - 1)}
            y={height - 12}
            fill="#94a3b8"
            fontSize="11"
            textAnchor="middle"
          >
            Latest
          </text>

          <text
            x={getX(historical.length)}
            y={height - 12}
            fill="#34d399"
            fontSize="11"
            textAnchor="middle"
          >
            Day 1
          </text>

          <text
            x={getX(totalPoints)}
            y={height - 12}
            fill="#34d399"
            fontSize="11"
            textAnchor="end"
          >
            Day 5
          </text>
        </svg>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
        <div className="rounded-xl bg-slate-800 p-3">
          <p className="text-xs text-slate-400">Latest Close</p>
          <p className="mt-1 font-bold text-white">
            NPR {Number(stock.latest_close).toFixed(2)}
          </p>
        </div>

        <div className="rounded-xl bg-slate-800 p-3">
          <p className="text-xs text-slate-400">Day 5 Forecast</p>
          <p className="mt-1 font-bold text-emerald-400">
            NPR {forecast[forecast.length - 1].toFixed(2)}
          </p>
        </div>

        <div className="rounded-xl bg-slate-800 p-3">
          <p className="text-xs text-slate-400">Backtest MAPE</p>
          <p className="mt-1 font-bold text-white">
            {selected.backtest_mape != null
              ? `${selected.backtest_mape}%`
              : "N/A"}
          </p>
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Forecasts are model estimates, not guaranteed future prices.
      </p>
    </div>
  );
}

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
      const response = await sendAIMessage(message);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: response.reply || "No response received.",
          data: response.data || null,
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

        <div className="mt-8 flex h-[650px] flex-col rounded-2xl border border-slate-700 bg-slate-900">
          <div className="flex-1 space-y-5 overflow-y-auto p-5">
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
                  className={`w-full max-w-[95%] whitespace-pre-wrap rounded-2xl px-4 py-3 ${
                    msg.role === "user"
                      ? "max-w-[85%] bg-blue-600"
                      : "bg-slate-800"
                  }`}
                >
                  <p className="mb-2 text-xs font-semibold opacity-70">
                    {msg.role === "user" ? "You" : "AI Analyst"}
                  </p>

                  {msg.text}

                  {msg.role === "assistant" &&
                    msg.data?.stock_analysis && (
                      <ForecastChart
                        stock={msg.data.stock_analysis}
                      />
                    )}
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
