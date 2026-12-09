import { breadth } from "../../data/mockData.js";

export default function MarketBreadth() {
  const total = breadth.advances + breadth.declines;
  const advPct = (breadth.advances / total) * 100;

  return (
    <div className="card">
      <h3>Market breadth</h3>
      <div className="breadth-line">
        {breadth.advances} advances / {breadth.declines} declines
      </div>
      <div className="breadth-bar">
        <span style={{ width: `${advPct}%` }} />
      </div>
      <div className="sub" style={{ marginTop: 6, marginBottom: 0 }}>
        {breadth.unchanged} unchanged
      </div>

      <style>{`
        .breadth-line { font-size: 11px; font-weight: 600; margin: 6px 0; }
        .breadth-bar { height: 5px; border-radius: 3px; background: var(--red); overflow: hidden; }
        .breadth-bar span { display: block; height: 100%; background: var(--green); }
      `}</style>
    </div>
  );
}