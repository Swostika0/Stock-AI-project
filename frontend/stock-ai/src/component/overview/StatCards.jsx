import { stats } from "../../data/mockData.js";

export default function StatCards() {
  return (
    <div className="stats">
      {stats.map((s) => (
        <div key={s.label} className="card stat">
          <div className="stat-label">{s.label}</div>
          <div className="stat-value">{s.value}</div>
          <div className={`stat-delta ${s.up ? "up" : ""}`}>{s.delta}</div>
        </div>
      ))}

      <style>{`
        .stats { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; }
        .stat { padding: 12px; }
        .stat-label { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); }
        .stat-value { font-size: 20px; font-weight: 700; margin: 6px 0 4px; }
        .stat-delta { font-size: 10px; color: var(--muted); }
        .stat-delta.up { color: var(--green); }
        @media (max-width: 1200px) { .stats { grid-template-columns: repeat(3, 1fr); } }
      `}</style>
    </div>
  );
}