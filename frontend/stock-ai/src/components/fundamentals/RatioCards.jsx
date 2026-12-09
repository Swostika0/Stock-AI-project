export default function RatioCards({ items }) {
  return (
    <div className="rc-grid">
      {items.map((it) => (
        <div key={it.label} className="card rc">
          <div className="rc-label">{it.label}</div>
          <div className="rc-value">{it.value}</div>
          <div className="rc-hint">{it.hint}</div>
        </div>
      ))}

      <style>{`
        .rc-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
        .rc { padding: 12px; }
        .rc-label { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); text-transform: uppercase; }
        .rc-value { font-size: 20px; font-weight: 700; margin: 6px 0 4px; }
        .rc-hint { font-size: 10px; color: var(--muted); }
        @media (max-width: 900px) { .rc-grid { grid-template-columns: repeat(2, 1fr); } }
      `}</style>
    </div>
  );
}