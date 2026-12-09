import PageTitle from "../components/common/PageTitle.jsx";
import { adminActivity, adminFeeds, adminModels } from "../data/mockData.js";

const STATS = [
  { label: "REGISTERED USERS", value: "1,248" },
  { label: "PREDICTIONS TODAY", value: "3,906" },
  { label: "ACTIVE MODEL", value: "LSTM v1.2" },
  { label: "DATA FEEDS HEALTHY", value: "2 of 3" },
];

const tone = (status) =>
  ["Live", "OK"].includes(status) ? "good" : status === "Standby" ? "neutral" : "warn";

export default function AdminDashboard() {
  return (
    <>
      <PageTitle
        eyebrow="ADMIN"
        title="Admin dashboard"
        subtitle="Model, data feed and activity status for the platform."
        badge="SAMPLE DATA"
      />

      <div className="ad-grid">
        {STATS.map((s) => (
          <div key={s.label} className="card ad-stat">
            <div className="ad-label">{s.label}</div>
            <div className="ad-value">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="ad-head">
          <h3>Models</h3>
          <button className="btn-outline ad-btn" disabled title="Needs a backend">
            Retrain model
          </button>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Model</th>
              <th>Version</th>
              <th>Last trained</th>
              <th>Metric</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {adminModels.map((m) => (
              <tr key={m.name}>
                <td>{m.name}</td>
                <td>{m.version}</td>
                <td>{m.trained}</td>
                <td>{m.metric}</td>
                <td><span className={`ad-badge ${tone(m.status)}`}>{m.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3>Data feeds</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Feed</th>
                <th>Last sync</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {adminFeeds.map((f) => (
                <tr key={f.name}>
                  <td>{f.name}</td>
                  <td>{f.lastSync}</td>
                  <td><span className={`ad-badge ${tone(f.status)}`}>{f.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h3>Recent activity</h3>
          <div className="ad-log">
            {adminActivity.map((a, i) => (
              <div key={i} className="ad-row">
                <span>{a.time}</span>
                {a.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card" style={{ color: "var(--muted)", fontSize: 10 }}>
        This page shows sample data and has no login yet. Real admin access must be protected by the backend.
      </div>

      <style>{`
        .ad-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
        .ad-stat { padding: 12px; }
        .ad-label { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); }
        .ad-value { font-size: 20px; font-weight: 700; margin-top: 6px; }
        .ad-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
        .ad-head h3 { margin: 0; }
        .ad-btn:disabled { opacity: .4; cursor: not-allowed; }
        .ad-badge { font-size: 9px; font-weight: 700; padding: 3px 8px; border-radius: 4px; }
        .ad-badge.good { background: var(--green-bg); color: var(--green); }
        .ad-badge.warn { background: rgba(245,185,66,.18); color: #f5b942; }
        .ad-badge.neutral { background: rgba(255,255,255,.08); color: #b4c0d4; }
        .ad-log { display: flex; flex-direction: column; gap: 8px; margin-top: 8px; }
        .ad-row { font-size: 11px; background: var(--row); border-radius: 5px; padding: 8px 10px; }
        .ad-row span { color: var(--muted); margin-right: 10px; font-weight: 600; }
        @media (max-width: 900px) { .ad-grid { grid-template-columns: repeat(2, 1fr); } }
      `}</style>
    </>
  );
}