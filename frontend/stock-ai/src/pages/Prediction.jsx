import { useMemo, useState } from "react";
import PageTitle from "../components/common/PageTitle.jsx";
import MetricCards from "../components/prediction/MetricCards.jsx";
import PredictionChart from "../components/prediction/PredictionChart.jsx";
import ForecastTable from "../components/prediction/ForecastTable.jsx";
import { buildPrediction, predictionSymbols } from "../data/mockData.js";
import { useSettings } from "../hooks/useLocalStorage.js";

const HISTORY_OPTIONS = [30, 60, 90];
const FORECAST_OPTIONS = [3, 5, 7];

export default function Prediction() {
  const [settings] = useSettings();
  const [symbol, setSymbol] = useState(settings.defaultStock);
  const [historyDays, setHistoryDays] = useState(60);
  const [forecastDays, setForecastDays] = useState(settings.defaultForecastDays);

  const data = useMemo(
    () => buildPrediction(symbol, historyDays, forecastDays),
    [symbol, historyDays, forecastDays]
  );

  return (
    <>
      <PageTitle
        eyebrow="FORECAST"
        title="Price prediction"
        subtitle="Model estimates of upcoming closing prices, compared with actual history."
        badge="SAMPLE MODEL OUTPUT"
      />

      <div className="card controls">
        <label className="ctl">
          <span>Stock</span>
          <select value={symbol} onChange={(e) => setSymbol(e.target.value)}>
            {predictionSymbols.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>

        <div className="ctl">
          <span>History</span>
          <div className="seg">
            {HISTORY_OPTIONS.map((d) => (
              <button key={d} className={d === historyDays ? "on" : ""} onClick={() => setHistoryDays(d)}>
                {d}D
              </button>
            ))}
          </div>
        </div>

        <div className="ctl">
          <span>Forecast</span>
          <div className="seg">
            {FORECAST_OPTIONS.map((d) => (
              <button key={d} className={d === forecastDays ? "on" : ""} onClick={() => setForecastDays(d)}>
                {d} days
              </button>
            ))}
          </div>
        </div>
      </div>

      <MetricCards lastClose={data.lastClose} forecast={data.forecast} metrics={data.metrics} />
      <PredictionChart history={data.history} forecast={data.forecast} />
      <ForecastTable forecast={data.forecast} lastClose={data.lastClose} />

      <div className="card note">
        Predictions are model estimates based on sample data. They are not investment advice.
      </div>

      <style>{`
        .controls { display: flex; flex-wrap: wrap; gap: 20px; align-items: flex-end; }
        .ctl { display: flex; flex-direction: column; gap: 6px; }
        .ctl > span { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); }
        .ctl select {
          background: var(--row); color: var(--text); border: 1px solid var(--border);
          border-radius: 6px; padding: 7px 10px; font-size: 11px; font-weight: 600; min-width: 110px;
        }
        .seg { display: flex; gap: 4px; }
        .seg button {
          background: var(--row); color: var(--muted); border: 1px solid var(--border);
          border-radius: 6px; padding: 7px 12px; font-size: 11px; font-weight: 600;
        }
        .seg button.on { background: var(--accent-soft); color: #a9c7ff; border-color: rgba(79,140,255,.5); }
        .note { color: var(--muted); font-size: 10px; }
      `}</style>
    </>
  );
}