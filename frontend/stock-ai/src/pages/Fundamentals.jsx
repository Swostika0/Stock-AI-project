import { useMemo, useState } from "react";
import PageTitle from "../components/common/PageTitle.jsx";
import RatioCards from "../components/fundamentals/RatioCards.jsx";
import QuarterlyCard from "../components/fundamentals/QuarterlyCard.jsx";
import PeerTable from "../components/fundamentals/PeerTable.jsx";
import { fundamentalsExtra, screenerStocks, stockProfiles } from "../data/mockData.js";
import { useSettings } from "../hooks/useLocalStorage.js";

const WEIGHTS = [0.22, 0.24, 0.26, 0.28];
const LABELS = ["Q2 82/83", "Q3 82/83", "Q4 82/83", "Q1 83/84"];

function buildQuarterly(stock, extra) {
  // "NPR 144.0B" -> 144000 (NPR million) -> shares in millions
  const capMillions = Number(stock.cap.replace(/[^0-9.]/g, "")) * 1000;
  const shares = capMillions / stock.price;

  return WEIGHTS.map((w, i) => {
    const eps = stock.eps * w;
    const profit = eps * shares;
    const revenue = profit / (extra.margin / 100);
    return { label: LABELS[i], eps, profit, revenue };
  }).map((r, i, arr) => ({
    ...r,
    qoq: i === 0 ? null : (r.profit / arr[i - 1].profit - 1) * 100,
  }));
}

export default function Fundamentals() {
  const [settings] = useSettings();
  const [symbol, setSymbol] = useState(settings.defaultStock);

  const stock = screenerStocks.find((s) => s.symbol === symbol);
  const profile = stockProfiles[symbol];
  const extra = fundamentalsExtra[symbol];

  const quarterly = useMemo(() => buildQuarterly(stock, extra), [stock, extra]);

  const peers = screenerStocks.map((s) => ({
    symbol: s.symbol,
    sector: stockProfiles[s.symbol].sector,
    pe: s.pe,
    pb: s.price / stockProfiles[s.symbol].bookValue,
    roe: fundamentalsExtra[s.symbol].roe,
    eps: s.eps,
    dividend: stockProfiles[s.symbol].dividend,
  }));

  const pb = stock.price / profile.bookValue;
  const items = [
    { label: "EPS (yearly)", value: stock.eps.toFixed(2), hint: "Profit per share" },
    { label: "P/E ratio", value: `${stock.pe.toFixed(1)}×`, hint: "Price ÷ earnings" },
    { label: "Book value", value: profile.bookValue.toFixed(2), hint: "Net worth per share" },
    { label: "P/B ratio", value: `${pb.toFixed(2)}×`, hint: "Price ÷ book value" },
    { label: "ROE", value: `${extra.roe.toFixed(1)}%`, hint: "Return on equity" },
    { label: "Net margin", value: `${extra.margin.toFixed(1)}%`, hint: "Profit ÷ revenue" },
    { label: "Dividend", value: profile.dividend ? `${profile.dividend}%` : "—", hint: "Latest declared" },
    { label: "Market cap", value: stock.cap, hint: "Price × shares" },
  ];

  return (
    <>
      <PageTitle
        eyebrow="RESEARCH"
        title="Fundamentals"
        subtitle="Valuation, profitability and quarterly results for a single stock."
        badge="SAMPLE DATA"
      />

      <div className="card fd-bar">
        <label>
          <span>Stock</span>
          <select value={symbol} onChange={(e) => setSymbol(e.target.value)}>
            {screenerStocks.map((s) => (
              <option key={s.symbol} value={s.symbol}>{s.symbol}</option>
            ))}
          </select>
        </label>
        <div className="fd-sector">{profile.sector}</div>
      </div>

      <RatioCards items={items} />
      <QuarterlyCard rows={quarterly} />
      <PeerTable rows={peers} selected={symbol} />

      <div className="card" style={{ color: "var(--muted)", fontSize: 10 }}>
        All figures are sample data and are not investment advice.
      </div>

      <style>{`
        .fd-bar { display: flex; align-items: flex-end; gap: 16px; }
        .fd-bar label { display: flex; flex-direction: column; gap: 6px; }
        .fd-bar label span { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); text-transform: uppercase; }
        .fd-bar select {
          background: var(--row); color: var(--text); border: 1px solid var(--border);
          border-radius: 6px; padding: 7px 10px; font-size: 11px; font-weight: 600; min-width: 120px;
        }
        .fd-sector {
          font-size: 10px; font-weight: 600; padding: 5px 10px; border-radius: 4px;
          background: var(--accent-soft); color: #a9c7ff;
        }
      `}</style>
    </>
  );
}