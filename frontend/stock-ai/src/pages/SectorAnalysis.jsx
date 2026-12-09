import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageTitle from "../components/common/PageTitle.jsx";
import { heatmapStocks, screenerStocks, sectorStats } from "../data/mockData.js";

const SORTS = {
  change1d: "1-day change",
  change1m: "1-month change",
  cap: "Market cap",
  turnover: "Turnover",
};
const HAS_DETAILS = new Set(screenerStocks.map((s) => s.symbol));
const sign = (c) => `${c >= 0 ? "+" : "−"}${Math.abs(c).toFixed(2)}%`;

export default function SectorAnalysis() {
  const [sortKey, setSortKey] = useState("change1d");
  const [selected, setSelected] = useState("Commercial banking");

  const rows = useMemo(
    () => [...sectorStats].sort((a, b) => b[sortKey] - a[sortKey]),
    [sortKey]
  );

  const maxAbs = Math.max(...sectorStats.map((s) => Math.abs(s.change1d)));
  const stocks = heatmapStocks
    .filter((s) => s.sector === selected)
    .sort((a, b) => b.cap - a.cap);

  return (
    <>
      <PageTitle
        eyebrow="DISCOVER"
        title="Sector analysis"
        subtitle="See which parts of the market are leading and which are lagging."
        badge="SAMPLE DATA"
      />

      <div className="card">
        <h3>1-day change by sector</h3>
        <div className="sa-bars">
          {sectorStats.map((s) => {
            const w = (Math.abs(s.change1d) / maxAbs) * 50;
            const up = s.change1d >= 0;
            return (
              <div key={s.name} className="sa-line">
                <span className="sa-name">{s.name}</span>
                <div className="sa-track">
                  <div className="sa-mid" />
                  <div
                    className="sa-fill"
                    style={{
                      width: `${w}%`,
                      [up ? "left" : "right"]: "50%",
                      background: up ? "var(--green)" : "var(--red)",
                    }}
                  />
                </div>
                <span className={`sa-val ${up ? "up" : "down"}`}>{sign(s.change1d)}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <div className="sa-head">
          <h3>All sectors</h3>
          <label>
            <span>Sort by</span>
            <select value={sortKey} onChange={(e) => setSortKey(e.target.value)}>
              {Object.entries(SORTS).map(([k, label]) => (
                <option key={k} value={k}>{label}</option>
              ))}
            </select>
          </label>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Sector</th>
              <th>1D</th>
              <th>1M</th>
              <th>Market cap</th>
              <th>Turnover (NPR M)</th>
              <th>Avg P/E</th>
              <th>Stocks</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <tr
                key={s.name}
                className={`sa-row ${s.name === selected ? "sel" : ""}`}
                onClick={() => setSelected(s.name)}
              >
                <td>{s.name}</td>
                <td className={s.change1d >= 0 ? "up" : "down"}>{sign(s.change1d)}</td>
                <td className={s.change1m >= 0 ? "up" : "down"}>{sign(s.change1m)}</td>
                <td>NPR {s.cap}B</td>
                <td>{s.turnover.toLocaleString("en-US")}</td>
                <td>{s.pe.toFixed(1)}×</td>
                <td>{s.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="sub" style={{ marginTop: 6 }}>Click a sector to see its stocks below.</div>
      </div>

      <div className="card">
        <h3>Stocks in {selected}</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Market cap</th>
              <th>Change</th>
            </tr>
          </thead>
          <tbody>
            {stocks.length === 0 && (
              <tr><td colSpan="3">No sample stocks for this sector.</td></tr>
            )}
            {stocks.map((s) => (
              <tr key={s.symbol}>
                <td className="link">
                  {HAS_DETAILS.has(s.symbol) ? (
                    <Link to={`/stock-details/${s.symbol}`}>{s.symbol}</Link>
                  ) : (
                    s.symbol
                  )}
                </td>
                <td>NPR {s.cap.toFixed(1)}B</td>
                <td className={s.change >= 0 ? "up" : "down"}>{sign(s.change)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        .sa-bars { display: flex; flex-direction: column; gap: 10px; margin-top: 10px; }
        .sa-line { display: flex; align-items: center; gap: 12px; }
        .sa-name { width: 150px; font-size: 11px; flex-shrink: 0; }
        .sa-track { position: relative; flex: 1; height: 10px; background: var(--row); border-radius: 5px; }
        .sa-mid { position: absolute; left: 50%; top: -3px; bottom: -3px; width: 1px; background: var(--border); }
        .sa-fill { position: absolute; top: 0; bottom: 0; border-radius: 5px; }
        .sa-val { width: 60px; text-align: right; font-size: 11px; font-weight: 600; }
        .sa-head { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 8px; }
        .sa-head h3 { margin: 0; }
        .sa-head label { display: flex; flex-direction: column; gap: 4px; }
        .sa-head label span { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); text-transform: uppercase; }
        .sa-head select {
          background: var(--row); color: var(--text); border: 1px solid var(--border);
          border-radius: 6px; padding: 6px 10px; font-size: 11px; font-weight: 600;
        }
        .sa-row { cursor: pointer; }
        .table tr.sel td { background: var(--accent-soft); }
        .table td a { color: inherit; text-decoration: none; }
        .table td a:hover { text-decoration: underline; }
      `}</style>
    </>
  );
}