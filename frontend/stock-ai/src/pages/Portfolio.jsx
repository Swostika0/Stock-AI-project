
import { useMemo } from "react";
import PageTitle from "../components/common/PageTitle.jsx";
import PortfolioSummary from "../components/portfolio/PortfolioSummary.jsx";
import AddHoldingForm from "../components/portfolio/AddHoldingForm.jsx";
import HoldingsTable from "../components/portfolio/HoldingsTable.jsx";
import { screenerStocks } from "../data/mockData.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

const SAMPLE = [
  { id: 1, symbol: "NABIL", qty: 50, buyPrice: 500 },
  { id: 2, symbol: "SHIVM", qty: 20, buyPrice: 600 },
];

export default function Portfolio() {
  const [holdings, setHoldings] = useLocalStorage("nepse-portfolio", SAMPLE);

  const rows = useMemo(
    () =>
      holdings.map((h) => {
        const stock = screenerStocks.find((s) => s.symbol === h.symbol);
        const price = stock ? stock.price : h.buyPrice;
        const invested = h.qty * h.buyPrice;
        const value = h.qty * price;
        const pl = value - invested;
        return {
          ...h,
          price,
          invested,
          value,
          pl,
          plPct: invested ? (pl / invested) * 100 : 0,
        };
      }),
    [holdings]
  );

  const invested = rows.reduce((a, r) => a + r.invested, 0);
  const value = rows.reduce((a, r) => a + r.value, 0);

  return (
    <>
      <PageTitle
        eyebrow="WORKSPACE"
        title="Portfolio"
        subtitle="Track your holdings and see profit or loss at current prices."
        badge="SAVED IN THIS BROWSER"
      />

      <PortfolioSummary invested={invested} value={value} count={rows.length} />

      <AddHoldingForm
        onAdd={(h) => setHoldings((prev) => [...prev, { ...h, id: Date.now() }])}
      />

      <HoldingsTable
        rows={rows}
        onRemove={(id) => setHoldings((prev) => prev.filter((h) => h.id !== id))}
      />

      <div className="card" style={{ color: "var(--muted)", fontSize: 10 }}>
        Prices are sample data. Your holdings are stored only in this browser.
      </div>
    </>
  );
}
