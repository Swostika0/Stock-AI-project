import { useMemo, useState } from "react";
import PageTitle from "../components/common/PageTitle.jsx";
import IndicatorCards from "../components/technical/IndicatorCards.jsx";
import TechnicalChart from "../components/technical/TechnicalChart.jsx";
import { buildPrediction, predictionSymbols } from "../data/mockData.js";
import { macd, rsi, sma } from "../utils/indicators.js";
import { useSettings } from "../hooks/useLocalStorage.js";

const RANGES = [60, 90, 180];
const TOTAL_DAYS = 250; // extra history so SMA 50 / MACD have enough data

export default function TechnicalAnalysis() {
  const [settings] = useSettings();
  const [symbol, setSymbol] = useState(settings.defaultStock);
  const [days, setDays] = useState(90);

  const d = useMemo(() => {
    const history = buildPrediction(symbol, TOTAL_DAYS, 1).history;
    const closes = history.map((h) => h.actual);
    const s20 = sma(closes, 20);
    const s50 = sma(closes, 50);
    const r = rsi(closes, 14);
    const m = macd(closes);

    const from = closes.length - days;
    const cut = (arr) => arr.slice(from);
    const last = (arr) => arr[arr.length - 1];

    return {
      dates: cut(history.map((h) => h.date)),
      close: cut(closes),
      sma20: cut(s20),
      sma50: cut(s50),
      rsi: cut(r),
      latest: {
        close: last(closes),
        rsi: last(r),
        sma20: last(s20),
        sma50: last(s50),
        macdLine: last(m.line),
        macdSignal: last(m.signal),
      },
    };
  }, [symbol, days]);

  return (
    <>
      <PageTitle
        eyebrow="RESEARCH"
        title="Technical analysis"
        subtitle="Moving averages, RSI and MACD for a single stock."
        badge="SAMPLE DATA"
      />

      <div className="card ta-bar">
        <label className="ta-ctl">
          <span>Stock</span>
          <select value={symbol} onChange={(e) => setSymbol(e.target.value)}>
            {predictionSymbols.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>

        <div className="ta-ctl">
          <span>Range</span>
          <div className="ta-seg">
            {RANGES.map((r) => (
              <button key={r} className={r === days ? "on" : ""} onClick={() => setDays(r)}>
                {r}D
              </button>
            ))}
          </div>
        </div>
      </div>

      <IndicatorCards {...d.latest} />

      <TechnicalChart
        dates={d.dates}
        close={d.close}
        sma20={d.sma20}
        sma50={d.sma50}
        rsi={d.rsi}
      />

      <div className="card ta-note">
        Indicators are calculated from sample data. They are not investment advice.
      </div>

      <style>{`
        .ta-bar { display: flex; flex-wrap: wrap; gap: 20px; align-items: flex-end; }
        .ta-ctl { display: flex; flex-direction: column; gap: 6px; }
        .ta-ctl > span { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); text-transform: uppercase; }
        .ta-ctl select {
          background: var(--row); color: var(--text); border: 1px solid var(--border);
          border-radius: 6px; padding: 7px 10px; font-size: 11px; font-weight: 600; min-width: 110px;
        }
        .ta-seg { display: flex; gap: 4px; }
        .ta-seg button {
          background: var(--row); color: var(--muted); border: 1px solid var(--border);
          border-radius: 6px; padding: 7px 12px; font-size: 11px; font-weight: 600;
        }
        .ta-seg button.on { background: var(--accent-soft); color: #a9c7ff; border-color: rgba(79,140,255,.5); }
        .ta-note { color: var(--muted); font-size: 10px; }
      `}</style>
    </>
  );
}