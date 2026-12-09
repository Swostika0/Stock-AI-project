const fmt = (d) =>
  new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

export default function OfferCard({ offer }) {
  const facts = [
    { label: "Units offered", value: offer.units.toLocaleString("en-US") },
    { label: "Price per unit", value: `NPR ${offer.price}` },
    { label: "Min – max units", value: `${offer.minUnits} – ${offer.maxUnits}` },
    { label: "Opens", value: fmt(offer.opens) },
    { label: "Closes", value: fmt(offer.closes) },
    { label: "Sector", value: offer.sector },
  ];

  return (
    <div className="card oc">
      <div className="oc-top">
        <span className="oc-type">{offer.type}</span>
        <span className={`oc-status ${offer.status.toLowerCase()}`}>{offer.status}</span>
      </div>
      <h3>{offer.name}</h3>

      <div className="oc-grid">
        {facts.map((f) => (
          <div key={f.label}>
            <span>{f.label}</span>
            <strong>{f.value}</strong>
          </div>
        ))}
      </div>

      <p>{offer.note}</p>

      <style>{`
        .oc { display: flex; flex-direction: column; gap: 10px; }
        .oc-top { display: flex; justify-content: space-between; align-items: center; }
        .oc-type {
          font-size: 9px; font-weight: 700; letter-spacing: .06em; padding: 3px 8px; border-radius: 4px;
          background: rgba(183,139,255,.16); color: #b78bff;
        }
        .oc-status { font-size: 9px; font-weight: 700; padding: 3px 8px; border-radius: 4px; }
        .oc-status.open { background: var(--green-bg); color: var(--green); }
        .oc-status.upcoming { background: var(--accent-soft); color: #a9c7ff; }
        .oc-status.closed { background: rgba(255,255,255,.08); color: #b4c0d4; }
        .oc h3 { font-size: 15px; margin: 0; }
        .oc-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
        .oc-grid div {
          background: var(--row); border: 1px solid var(--border); border-radius: 6px;
          padding: 8px; display: flex; flex-direction: column; gap: 3px;
        }
        .oc-grid span { font-size: 8px; font-weight: 600; letter-spacing: .05em; color: var(--muted); text-transform: uppercase; }
        .oc-grid strong { font-size: 11px; }
        .oc p { font-size: 10px; color: var(--muted); }
        @media (max-width: 640px) { .oc-grid { grid-template-columns: repeat(2, 1fr); } }
      `}</style>
    </div>
  );
}