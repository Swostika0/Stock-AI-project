
export default function ForecastTable({ forecast, lastClose }) {
  return (
    <div className="card">
      <h3>Forecast for the next {forecast.length} trading days</h3>

      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Predicted Close (NPR)</th>
            <th>Change vs Last Close</th>
          </tr>
        </thead>

        <tbody>
          {forecast.map((f) => {
            const change = lastClose
              ? ((f.predicted - lastClose) / lastClose) * 100
              : 0;

            return (
              <tr key={f.date}>
                <td>{f.date}</td>

                <td>{f.predicted.toFixed(2)}</td>

                <td className={change >= 0 ? "up" : "down"}>
                  {change >= 0 ? "+" : "−"}
                  {Math.abs(change).toFixed(2)}%
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
