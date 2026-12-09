import { useState } from "react";
import PageTitle from "../components/common/PageTitle.jsx";
import OfferCard from "../components/ipo/OfferCard.jsx";
import { ipoOffers } from "../data/mockData.js";

const FILTERS = ["All", "Open", "Upcoming", "Closed"];

const STEPS = [
  "Have a DEMAT account and a bank account that supports the application process.",
  "Keep enough balance in your account before the issue opens.",
  "Apply within the opening and closing dates, within the minimum and maximum units.",
  "Check the allotment result after the issue closes.",
];

export default function IpoCalendar() {
  const [filter, setFilter] = useState("All");

  const count = (s) => ipoOffers.filter((o) => o.status === s).length;
  const rows = [...ipoOffers]
    .filter((o) => filter === "All" || o.status === filter)
    .sort((a, b) => b.opens.localeCompare(a.opens));

  const cards = [
    { label: "OPEN NOW", value: count("Open"), tone: "up" },
    { label: "UPCOMING", value: count("Upcoming"), tone: "blue" },
    { label: "CLOSED", value: count("Closed"), tone: "" },
  ];

  return (
    <>
      <PageTitle
        eyebrow="INVESTMENT CALENDAR"
        title="IPO / FPO"
        subtitle="Open, upcoming and closed public offers in one place."
        badge="SAMPLE DATA"
      />

      <div className="ip-stats">
        {cards.map((c) => (
          <div key={c.label} className="card ip-stat">
            <div className="ip-label">{c.label}</div>
            <div className={`ip-value ${c.tone}`}>{c.value}</div>
          </div>
        ))}
      </div>

      <div className="card ip-bar">
        {FILTERS.map((f) => (
          <button key={f} className={f === filter ? "on" : ""} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="card">No offers in this category.</div>
      ) : (
        <div className="ip-grid">
          {rows.map((o) => (
            <OfferCard key={o.id} offer={o} />
          ))}
        </div>
      )}

      <div className="card">
        <h3>How to apply</h3>
        <ol className="ip-steps">
          {STEPS.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
        <div className="ip-note">
          All offers on this page are sample data. Always check the official notice before applying.
        </div>
      </div>

      <style>{`
        .ip-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
        .ip-stat { padding: 12px; }
        .ip-label { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); }
        .ip-value { font-size: 22px; font-weight: 700; margin-top: 6px; }
        .ip-value.up { color: var(--green); }
        .ip-value.blue { color: #8db4ff; }
        .ip-bar { display: flex; gap: 6px; }
        .ip-bar button {
          background: var(--row); color: var(--muted); border: 1px solid var(--border);
          border-radius: 999px; padding: 6px 16px; font-size: 11px; font-weight: 600;
        }
        .ip-bar button.on { background: var(--accent-soft); color: #a9c7ff; border-color: rgba(79,140,255,.5); }
        .ip-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
        @media (max-width: 900px) { .ip-grid { grid-template-columns: 1fr; } }
        .ip-steps { margin: 8px 0 12px 18px; display: flex; flex-direction: column; gap: 6px; font-size: 11px; color: #b4c0d4; }
        .ip-note { font-size: 10px; color: var(--muted); }
      `}</style>
    </>
  );
}