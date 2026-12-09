import { useMemo, useState } from "react";
import PageTitle from "../components/common/PageTitle.jsx";
import FilterBar from "../components/screener/FilterBar.jsx";
import StockTable from "../components/screener/StockTable.jsx";
import { screenerStocks } from "../data/mockData.js";

const PAGE_SIZE = 4;

export default function StockScreener() {
  const [query, setQuery] = useState("");
  const [sortDir, setSortDir] = useState(null);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let rows = screenerStocks.filter((s) =>
      s.symbol.toLowerCase().includes(query.trim().toLowerCase())
    );
    if (sortDir) {
      rows = [...rows].sort((a, b) =>
        sortDir === "asc" ? a.price - b.price : b.price - a.price
      );
    }
    return rows;
  }, [query, sortDir]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  return (
    <>
      <PageTitle
        eyebrow="DISCOVER"
        title="Stock screener"
        subtitle="Find NEPSE-listed stocks using price, liquidity and valuation filters."
        badge="SAMPLE DATA"
      />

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
        onSort={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}
        page={current}
        pages={pages}
        onPage={setPage}
      />
    </>
  );
}