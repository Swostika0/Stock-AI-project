import { heatmap } from "../../data/mockData.js";

export default function Heatmap() {
  return (
    <div className="card">
      <h3>Market heatmap</h3>
      <div className="sub">The area approximates market cap · color shows daily return</div>

      <div className="heat-grid">
        {heatmap.map((h) => (
          <div key={h.symbol} className={`heat-cell ${h.up ? "g" : "r"}`} style={{ gridArea: h.area }}>
            <strong>{h.symbol}</strong>
            <span>{h.change}</span>
          </div>
        ))}
      </div>

      <button className="btn-outline" style={{ marginTop: 10 }}>
        Explore heatmap →
      </button>

      <style>{`
        .heat-grid {
          display: grid; gap: 4px; height: 190px;
          grid-template-rows: 1fr 1fr;
          grid-template-areas:
            "a a b c"
            "d e e f";
          grid-template-columns: 1fr 1fr 0.8fr 1fr;
        }
        .heat-cell {
          border-radius: 5px; padding: 8px; display: flex; flex-direction: column; gap: 2px;
          font-size: 10px;
        }
        .heat-cell strong { font-size: 12px; }
        .heat-cell.g { background: var(--green-bg); border: 1px solid rgba(47,208,138,.25); }
        .heat-cell.r { background: var(--red-bg); border: 1px solid rgba(242,107,114,.25); }
      `}</style>
    </div>
  );
}