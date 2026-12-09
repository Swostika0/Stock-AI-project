import { Link } from "react-router-dom";

export default function PeerTable({ rows, selected }) {
  return (
    <div className="card">
      <h3>Compare with other stocks</h3>
      <div className="sub">The stock you selected is highlighted</div>

      <table className="table">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Sector</th>
            <th>P/E</th>
            <th>P/B</th>
            <th>ROE</th>
            <th>EPS (NPR)</th>
            <th>Dividend</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.symbol} className={r.symbol === selected ? "sel" : ""}>
              <td className="link">
                <Link to={`/stock-details/${r.symbol}`}>{r.symbol}</Link>
              </td>
              <td>{r.sector}</td>
              <td>{r.pe.toFixed(1)}×</td>
              <td>{r.pb.toFixed(2)}×</td>
              <td>{r.roe.toFixed(1)}%</td>
              <td>{r.eps.toFixed(2)}</td>
              <td>{r.dividend ? `${r.dividend}%` : "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <style>{`
        .table td a { color: inherit; text-decoration: none; }
        .table td a:hover { text-decoration: underline; }
        .table tr.sel td { background: var(--accent-soft); }
      `}</style>
    </div>
  );
}
