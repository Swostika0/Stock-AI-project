import { gainersLosers } from "../../data/mockData.js";

export default function GainersLosers() {
  return (
    <div className="card">
      <h3>Gainers and losers</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Change</th>
          </tr>
        </thead>
        <tbody>
          {gainersLosers.map((r) => (
            <tr key={r.symbol}>
              <td>{r.symbol}</td>
              <td className={r.up ? "up" : "down"}>{r.change}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button className="btn-outline" style={{ marginTop: 8 }}>
        Open stock screener →
      </button>
    </div>
  );
}