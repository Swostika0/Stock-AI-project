import { useState } from "react";
import { Link } from "react-router-dom";
import PageTitle from "../components/common/PageTitle.jsx";
import { screenerStocks } from "../data/mockData.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

const money = (n) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function Watchlist() {
  const [watch, setWatch] = useLocalStorage("nepse-watchlist", ["NABIL", "UPPER"]);

  const available = screenerStocks.filter((s) => !watch.includes(s.symbol));
  const [pick, setPick] = useState("");
  const chosen = pick && available.some((s) => s.symbol === pick) ? pick : available[0]?.symbol || "";

  const rows = watch
    .map((sym) => screenerStocks.find((s) => s.symbol === sym))
    .filter(Boolean);

  return (
    <>
      <PageTitle
        eyebrow="WORKSPACE"
        title="Watchlist"
        subtitle="Keep an eye on the stocks you care about."
        badge="SAVED IN THIS BROWSER"
      />

      <div className="card wl-bar">
        <label>
          <span>Add a stock</span>
          <select value={chosen} onChange={(e) => setPick(e.target.value)} disabled={available.length === 0}>
            {available.length === 0 && <option>All stocks added</option>}
            {available.map((s) => (
              <option key={s.symbol} value={s.symbol}>{s.symbol}</option>
            ))}
          </select>
        </label>
        <button
          className="btn-outline wl-btn"
          disabled={!chosen}
          onClick={() => chosen && setWatch((prev) => [...prev, chosen])}
        >
          Add to watchlist
        </button>
      </div>

      <div className="card">
        <h3>Your watchlist ({rows.length})</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Price (NPR)</th>
              <th>Change</th>
              <th>Volume</th>
              <th>P/E</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan="6">Your watchlist is empty. Add a stock above.</td>
              </tr>
            )}
            {rows.map((s) => (
              <tr key={s.symbol}>
                <td className="link">
                  <Link to={`/stock-details/${s.symbol}`}>{s.symbol}</Link>
                </td>
                <td>{money(s.price)}</td>
                <td className={s.change >= 0 ? "up" : "down"}>
                  {s.change >= 0 ? "+" : "−"}
                  {Math.abs(s.change).toFixed(2)}%
                </td>
                <td>{s.volume.toLocaleString("en-US")}</td>
                <td>{s.pe.toFixed(1)}×</td>
                <td>
                  <button
                    className="wl-rm"
                    onClick={() => setWatch((prev) => prev.filter((x) => x !== s.symbol))}
                    aria-label={`Remove ${s.symbol}`}
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        .wl-bar { display: flex; gap: 14px; align-items: flex-end; flex-wrap: wrap; }
        .wl-bar label { display: flex; flex-direction: column; gap: 6px; }
        .wl-bar label span { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); text-transform: uppercase; }
        .wl-bar select {
          background: var(--row); color: var(--text); border: 1px solid var(--border);
          border-radius: 6px; padding: 8px 10px; font-size: 11px; font-weight: 600; min-width: 140px;
        }
        .wl-btn { padding: 9px 16px; font-size: 11px; }
        .wl-btn:disabled { opacity: .4; cursor: default; }
        .table td a { color: inherit; text-decoration: none; }
        .table td a:hover { text-decoration: underline; }
        .wl-rm {
          background: none; border: 1px solid var(--border); color: var(--muted);
          border-radius: 4px; width: 22px; height: 22px; font-size: 10px;
        }
        .wl-rm:hover { color: var(--red); border-color: var(--red); }
      `}</style>
    </>
  );
}