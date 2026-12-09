export default function IndicatorCards({ close, rsi, sma20, sma50, macdLine, macdSignal }) {
  const rsiStatus =
    rsi >= 70
      ? { text: "Overbought", tone: "down" }
      : rsi <= 30
      ? { text: "Oversold", tone: "up" }
      : { text: "Neutral", tone: "" };

  const aboveSma50 = close > sma50;
  const smaCross = sma20 > sma50;
  const macdBull = macdLine > macdSignal;
  const bullish = [aboveSma50, smaCross, macdBull].filter(Boolean).length;

  const cards = [
    {
      label: "RSI (14)",
      value: rsi.toFixed(1),
      lines: [{ text: rsiStatus.text, tone: rsiStatus.tone }],
    },
    {
      label: "TREND",
      value: aboveSma50 ? "Bullish" : "Bearish",
      tone: aboveSma50 ? "up" : "down",
      lines: [
        { text: aboveSma50 ? "Price above SMA 50" : "Price below SMA 50" },
        { text: smaCross ? "SMA 20 above SMA 50" : "SMA 20 below SMA 50" },
      ],
    },
    {
      label: "MACD (12, 26, 9)",
      value: macdBull ? "Bullish" : "Bearish",
      tone: macdBull ? "up" : "down",
      lines: [{ text: `MACD ${macdLine.toFixed(2)} · Signal ${macdSignal.toFixed(2)}` }],
    },
    {
      label: "OVERALL",
      value: `${bullish} of 3`,
      tone: bullish >= 2 ? "up" : "down",
      lines: [{ text: "Indicators pointing up" }],
    },
  ];

  return (
    <div className="ic-grid">
      {cards.map((c) => (
        <div key={c.label} className="card ic">
          <div className="ic-label">{c.label}</div>
          <div className={`ic-value ${c.tone || ""}`}>{c.value}</div>
          {c.lines.map((l, i) => (
            <div key={i} className={`ic-sub ${l.tone || ""}`}>{l.text}</div>
          ))}
        </div>
      ))}

      <style>{`
        .ic-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
        .ic { padding: 12px; }
        .ic-label { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); }
        .ic-value { font-size: 20px; font-weight: 700; margin: 6px 0 4px; }
        .ic-sub { font-size: 10px; color: var(--muted); }
        @media (max-width: 900px) { .ic-grid { grid-template-columns: repeat(2, 1fr); } }
      `}</style>
    </div>
  );
}