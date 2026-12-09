import { ticker } from "../../data/mockData.js";

export default function TickerStrip() {
  return (
    <div className="ticker">
      {ticker.map((t, i) => (
        <div key={i} className="ticker-item">
          <span className="t-label">{t.label}</span>
          <span className={t.neutral ? "" : t.up ? "up" : "down"}>{t.change}</span>
        </div>
      ))}

      <style>{`
        .ticker {
          display: flex; justify-content: space-between; padding: 8px 14px;
          background: var(--panel); border: 1px solid var(--border); border-radius: var(--radius);
        }
        .ticker-item { display: flex; gap: 8px; font-size: 9px; font-weight: 600; }
        .t-label { color: var(--muted); }
      `}</style>
    </div>
  );
}