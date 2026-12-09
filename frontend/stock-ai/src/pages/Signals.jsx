import { useMemo, useState } from "react";
import PageTitle from "../components/common/PageTitle.jsx";
import SignalSummary from "../components/signals/SignalSummary.jsx";
import SignalsTable from "../components/signals/SignalsTable.jsx";
import { screenerStocks, signals } from "../data/mockData.js";

const FILTERS = ["ALL", "BUY", "HOLD", "SELL"];

export default function Signals() {
  const [filter, setFilter] = useState("ALL");

  // add current price and expected move to each signal
  const all = useMemo(
    () =>
      signals
        .map((s) => {
          const stock = screenerStocks.find((x) => x.symbol === s.symbol);
          const price = stock ? stock.price : s.target;
          return { ...s, price, expected: ((s.target - price) / price) * 100 };
        })
        .sort((a, b) => b.confidence - a.confidence),
    []
  );

  const rows = filter === "ALL" ? all : all.filter((r) => r.signal === filter);

  return (
    <>
      <PageTitle
        eyebrow="SIGNALS"
        title="Trading signals"
        subtitle="Model-generated Buy, Hold and Sell signals, ranked by confidence."
        badge="SAMPLE MODEL OUTPUT"
      />

      <SignalSummary rows={all} />

      <div className="card sg-bar">
        <span className="sg-title">Show</span>
        <div className="sg-seg">
          {FILTERS.map((f) => (
            <button key={f} className={f === filter ? "on" : ""} onClick={() => setFilter(f)}>
              {f === "ALL" ? "All" : f[0] + f.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      <SignalsTable rows={rows} />

      <div className="card sg-note">
        Signals are model estimates based on sample data. They are not investment advice.
      </div>

      <style>{`
        .sg-bar { display: flex; align-items: center; gap: 12px; }
        .sg-title { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); text-transform: uppercase; }
        .sg-seg { display: flex; gap: 4px; }
        .sg-seg button {
          background: var(--row); color: var(--muted); border: 1px solid var(--border);
          border-radius: 6px; padding: 7px 14px; font-size: 11px; font-weight: 600;
        }
        .sg-seg button.on { background: var(--accent-soft); color: #a9c7ff; border-color: rgba(79,140,255,.5); }
        .sg-note { color: var(--muted); font-size: 10px; }
      `}</style>
    </>
  );
}