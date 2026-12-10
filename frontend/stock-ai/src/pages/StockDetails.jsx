
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import PageTitle from "../components/common/PageTitle.jsx";
import StockHeader from "../components/stock/StockHeader.jsx";
import PriceChart from "../components/stock/PriceChart.jsx";

import {
  getStocks,
  getStockPrices,
} from "../services/api.js";

const RANGES = [30, 60, 90, 180];

const money = (n) =>
  Number(n ?? 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export default function StockDetails() {
  const { symbol: param } = useParams();
  const symbol = (param || "NABIL").toUpperCase();

  const navigate = useNavigate();

  const [days, setDays] = useState(90);
  const [stocks, setStocks] = useState([]);
  const [prices, setPrices] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch available stocks
  useEffect(() => {
    async function fetchStocks() {
      try {
        const data = await getStocks();
        setStocks(data);
      } catch (err) {
        setError(err.message || "Could not load stocks.");
      }
    }

    fetchStocks();
  }, []);

  // Fetch historical prices whenever stock or date range changes
  useEffect(() => {
    let active = true;

    async function fetchPrices() {
      try {
        setLoading(true);
        setError("");

        const data = await getStockPrices(symbol, days);

        if (active) {
          setPrices(data);
        }
      } catch (err) {
        if (active) {
          setPrices([]);
          setError(err.message || "Could not load price history.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchPrices();

    return () => {
      active = false;
    };
  }, [symbol, days]);

  const stock = stocks.find((s) => s.symbol === symbol);

  // Convert backend price data into chart format
  const series = prices.map((item) => ({
    date: item.date,
    value: Number(item.close_price),
  }));

  if (loading && !stock) {
    return (
      <>
        <PageTitle
          eyebrow="RESEARCH"
          title="Stock details"
          subtitle="Loading stock information..."
        />
      </>
    );
  }

  if (error) {
    return (
      <>
        <PageTitle
          eyebrow="RESEARCH"
          title="Stock details"
          subtitle="Unable to retrieve stock information."
        />

        <div className="card">
          <p style={{ color: "#ef4444" }}>{error}</p>
        </div>
      </>
    );
  }

  if (!stock) {
    return (
      <>
        <PageTitle
          eyebrow="RESEARCH"
          title="Stock details"
          subtitle="Pick a stock to see its details."
        />

        <div className="card">
          "{symbol}" was not found in your database.
        </div>
      </>
    );
  }

  const last = series.length
    ? series[series.length - 1].value
    : null;

  const prev =
    series.length >= 2
      ? series[series.length - 2].value
      : null;

  const changePct =
    last !== null && prev !== null && prev !== 0
      ? ((last - prev) / prev) * 100
      : null;

  const values = series.map((s) => s.value);

  const latestVolume = prices.length
    ? Number(prices[prices.length - 1].volume)
    : null;

  const stats = [
    {
      label: "Prev close",
      value: prev !== null ? money(prev) : "—",
    },
    {
      label: `${days}D high`,
      value: values.length ? money(Math.max(...values)) : "—",
    },
    {
      label: `${days}D low`,
      value: values.length ? money(Math.min(...values)) : "—",
    },
    {
      label: "Volume",
      value:
        latestVolume !== null
          ? latestVolume.toLocaleString("en-US")
          : "—",
    },
    { label: "Market cap", value: "—" },
    { label: "P/E", value: "—" },
    { label: "EPS", value: "—" },
    { label: "Book value", value: "—" },
    { label: "P/B", value: "—" },
    { label: "Dividend", value: "—" },
  ];

  return (
    <>
      <PageTitle
        eyebrow="RESEARCH"
        title={`${symbol} details`}
        subtitle="Historical price, trading volume and company information."
        badge="DATABASE DATA"
      />

      <div className="card sd-bar">
        <label className="sd-pick">
          <span>Stock</span>

          <select
            value={symbol}
            onChange={(e) =>
              navigate(`/stock-details/${e.target.value}`)
            }
          >
            {stocks.map((s) => (
              <option key={s.symbol} value={s.symbol}>
                {s.symbol}
              </option>
            ))}
          </select>
        </label>

        <Link to="/prediction" className="btn-outline sd-link">
          View prediction →
        </Link>
      </div>

      {loading ? (
        <div className="card">Loading historical prices...</div>
      ) : series.length === 0 ? (
        <div className="card">
          No historical price data available for {symbol}.
        </div>
      ) : (
        <>
          <StockHeader
            symbol={symbol}
            sector={stock.sector || "—"}
            price={last}
            changePct={changePct}
            stats={stats}
          />

          <PriceChart
            series={series}
            options={RANGES}
            days={days}
            onDays={setDays}
          />
        </>
      )}

      <style>{`
        .sd-bar {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 16px;
        }

        .sd-pick {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .sd-pick span {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: .06em;
          color: var(--muted);
        }

        .sd-pick select {
          background: var(--row);
          color: var(--text);
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 7px 10px;
          font-size: 11px;
          font-weight: 600;
          min-width: 120px;
        }

        .sd-link {
          text-decoration: none;
          display: inline-block;
        }
      `}</style>
    </>
  );
}
