const num = (n, d = 1) =>
  n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

export default function QuarterlyCard({ rows }) {
  const max = Math.max(...rows.map((r) => r.profit));

  return (
    <div className="card">
      <h3>Last 4 quarters</h3>
      <div className="sub">Revenue and net profit in NPR million · sample figures</div>

      <div className="qc-bars">
        {rows.map((r) => (
          <div key={r.label} className="qc-col">
            <div className="qc-track">
              <div className="qc-bar" style={{ height: `${(r.profit / max) * 100}%` }} />
            </div>
            <span>{r.label}</span>
          </div>
        ))}
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Quarter</th>
            <th>Revenue</th>
            <th>Net profit</th>
            <th>EPS (NPR)</th>
            <th>Profit vs prev. quarter</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <td>{r.label}</td>
              <td>{num(r.revenue)}</td>
              <td>{num(r.profit)}</td>
              <td>{num(r.eps, 2)}</td>
              <td className={r.qoq === null ? "" : r.qoq >= 0 ? "up" : "down"}>
                {r.qoq === null ? "–" : `${r.qoq >= 0 ? "+" : "−"}${Math.abs(r.qoq).toFixed(1)}%`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <style>{`
        .qc-bars { display: flex; gap: 14px; margin: 6px 0 14px; }
        .qc-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; }
        .qc-col span { font-size: 9px; color: var(--muted); }
        .qc-track { height: 90px; width: 100%; display: flex; align-items: flex-end; justify-content: center; }
        .qc-bar { width: 44px; background: linear-gradient(#6aa0ff, #3b63b5); border-radius: 4px 4px 0 0; }
      `}</style>
    </div>
  );
}