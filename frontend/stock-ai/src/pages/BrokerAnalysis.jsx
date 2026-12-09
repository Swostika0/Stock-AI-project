import { useMemo, useState } from "react";
import PageTitle from "../components/common/PageTitle.jsx";
import { brokerData } from "../data/mockData.js";

const SORTS = {
  total: "Total volume",
  net: "Net buying",
  netSell: "Net selling",
};
const k = (n) => n.toLocaleString("en-US");
const signed = (n) => `${n >= 0 ? "+" : "−"}${k(Math.abs(n))}`;

export default function BrokerAnalysis() {
  const [sortKey, setSortKey] = useState("total");
  const [query, setQuery] = useState("");

  const all = useMemo(() => {
    const grand = brokerData.reduce((a, b) => a + b.buy + b.sell, 0);
    return brokerData.map((b) => ({
      ...b,
      net: b.buy - b.sell,
      total: b.buy + b.sell,
      share: ((b.buy + b.sell) / grand) * 100,
    }));
  }, []);

  const rows = useMemo(() => {
    const q = query.trim();
    const filtered = all.filter((b) => !q || String(b.no).includes(q));
    const sorted = [...filtered];
    if (sortKey === "net") sorted.sort((a, b) => b.net - a.net);
    else if (sortKey === "netSell") sorted.sort((a, b) => a.net - b.net);
    else sorted.sort((a, b) => b.total - a.total);
    return sorted;
  }, [all, sortKey, query]);

  const topBuyer = [...all].sort((a, b) => b.net - a.net)[0];
  const topSeller = [...all].sort((a, b) => a.net - b.net)[0];
  const totalVol = all.reduce((a, b) => a + b.total, 0);
  const maxAbs = Math.max(...all.map((b) => Math.abs(b.net)));

  const cards = [
    { label: "TOTAL VOLUME", value: `${k(totalVol)}K`, sub: "Shares traded by these brokers" },
    { label: "TOP NET BUYER", value: `Broker ${topBuyer.no}`, sub: `${signed(topBuyer.net)}K shares`, tone: "up" },
    { label: "TOP NET SELLER", value: `Broker ${topSeller.no}`, sub: `${signed(topSeller.net)}K shares`, tone: "down" },
    { label: "ACTIVE BROKERS", value: all.length, sub: "In this sample" },
  ];

  return (
    <>
      <PageTitle
        eyebrow="DISCOVER"
        title="Broker analysis"
        subtitle="See which brokers are buying and selling the most."
        badge="SAMPLE DATA"
      />

      <div className="br-stats">
        {cards.map((c) => (
          <div key={c.label} className="card br-stat">
            <div className="br-label">{c.label}</div>
            <div className={`br-value ${c.tone || ""}`}>{c.value}</div>
            <div className="br-sub">{c.sub}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3>Net position by broker</h3>
        <div className="sub">Volume in thousand shares. Green is net buying, red is net selling.</div>
        <div className="br-bars">
          {[...all].sort((a, b) => b.net - a.net).map((b) => {
            const w = (Math.abs(b.net) / maxAbs) * 50;
            const up = b.net >= 0;
            return (
              <div key={b.no} className="br-line">
                <span className="br-name">Broker {b.no}</span>
                <div className="br-track">
                  <div className="br-mid" />
                  <div
                    className="br-fill"
                    style={{
                      width: `${w}%`,
                      [up ? "left" : "right"]: "50%",
                      background: up ? "var(--green)" : "var(--red)",
                    }}
                  />
                </div>
                <span className={`br-val ${up ? "up" : "down"}`}>{signed(b.net)}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card br-bar">
        <label>
          <span>Sort by</span>
          <select value={sortKey} onChange={(e) => setSortKey(e.target.value)}>
            {Object.entries(SORTS).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Search broker number</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g. 58" />
        </label>
      </div>

      <div className="card">
        <h3>All brokers</h3>
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Broker</th>
              <th>Buy (K)</th>
              <th>Sell (K)</th>
              <th>Net (K)</th>
              <th>Total (K)</th>
              <th>Share</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr><td colSpan="7">No broker matches your search.</td></tr>
            )}
            {rows.map((b, i) => (
              <tr key={b.no}>
                <td>{i + 1}</td>
                <td>Broker {b.no}</td>
                <td>{k(b.buy)}</td>
                <td>{k(b.sell)}</td>
                <td className={b.net >= 0 ? "up" : "down"}>{signed(b.net)}</td>
                <td>{k(b.total)}</td>
                <td>{b.share.toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        .br-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
        .br-stat { padding: 12px; }
        .br-label { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); }
        .br-value { font-size: 20px; font-weight: 700; margin: 6px 0 4px; }
        .br-value.up { color: var(--green); }
        .br-value.down { color: var(--red); }
        .br-sub { font-size: 10px; color: var(--muted); }
        .br-bars { display: flex; flex-direction: column; gap: 8px; margin-top: 6px; }
        .br-line { display: flex; align-items: center; gap: 12px; }
        .br-name { width: 90px; font-size: 11px; flex-shrink: 0; }
        .br-track { position: relative; flex: 1; height: 10px; background: var(--row); border-radius: 5px; }
        .br-mid { position: absolute; left: 50%; top: -3px; bottom: -3px; width: 1px; background: var(--border); }
        .br-fill { position: absolute; top: 0; bottom: 0; border-radius: 5px; }
        .br-val { width: 70px; text-align: right; font-size: 11px; font-weight: 600; }
        .br-bar { display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-end; }
        .br-bar label { display: flex; flex-direction: column; gap: 6px; }
        .br-bar label span { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); text-transform: uppercase; }
        .br-bar select, .br-bar input {
          background: var(--row); color: var(--text); border: 1px solid var(--border);
          border-radius: 6px; padding: 8px 10px; font-size: 11px; font-weight: 600; outline: 0; min-width: 150px;
        }
        @media (max-width: 900px) { .br-stats { grid-template-columns: repeat(2, 1fr); } }
      `}</style>
    </>
  );
}