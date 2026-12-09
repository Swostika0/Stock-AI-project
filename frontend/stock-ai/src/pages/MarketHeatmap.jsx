import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageTitle from "../components/common/PageTitle.jsx";
import { heatmapStocks, screenerStocks } from "../data/mockData.js";

const SECTORS = ["All", ...new Set(heatmapStocks.map((s) => s.sector))];
const HAS_DETAILS = new Set(screenerStocks.map((s) => s.symbol));

const tint = (c) => {
  const a = Math.min(Math.abs(c) / 3, 1);
  return c >= 0
    ? `rgba(47,208,138,${0.18 + a * 0.55})`
    : `rgba(242,107,114,${0.18 + a * 0.55})`;
};

const sign = (c) => `${c >= 0 ? "+" : "−"}${Math.abs(c).toFixed(2)}%`;

export default function MarketHeatmap() {
  const [sector, setSector] = useState("All");

  const groups = useMemo(() => {
    const list = heatmapStocks.filter((s) => sector === "All" || s.sector === sector);
    const map = new Map();
    list.forEach((s) => {
      if (!map.has(s.sector)) map.set(s.sector, []);
      map.get(s.sector).push(s);
    });
    return [...map.entries()]
      .map(([name, stocks]) => {
        const total = stocks.reduce((a, s) => a + s.cap, 0);
        const avg = stocks.reduce((a, s) => a + s.cap * s.change, 0) / total;
        return { name, total, avg, stocks: [...stocks].sort((a, b) => b.cap - a.cap) };
      })
      .sort((a, b) => b.total - a.total);
  }, [sector]);

  const all = heatmapStocks;
  const up = all.filter((s) => s.change > 0).length;
  const down = all.filter((s) => s.change < 0).length;
  const best = [...all].sort((a, b) => b.change - a.change)[0];
  const worst = [...all].sort((a, b) => a.change - b.change)[0];

  const cards = [
    { label: "ADVANCING", value: up, tone: "up" },
    { label: "DECLINING", value: down, tone: "down" },
    { label: "TOP GAINER", value: best.symbol, sub: sign(best.change), tone: "up" },
    { label: "TOP LOSER", value: worst.symbol, sub: sign(worst.change), tone: "down" },
  ];

  return (
    <>
      <PageTitle
        eyebrow="DISCOVER"
        title="Market heatmap"
        subtitle="Tile size shows market cap. Colour shows today's price change."
        badge="SAMPLE DATA"
      />

      <div className="hm-stats">
        {cards.map((c) => (
          <div key={c.label} className="card hm-stat">
            <div className="hm-label">{c.label}</div>
            <div className={`hm-value ${c.tone}`}>{c.value}</div>
            {c.sub && <div className={`hm-sub ${c.tone}`}>{c.sub}</div>}
          </div>
        ))}
      </div>

      <div className="card hm-bar">
        <label>
          <span>Sector</span>
          <select value={sector} onChange={(e) => setSector(e.target.value)}>
            {SECTORS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>

        <div className="hm-legend">
          <span>−3%</span>
          <i />
          <span>+3%</span>
        </div>
      </div>

      <div className="card hm-wrap">
        {groups.map((g) => (
          <section key={g.name} className="hm-group">
            <div className="hm-head">
              <strong>{g.name}</strong>
              <span className={g.avg >= 0 ? "up" : "down"}>{sign(g.avg)}</span>
            </div>
            <div className="hm-tiles">
              {g.stocks.map((s) => {
                const inner = (
                  <>
                    <strong>{s.symbol}</strong>
                    <span>{sign(s.change)}</span>
                  </>
                );
                const props = {
                  key: s.symbol,
                  className: "hm-tile",
                  style: { flex: `${s.cap} 1 0`, background: tint(s.change) },
                  title: `${s.symbol} · NPR ${s.cap.toFixed(1)}B market cap`,
                };
                return HAS_DETAILS.has(s.symbol) ? (
                  <Link to={`/stock-details/${s.symbol}`} {...props}>{inner}</Link>
                ) : (
                  <div {...props}>{inner}</div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="card" style={{ color: "var(--muted)", fontSize: 10 }}>
        Sizes are approximate. Only stocks with a details page can be opened. All figures are sample data.
      </div>

      <style>{`
        .hm-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
        .hm-stat { padding: 12px; }
        .hm-label { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); }
        .hm-value { font-size: 20px; font-weight: 700; margin-top: 6px; }
        .hm-sub { font-size: 10px; margin-top: 2px; }
        .hm-bar { display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 14px; }
        .hm-bar label { display: flex; flex-direction: column; gap: 6px; }
        .hm-bar label span { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); text-transform: uppercase; }
        .hm-bar select {
          background: var(--row); color: var(--text); border: 1px solid var(--border);
          border-radius: 6px; padding: 7px 10px; font-size: 11px; font-weight: 600; min-width: 170px;
        }
        .hm-legend { display: flex; align-items: center; gap: 8px; font-size: 10px; color: var(--muted); }
        .hm-legend i {
          width: 160px; height: 8px; border-radius: 4px; display: block;
          background: linear-gradient(90deg, rgba(242,107,114,.75), rgba(255,255,255,.12), rgba(47,208,138,.75));
        }
        .hm-wrap { display: flex; flex-direction: column; gap: 14px; }
        .hm-head { display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 6px; }
        .hm-tiles { display: flex; flex-wrap: wrap; gap: 4px; }
        .hm-tile {
          min-width: 92px; height: 86px; border-radius: 6px; padding: 8px;
          display: flex; flex-direction: column; gap: 3px; justify-content: flex-start;
          text-decoration: none; color: #fff; border: 1px solid rgba(255,255,255,.08);
        }
        .hm-tile strong { font-size: 12px; }
        .hm-tile span { font-size: 10px; opacity: .9; }
        a.hm-tile:hover { border-color: rgba(255,255,255,.4); }
        @media (max-width: 900px) { .hm-stats { grid-template-columns: repeat(2, 1fr); } }
      `}</style>
    </>
  );
}