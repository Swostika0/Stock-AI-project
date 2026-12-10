
import { useEffect, useMemo, useState } from "react";

import PageTitle from "../components/common/PageTitle.jsx";
import FilterBar from "../components/screener/FilterBar.jsx";
import StockTable from "../components/screener/StockTable.jsx";

import {
  getStocks,
  getStockPrices,
} from "../services/api.js";

const PAGE_SIZE = 4;

export default function StockScreener() {
  const [query, setQuery] = useState("");
  const [sortDir, setSortDir] = useState(null);
  const [page, setPage] = useState(1);

  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch stocks from Django backend
  useEffect(() => {
    async function fetchStocks() {
      try {
        setLoading(true);
        setError("");

        const stockData = await getStocks();

        const stocksWithPrices = await Promise.all(
          stockData.map(async (stock) => {
            try {
              const priceData = await getStockPrices(stock.symbol, 2);

              const latest = priceData[priceData.length - 1];
              const previous = priceData[priceData.length - 2];

              const price = latest
                ? Number(latest.close_price)
                : null;

              const change =
                latest && previous && Number(previous.close_price) !== 0
                  ? ((Number(latest.close_price) -
                      Number(previous.close_price)) /
                      Number(previous.close_price)) *
                    100
                  : null;

              return {
                ...stock,
                price,
                change,
                volume: latest ? Number(latest.volume) : null,
                cap: null,
                pe: null,
                eps: null,
              };
            } catch (err) {
              console.error(
                `Could not fetch prices for ${stock.symbol}:`,
                err
              );

              return {
                ...stock,
                price: null,
                change: null,
                volume: null,
                cap: null,
                pe: null,
                eps: null,
              };
            }
          })
        );

        setStocks(stocksWithPrices);
      } catch (err) {
        setError(err.message || "Failed to load stocks.");
      } finally {
        setLoading(false);
      }
    }

    fetchStocks();
  }, []);

  // Search and sorting
  const filtered = useMemo(() => {
    let rows = stocks.filter((stock) => {
      const searchValue = query.trim().toLowerCase();

      return (
        stock.symbol.toLowerCase().includes(searchValue) ||
        stock.name.toLowerCase().includes(searchValue)
      );
    });

    if (sortDir) {
      rows = [...rows].sort((a, b) => {
        if (a.price == null) return 1;
        if (b.price == null) return -1;

        return sortDir === "asc"
          ? a.price - b.price
          : b.price - a.price;
      });
    }

    return rows;
  }, [stocks, query, sortDir]);

  // Pagination
  const pages = Math.max(
    1,
    Math.ceil(filtered.length / PAGE_SIZE)
  );

  const current = Math.min(page, pages);

  const rows = filtered.slice(
    (current - 1) * PAGE_SIZE,
    current * PAGE_SIZE
  );

  return (
    <>
      <PageTitle
        eyebrow="DISCOVER"
        title="Stock screener"
        subtitle="Find NEPSE-listed stocks using price, liquidity and valuation filters."
        badge="DATABASE DATA"
      />

      {loading && (
        <p className="loading-message">
          Loading stocks from database...
        </p>
      )}

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {!loading && !error && (
        <>
          <FilterBar
            query={query}
            onQuery={(q) => {
              setQuery(q);
              setPage(1);
            }}
            page={current}
            pages={pages}
            shown={rows.length}
            total={filtered.length}
          />

          <StockTable
            rows={rows}
            sortDir={sortDir}
            onSort={() =>
              setSortDir((d) =>
                d === "asc" ? "desc" : "asc"
              )
            }
            page={current}
            pages={pages}
            onPage={setPage}
          />
        </>
      )}

      <style>{`
        .loading-message {
          color: var(--muted);
          padding: 20px 0;
        }

        .error-message {
          color: #ef4444;
          padding: 20px 0;
        }
      `}</style>
    </>
  );
}
