
import { useEffect, useMemo, useState } from "react";
import PageTitle from "../components/common/PageTitle.jsx";
import SignalSummary from "../components/signals/SignalSummary.jsx";
import SignalsTable from "../components/signals/SignalsTable.jsx";
import { getSignals } from "../services/api.js";

const FILTERS = ["ALL", "BUY", "HOLD", "SELL"];

export default function Signals() {
  const [filter, setFilter] = useState("ALL");
  const [all, setAll] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchSignals() {
      try {
        setLoading(true);
        setError("");

        const data = await getSignals();
        setAll(data.signals || []);
      } catch (err) {
        setError(err.message || "Failed to load trading signals.");
      } finally {
        setLoading(false);
      }
    }

    fetchSignals();
  }, []);

  const rows = useMemo(() => {
    const sorted = [...all].sort(
      (a, b) => b.confidence - a.confidence
    );

    return filter === "ALL"
      ? sorted
      : sorted.filter((row) => row.signal === filter);
  }, [all, filter]);

  return (
    <>
      <PageTitle
        eyebrow="SIGNALS"
        title="Trading signals"
        subtitle="Model-generated Buy, Hold and Sell signals, ranked by confidence."
        badge="LIVE MODEL OUTPUT"
      />

      {loading ? (
        <div className="card sg-status">
          Loading trading signals...
        </div>
      ) : error ? (
        <div className="card sg-status sg-error">
          {error}
        </div>
      ) : (
        <>
          <SignalSummary rows={all} />

          <div className="card sg-bar">
            <span className="sg-title">Show</span>

            <div className="sg-seg">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  className={f === filter ? "on" : ""}
                  onClick={() => setFilter(f)}
                >
                  {f === "ALL"
                    ? "All"
                    : f[0] + f.slice(1).toLowerCase()}
                </button>
              ))}
            </div>
          </div>

          <h3 className="sg-heading">
            Signals for the next 5 trading days
          </h3>

          {rows.length > 0 ? (
            <SignalsTable rows={rows} />
          ) : (
            <div className="card sg-status">
              No signals available for this filter.
            </div>
          )}

          <div className="card sg-note">
            Signals are model estimates generated from historical stock
            data. Confidence represents model agreement, not a guaranteed
            probability of success. They are not investment advice.
          </div>
        </>
      )}

      <style>{`
        .sg-bar {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .sg-title {
          font-size: 9px;
          font-weight: 600;
          letter-spacing: .06em;
          color: var(--muted);
          text-transform: uppercase;
        }

        .sg-seg {
          display: flex;
          gap: 4px;
        }

        .sg-seg button {
          background: var(--row);
          color: var(--muted);
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 7px 14px;
          font-size: 11px;
          font-weight: 600;
        }

        .sg-seg button.on {
          background: var(--accent-soft);
          color: #a9c7ff;
          border-color: rgba(79,140,255,.5);
        }

        .sg-note {
          color: var(--muted);
          font-size: 10px;
        }

        .sg-status {
          padding: 24px;
          color: var(--muted);
          font-size: 13px;
        }

        .sg-error {
          color: #ef7777;
        }

        .sg-heading {
          font-size: 14px;
          margin: 20px 0 12px;
        }
      `}</style>
    </>
  );
}
