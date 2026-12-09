import { Link } from "react-router-dom";

const money = (n) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function SignalsTable({ rows }) {
  return (
    <div className="card">
      <h3>Signals for the next 5 trading days</h3>

      <table className="table">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Signal</th>
            <th>Confidence</th>
            <th>Price (NPR)</th>
            <th>5D target</th>
            <th>Expected move</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan="6">No signals in this category.</td>
            </tr>
          )}
          {rows.map((r) => (
            <tr key={r.symbol}>
              <td className="link">
                <Link to={`/stock-details/${r.symbol}`}>{r.symbol}</Link>
              </td>
              <td>
                <span className={`badge ${r.signal.toLowerCase()}`}>{r.signal}</span>
              </td>
              <td>
                <div className="conf">
                  <div className="conf-bar">
                    <span className={r.signal.toLowerCase()} style={{ width: `${r.confidence}%` }} />
                  </div>
                  <em>{r.confidence}%</em>
                </div>
              </td>
              <td>{money(r.price)}</td>
              <td>{money(r.target)}</td>
              <td className={r.expected >= 0 ? "up" : "down"}>
                {r.expected >= 0 ? "+" : "−"}
                {Math.abs(r.expected).toFixed(2)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <style>{`
        .table td a { color: inherit; text-decoration: none; }
        .table td a:hover { text-decoration: underline; }
        .badge {
          display: inline-block; font-size: 9px; font-weight: 700; letter-spacing: .05em;
          padding: 3px 8px; border-radius: 4px;
        }
        .badge.buy { background: var(--green-bg); color: var(--green); }
        .badge.sell { background: var(--red-bg); color: var(--red); }
        .badge.hold { background: rgba(245,185,66,.18); color: #f5b942; }
        .conf { display: flex; align-items: center; gap: 8px; }
        .conf-bar { width: 90px; height: 5px; border-radius: 3px; background: var(--border); overflow: hidden; }
        .conf-bar span { display: block; height: 100%; }
        .conf-bar span.buy { background: var(--green); }
        .conf-bar span.sell { background: var(--red); }
        .conf-bar span.hold { background: #f5b942; }
        .conf em { font-style: normal; font-size: 10px; color: var(--muted); }
      `}</style>
    </div>
  );
}