import { Link } from "react-router-dom";

const money = (n) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function HoldingsTable({ rows, onRemove }) {
  return (
    <div className="card">
      <h3>Your holdings</h3>

      <table className="table">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Qty</th>
            <th>Avg buy</th>
            <th>Price</th>
            <th>Invested</th>
            <th>Value</th>
            <th>P/L</th>
            <th>P/L %</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan="9">No holdings yet. Add your first stock above.</td>
            </tr>
          )}
          {rows.map((r) => {
            const up = r.pl >= 0;
            return (
              <tr key={r.id}>
                <td className="link">
                  <Link to={`/stock-details/${r.symbol}`}>{r.symbol}</Link>
                </td>
                <td>{r.qty.toLocaleString("en-US")}</td>
                <td>{money(r.buyPrice)}</td>
                <td>{money(r.price)}</td>
                <td>{money(r.invested)}</td>
                <td>{money(r.value)}</td>
                <td className={up ? "up" : "down"}>
                  {up ? "+" : "−"}
                  {money(Math.abs(r.pl))}
                </td>
                <td className={up ? "up" : "down"}>
                  {up ? "+" : "−"}
                  {Math.abs(r.plPct).toFixed(2)}%
                </td>
                <td>
                  <button className="rm" onClick={() => onRemove(r.id)} aria-label={`Remove ${r.symbol}`}>
                    ✕
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <style>{`
        .table td a { color: inherit; text-decoration: none; }
        .table td a:hover { text-decoration: underline; }
        .rm {
          background: none; border: 1px solid var(--border); color: var(--muted);
          border-radius: 4px; width: 22px; height: 22px; font-size: 10px;
        }
        .rm:hover { color: var(--red); border-color: var(--red); }
      `}</style>
    </div>
  );
}