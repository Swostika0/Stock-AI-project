import { trending } from "../../data/mockData.js";

export default function TrendingStocks() {
  return (
    <div className="card">
      <h3>Trending stocks</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Price (NPR)</th>
            <th>Change</th>
            <th>Volume</th>
          </tr>
        </thead>
        <tbody>
          {trending.map((s) => (
            <tr key={s.symbol}>
              <td className="link">{s.symbol}</td>
              <td>{s.price}</td>
              <td className={s.up ? "up" : "down"}>{s.change}</td>
              <td>{s.volume}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}