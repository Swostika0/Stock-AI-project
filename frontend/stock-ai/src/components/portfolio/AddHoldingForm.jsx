import { useState } from "react";
import { screenerStocks } from "../../data/mockData.js";

export default function AddHoldingForm({ onAdd }) {
  const [symbol, setSymbol] = useState(screenerStocks[0].symbol);
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();
    const q = Number(qty);
    const p = Number(price);
    if (!Number.isInteger(q) || q <= 0 || !Number.isFinite(p) || p <= 0) {
      setError("Enter a whole-number quantity and a buy price greater than 0.");
      return;
    }
    setError("");
    onAdd({ symbol, qty: q, buyPrice: p });
    setQty("");
    setPrice("");
  }

  return (
    <form className="card ah" onSubmit={submit}>
      <label>
        <span>Stock</span>
        <select value={symbol} onChange={(e) => setSymbol(e.target.value)}>
          {screenerStocks.map((s) => (
            <option key={s.symbol} value={s.symbol}>{s.symbol}</option>
          ))}
        </select>
      </label>
      <label>
        <span>Quantity</span>
        <input type="number" min="1" value={qty} onChange={(e) => setQty(e.target.value)} placeholder="e.g. 50" />
      </label>
      <label>
        <span>Buy price (NPR)</span>
        <input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g. 500" />
      </label>
      <button type="submit" className="btn-outline ah-btn">Add holding</button>
      {error && <div className="ah-error">{error}</div>}

      <style>{`
        .ah { display: flex; flex-wrap: wrap; gap: 14px; align-items: flex-end; }
        .ah label { display: flex; flex-direction: column; gap: 6px; }
        .ah label span { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); text-transform: uppercase; }
        .ah select, .ah input {
          background: var(--row); color: var(--text); border: 1px solid var(--border);
          border-radius: 6px; padding: 8px 10px; font-size: 11px; font-weight: 600; min-width: 120px; outline: 0;
        }
        .ah-btn { padding: 9px 16px; font-size: 11px; }
        .ah-error { width: 100%; font-size: 10px; color: var(--red); }
      `}</style>
    </form>
  );
}