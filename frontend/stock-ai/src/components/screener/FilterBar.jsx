
const chips = ["Sector", "Price", "Volume", "Market cap", "P/E", "EPS"];

export default function FilterBar({
  query,
  onQuery,
  page,
  pages,
  shown,
  total,
}) {
  return (
    <div className="card">
      <h3>Filter stock universe</h3>

      <div className="sub">
        Page {page} of {pages} · Showing {shown} of {total} stocks
      </div>

      <div className="chips">
        <label className="chip search-chip">
          <span>⌕</span>
          <input
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search stocks"
          />
        </label>

        {chips.map((c) => (
          <button key={c} type="button" className="chip">
            {c} <small>▾</small>
          </button>
        ))}

        <button type="button" className="chip save">
          Save filters
        </button>
      </div>

      <style>{`
        .chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: var(--row);
          color: var(--text);
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 7px 12px;
          font-size: 11px;
          font-weight: 600;
        }

        .chip:hover {
          border-color: rgba(79,140,255,.5);
        }

        .chip small {
          font-size: 8px;
          color: var(--muted);
        }

        .search-chip input {
          background: none;
          border: 0;
          outline: 0;
          color: var(--text);
          font-size: 11px;
          font-weight: 600;
          width: 90px;
        }

        .search-chip input::placeholder {
          color: var(--text);
        }

        .chip.save {
          background: var(--accent-soft);
          color: #a9c7ff;
          border-color: rgba(79,140,255,.4);
        }
      `}</style>
    </div>
  );
}
