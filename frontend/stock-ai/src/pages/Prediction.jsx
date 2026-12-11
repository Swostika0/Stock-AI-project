
import { useEffect, useState } from "react";

import PageTitle from "../components/common/PageTitle.jsx";
import MetricCards from "../components/prediction/MetricCards.jsx";
import PredictionChart from "../components/prediction/PredictionChart.jsx";
import ForecastTable from "../components/prediction/ForecastTable.jsx";

import {
  getStocks,
  getStockPrices,
  predictStock,
  compareModels,
} from "../services/api.js";

import { useSettings } from "../hooks/useLocalStorage.js";

const HISTORY_OPTIONS = [30, 60, 90];
const FORECAST_OPTIONS = [3, 5, 7];

const MODEL_OPTIONS = [
  { value: "linear", label: "Linear Regression" },
  { value: "moving_avg", label: "Moving Average" },
  { value: "naive", label: "Naive" },
  { value: "arima", label: "ARIMA" },
  { value: "xgboost", label: "XGBoost" },
];

export default function Prediction() {
  const [settings] = useSettings();

  const [stocks, setStocks] = useState([]);
  const [symbol, setSymbol] = useState(settings.defaultStock || "NABIL");

  const [historyDays, setHistoryDays] = useState(60);
  const [forecastDays, setForecastDays] = useState(
    FORECAST_OPTIONS.includes(Number(settings.defaultForecastDays))
      ? Number(settings.defaultForecastDays)
      : 5
  );

  const [model, setModel] = useState("linear");

  const [history, setHistory] = useState([]);
  const [forecast, setForecast] = useState([]);
  const [metrics, setMetrics] = useState({
    mape: null,
    naiveMape: null,
    bestModel: null,
  });

  const [comparison, setComparison] = useState(null);

  const [loadingStocks, setLoadingStocks] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Load available stocks from Django
  useEffect(() => {
    let cancelled = false;

    async function loadStocks() {
      try {
        const data = await getStocks();

        if (cancelled) return;

        setStocks(data);

        setSymbol((current) =>
          data.some((stock) => stock.symbol === current)
            ? current
            : data[0]?.symbol || ""
        );
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoadingStocks(false);
      }
    }

    loadStocks();

    return () => {
      cancelled = true;
    };
  }, []);

  // Load historical prices, prediction and model comparison
  useEffect(() => {
    if (!symbol) return;

    let cancelled = false;

    async function loadPrediction() {
      setLoading(true);
      setError("");

      setForecast([]);
      setComparison(null);

      const results = await Promise.allSettled([
        getStockPrices(symbol, 90),
        predictStock(symbol, model, forecastDays),
        compareModels(symbol, forecastDays),
      ]);

      if (cancelled) return;

      const [pricesResult, predictionResult, comparisonResult] = results;

      // Historical prices
      if (pricesResult.status === "fulfilled") {
        const prices = pricesResult.value;

        const mappedHistory = prices
          .slice(-historyDays)
          .map((item) => ({
            date: item.date,
            actual: Number(item.close_price),
          }));

        setHistory(mappedHistory);
      } else {
        setHistory([]);
        setError(pricesResult.reason.message);
      }

      // Selected model prediction
      if (predictionResult.status === "fulfilled") {
        const result = predictionResult.value;

        const mappedForecast = result.forecast.map((item) => ({
          date: item.date,
          predicted: Number(item.predicted_close),
        }));

        setForecast(mappedForecast);

        setMetrics({
          mape: result.backtest.this_model_error_pct,
          naiveMape: result.backtest.naive_error_pct,
          bestModel: null,
        });
      } else {
        setForecast([]);
        setError(predictionResult.reason.message);
      }

      // Compare all available models
      if (comparisonResult.status === "fulfilled") {
        const result = comparisonResult.value;

        setComparison(result);

        setMetrics((current) => ({
          ...current,
          bestModel: result.best_model_by_backtest,
        }));
      }

      setLoading(false);
    }

    loadPrediction();

    return () => {
      cancelled = true;
    };
  }, [symbol, model, forecastDays, historyDays]);

  const lastClose = history.length
    ? history[history.length - 1].actual
    : 0;

  return (
    <>
      <PageTitle
        eyebrow="FORECAST"
        title="Price prediction"
        subtitle="Model estimates of upcoming closing prices, compared with actual history."
        badge="LIVE MODEL API"
      />

      <div className="card controls">
        <label className="ctl">
          <span>Stock</span>
          <select
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
            disabled={loadingStocks || stocks.length === 0}
          >
            {stocks.map((stock) => (
              <option key={stock.symbol} value={stock.symbol}>
                {stock.symbol}
              </option>
            ))}
          </select>
        </label>

        <div className="ctl">
          <span>Model</span>
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
          >
            {MODEL_OPTIONS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className="ctl">
          <span>History</span>
          <div className="seg">
            {HISTORY_OPTIONS.map((d) => (
              <button
                key={d}
                className={d === historyDays ? "on" : ""}
                onClick={() => setHistoryDays(d)}
              >
                {d}D
              </button>
            ))}
          </div>
        </div>

        <div className="ctl">
          <span>Forecast</span>
          <div className="seg">
            {FORECAST_OPTIONS.map((d) => (
              <button
                key={d}
                className={d === forecastDays ? "on" : ""}
                onClick={() => setForecastDays(d)}
              >
                {d} days
              </button>
            ))}
          </div>
        </div>
      </div>

      {loadingStocks && (
        <div className="card status">Loading stocks...</div>
      )}

      {loading && (
        <div className="card status">Generating prediction...</div>
      )}

      {error && (
        <div className="card error">
          {error}
        </div>
      )}

      {!loadingStocks && stocks.length === 0 && !error && (
        <div className="card status">No stocks available.</div>
      )}

      {history.length > 0 && (
        <PredictionChart
          history={history}
          forecast={forecast}
        />
      )}

      {forecast.length > 0 && (
        <>
          <MetricCards
            lastClose={lastClose}
            forecast={forecast}
            metrics={metrics}
          />

          <ForecastTable
            forecast={forecast}
            lastClose={lastClose}
          />
        </>
      )}

      {comparison && (
        <div className="card comparison">
          <h3>Model comparison</h3>

          <p className="comparison-sub">
            Backtesting error comparison. Lower MAPE indicates lower
            historical prediction error.
          </p>

          <table className="table">
            <thead>
              <tr>
                <th>Model</th>
                <th>MAPE (%)</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {Object.entries(comparison.models).map(([name, result]) => (
                <tr key={name}>
                  <td>
                    {MODEL_OPTIONS.find((item) => item.value === name)?.label || name}
                  </td>

                  <td>
                    {result.error_pct != null
                      ? `${Number(result.error_pct).toFixed(2)}%`
                      : "—"}
                  </td>

                  <td>
                    {comparison.best_model_by_backtest === name
                      ? "Best backtest model"
                      : "Available"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="card note">
        Predictions are model estimates based on historical data.
        They are for educational purposes and are not investment advice.
      </div>

      <style>{`
        .controls {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          align-items: flex-end;
        }

        .ctl {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .ctl > span {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: .06em;
          color: var(--muted);
        }

        .ctl select {
          background: var(--row);
          color: var(--text);
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 7px 10px;
          font-size: 11px;
          font-weight: 600;
          min-width: 140px;
        }

        .seg {
          display: flex;
          gap: 4px;
        }

        .seg button {
          background: var(--row);
          color: var(--muted);
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 7px 12px;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
        }

        .seg button.on {
          background: var(--accent-soft);
          color: #a9c7ff;
          border-color: rgba(79,140,255,.5);
        }

        .status, .error {
          margin-top: 12px;
          font-size: 12px;
          color: var(--muted);
        }

        .error {
          color: #ff7777;
        }

        .comparison {
          margin-top: 16px;
        }

        .comparison-sub {
          color: var(--muted);
          font-size: 11px;
          margin: 6px 0 14px;
        }

        .note {
          color: var(--muted);
          font-size: 10px;
          margin-top: 16px;
        }
      `}</style>
    </>
  );
}
