const money = (n) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function PortfolioSummary({ invested, value, count }) {
  const pl = value - invested;
  const pct = invested ? (pl / invested) * 100 : 0;
  const up = pl >= 0;

  const cards = [
    { label: "TOTAL INVESTED", value: `NPR ${money(invested)}` },
    { label: "CURRENT VALUE", value: `NPR ${money(value)}` },
    {
      label: "TOTAL PROFIT / LOSS",
      value: `${up ? "+" : "−"}NPR ${money(Math.abs(pl))}`,
      sub: `${up ? "▲ +" : "▼ −"}${Math.abs(pct).toFixed(2)}%`,
      tone: up ? "up" : "down",
    },
    { label: "HOLDINGS", value: count },
  ];

  return (
    <div className="pf-grid">
      {cards.map((c) => (
        <div key={c.label} className="card pf">
          <div className="pf-label">{c.label}</div>
          <div className={`pf-value ${c.tone || ""}`}>{c.value}</div>
          {c.sub && <div className={`pf-sub ${c.tone}`}>{c.sub}</div>}
        </div>
      ))}

      <style>{`
        .pf-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
        .pf { padding: 12px; }
        .pf-label { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); }
        .pf-value { font-size: 18px; font-weight: 700; margin: 6px 0 4px; }
        .pf-sub { font-size: 10px; }
        @media (max-width: 900px) { .pf-grid { grid-template-columns: repeat(2, 1fr); } }
      `}</style>
    </div>
  );
}