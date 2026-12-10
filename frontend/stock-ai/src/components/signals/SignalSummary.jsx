
export default function SignalSummary({ rows }) {
  const count = (type) =>
    rows.filter((r) => r.signal === type).length;

  const avg = rows.length
    ? Math.round(
        rows.reduce((a, r) => a + r.confidence, 0) / rows.length
      )
    : 0;

  const cards = [
    { label: "BUY SIGNALS", value: count("BUY"), tone: "buy" },
    { label: "HOLD SIGNALS", value: count("HOLD"), tone: "hold" },
    { label: "SELL SIGNALS", value: count("SELL"), tone: "sell" },
    { label: "AVG CONFIDENCE", value: `${avg}%`, tone: "" },
  ];

  return (
    <div className="ss-grid">
      {cards.map((c) => (
        <div key={c.label} className="card ss">
          <div className="ss-label">{c.label}</div>
          <div className={`ss-value ${c.tone}`}>{c.value}</div>
        </div>
      ))}

      <style>{`
        .ss-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
        }

        .ss {
          padding: 12px;
        }

        .ss-label {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: .06em;
          color: var(--muted);
        }

        .ss-value {
          font-size: 22px;
          font-weight: 700;
          margin-top: 6px;
        }

        .ss-value.buy { color: var(--green); }
        .ss-value.sell { color: var(--red); }
        .ss-value.hold { color: #f5b942; }

        @media (max-width: 900px) {
          .ss-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </div>
  );
}
