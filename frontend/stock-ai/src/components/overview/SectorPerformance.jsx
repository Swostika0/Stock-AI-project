import { sectors } from "../../data/mockData.js";

export default function SectorPerformance() {
  return (
    <div className="card">
      <h3>Sector performance</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Sector</th>
            <th>1D change</th>
            <th>Market cap</th>
          </tr>
        </thead>
        <tbody>
          {sectors.map((s) => (
            <tr key={s.name}>
              <td className="link">{s.name}</td>
              <td className={s.up ? "up" : "down"}>{s.change}</td>
              <td>{s.cap}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button className="btn-outline" style={{ marginTop: 8 }}>
        All sectors →
      </button>
    </div>
  );
}