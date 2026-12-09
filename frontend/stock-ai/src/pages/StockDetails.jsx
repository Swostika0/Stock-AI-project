import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PageTitle from "../components/common/PageTitle.jsx";
import StockHeader from "../components/stock/StockHeader.jsx";
import PriceChart from "../components/stock/PriceChart.jsx";
import { buildPrediction, screenerStocks, stockProfiles } from "../data/mockData.js";

const RANGES = [30, 60, 90, 180];
const money = (n) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function StockDetails() {
  const { symbol: param } = useParams();
  const symbol = (param || "NABIL").toUpperCase();
  const navigate = useNavigate();
  const [days, setDays] = useState(90);

  const stock = screenerStocks.find((s) => s.symbol === symbol);
  const profile = stockProfiles[symbol];

  const series = useMemo(
    () =>
      stock
        ? buildPrediction(symbol, days, 1).history.map((h) => ({ date: h.date, value: h.actual }))
        : [],
    [symbol, days, stock]
  );

  if (!stock || !profile) {
    return (
      <>
        <PageTitle eyebrow="RESEARCH" title="Stock details" subtitle="Pick a stock to see its details." />
        <div className="card">
          "{symbol}" was not found in the sample data. Try NABIL, UPPER, NICA, SHIVM, HDCL or NRIC.
        </div>
      </>
    );
  }

  const last = series[series.length - 1].value;
  const prev = series[series.length - 2].value;
  const changePct = ((last - prev) / prev) * 100;
  const values = series.map((s) => s.value);

  const stats = [
    { label: "Prev close", value: money(prev) },
    { label: `${days}D high`, value: money(Math.max(...values)) },
    { label: `${days}D low`, value: money(Math.min(...values)) },
    { label: "Volume", value: stock.volume.toLocaleString("en-US") },
    { label: "Market cap", value: stock.cap },
    { label: "P/E", value: `${stock.pe.toFixed(1)}×` },
    { label: "EPS", value: money(stock.eps) },
    { label: "Book value", value: money(profile.bookValue) },
    { label: "P/B", value: `${(last / profile.bookValue).toFixed(2)}×` },
    { label: "Dividend", value: profile.dividend ? `${profile.dividend}%` : "—" },
  ];

  return (
    <>
      <PageTitle
        eyebrow="RESEARCH"
        title={`${symbol} details`}
        subtitle="Price, valuation and trading data for a single stock."
        badge="SAMPLE DATA"
      />

      <div className="card sd-bar">
        <label className="sd-pick">
          <span>Stock</span>
          <select value={symbol} onChange={(e) => navigate(`/stock-details/${e.target.value}`)}>
            {screenerStocks.map((s) => (
              <option key={s.symbol} value={s.symbol}>{s.symbol}</option>
            ))}
          </select>
        </label>
        <Link to="/prediction" className="btn-outline sd-link">View prediction →</Link>
      </div>

      <StockHeader
        symbol={symbol}
        sector={profile.sector}
        price={last}
        changePct={changePct}
        stats={stats}
      />

      <PriceChart series={series} options={RANGES} days={days} onDays={setDays} />

      <style>{`
        .sd-bar { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; }
        .sd-pick { display: flex; flex-direction: column; gap: 6px; }
        .sd-pick span { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); }
        .sd-pick select {
          background: var(--row); color: var(--text); border: 1px solid var(--border);
          border-radius: 6px; padding: 7px 10px; font-size: 11px; font-weight: 600; min-width: 120px;
        }
        .sd-link { text-decoration: none; display: inline-block; }
      `}</style>
    </>
  );
}