
import { Link } from "react-router-dom";

const money = (n) =>
  Number(n ?? 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export default function StockTable({
  rows,
  sortDir,
  onSort,
  page,
  pages,
  onPage,
}) {
  const arrow =
    sortDir === "asc" ? "↑" : sortDir === "desc" ? "↓" : "⇅";

  return (
    <div className="card">
      <h3>Stock universe</h3>

      <table className="table">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>
              <button className="sort" onClick={onSort}>
                Price (NPR) {arrow}
              </button>
            </th>
            <th>Change</th>
            <th>Volume</th>
            <th>Market cap</th>
            <th>P/E</th>
            <th>EPS</th>
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan="7">No stocks match your search.</td>
            </tr>
          )}

          {rows.map((s) => (
            <tr key={s.symbol}>
              <td className="link">
                <Link to={`/stock-details/${s.symbol}`}>
                  {s.symbol}
                </Link>
              </td>

              <td>{money(s.price)}</td>

              <td className={Number(s.change) >= 0 ? "up" : "down"}>
                {s.change == null
                  ? "—"
                  : `${Number(s.change) >= 0 ? "+" : ""}${Number(s.change).toFixed(2)}%`}
              </td>

              <td>
                {s.volume == null
                  ? "—"
                  : Number(s.volume).toLocaleString("en-US")}
              </td>

              <td>{s.cap ?? "—"}</td>

              <td>
                {s.pe == null ? "—" : `${Number(s.pe).toFixed(1)}×`}
              </td>

              <td>{s.eps == null ? "—" : money(s.eps)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pager">
        <button
          disabled={page === 1}
          onClick={() => onPage(page - 1)}
        >
          ‹
        </button>

        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            className={n === page ? "on" : ""}
            onClick={() => onPage(n)}
          >
            {n}
          </button>
        ))}

        <button
          disabled={page === pages}
          onClick={() => onPage(page + 1)}
        >
          Next ›
        </button>
      </div>

      <style>{`
        .sort {
          background: none;
          border: 0;
          color: var(--muted);
          font-size: 10px;
          font-weight: 500;
          padding: 0;
          cursor: pointer;
        }

        .sort:hover {
          color: var(--text);
        }

        .pager {
          display: flex;
          gap: 6px;
          margin-top: 10px;
        }

        .pager button {
          min-width: 28px;
          height: 28px;
          padding: 0 10px;
          background: var(--row);
          color: var(--text);
          border: 1px solid var(--border);
          border-radius: 6px;
          font-size: 11px;
        }

        .pager button.on {
          background: var(--accent-soft);
          color: #a9c7ff;
          border-color: rgba(79,140,255,.5);
        }

        .pager button:disabled {
          opacity: .4;
          cursor: default;
        }

        .table td a {
          color: inherit;
          text-decoration: none;
        }

        .table td a:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}
