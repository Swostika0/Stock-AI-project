
export default function MetricCards({ lastClose, forecast, metrics }) {
  const final = forecast[forecast.length - 1];

  const change = lastClose
    ? ((final.predicted - lastClose) / lastClose) * 100
    : 0;

  const up = change >= 0;

  const cards = [
    {
      label: "LAST CLOSE",
      value: `NPR ${lastClose.toFixed(2)}`,
      sub: "Latest actual closing price",
    },
    {
      label: `DAY-${forecast.length} FORECAST`,
      value: `NPR ${final.predicted.toFixed(2)}`,
      sub: `${up ? "▲ +" : "▼ "}${Math.abs(change).toFixed(2)}% vs last close`,
      tone: up ? "up" : "down",
    },
    {
      label: "MODEL MAPE",
      value: metrics.mape != null ? `${metrics.mape.toFixed(2)}%` : "—",
      sub: "Mean absolute percentage error",
    },
    {
      label: "NAIVE MAPE",
      value: metrics.naiveMape != null
        ? `${metrics.naiveMape.toFixed(2)}%`
        : "—",
      sub: "Baseline model error",
    },
    {
      label: "BEST MODEL",
      value: metrics.bestModel || "—",
      sub: "Based on backtesting",
    },
  ];

  return (
    <div className="mc-grid">
      {cards.map((c) => (
        <div key={c.label} className="card mc">
          <div className="mc-label">{c.label}</div>
          <div className="mc-value">{c.value}</div>
          <div className={`mc-sub ${c.tone || ""}`}>{c.sub}</div>
        </div>
      ))}

      <style>{`
        .mc-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; }
        .mc { padding: 12px; }
        .mc-label { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); }
        .mc-value { font-size: 18px; font-weight: 700; margin: 6px 0 4px; }
        .mc-sub { font-size: 10px; color: var(--muted); }
        @media (max-width: 1100px) { .mc-grid { grid-template-columns: repeat(2, 1fr); } }
      `}</style>
    </div>
  );
}
