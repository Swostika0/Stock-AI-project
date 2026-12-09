export default function StockHeader({ symbol, sector, price, changePct, stats }) {
  const up = changePct >= 0;

  return (
    <div className="card sh">
      <div className="sh-sym">
        {symbol} <span className="sh-sector">{sector}</span>
      </div>
      <div className="sh-price">NPR {price.toFixed(2)}</div>
      <div className={up ? "up" : "down"}>
        {up ? "▲ +" : "▼ −"}
        {Math.abs(changePct).toFixed(2)}% vs previous close
      </div>

      <div className="sh-grid">
        {stats.map((s) => (
          <div key={s.label} className="sh-stat">
            <span>{s.label}</span>
            <strong>{s.value}</strong>
          </div>
        ))}
      </div>

      <style>{`
        .sh-sym { font-size: 13px; font-weight: 700; }
        .sh-sector {
          margin-left: 8px; font-size: 9px; font-weight: 600; padding: 3px 7px; border-radius: 4px;
          background: var(--accent-soft); color: #a9c7ff;
        }
        .sh-price { font-size: 28px; font-weight: 700; margin: 8px 0 4px; }
        .sh-grid {
          display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin-top: 16px;
        }
        .sh-stat {
          background: var(--row); border: 1px solid var(--border); border-radius: 6px; padding: 10px;
          display: flex; flex-direction: column; gap: 4px;
        }
        .sh-stat span { font-size: 9px; font-weight: 600; letter-spacing: .05em; color: var(--muted); text-transform: uppercase; }
        .sh-stat strong { font-size: 13px; }
        @media (max-width: 1100px) { .sh-grid { grid-template-columns: repeat(2, 1fr); } }
      `}</style>
    </div>
  );
}