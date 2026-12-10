
import { useMemo, useState } from "react";

const W = 1100;
const H = 300;
const PAD = { l: 10, r: 52, t: 14, b: 26 };

export default function PredictionChart({ history = [], forecast = [] }) {
  const [hover, setHover] = useState(null);

  const all = useMemo(
    () => [
      ...history.map((h) => ({
        date: h.date,
        actual: h.actual,
        predicted: null,
      })),
      ...forecast.map((f) => ({
        date: f.date,
        actual: null,
        predicted: f.predicted,
      })),
    ],
    [history, forecast]
  );

  if (all.length < 2) {
    return (
      <div className="card">
        <h3>Actual vs predicted price</h3>
        <p style={{ color: "var(--muted)", fontSize: 12 }}>
          Historical and forecast data will appear here.
        </p>
      </div>
    );
  }

  const values = all
    .flatMap((p) => [p.actual, p.predicted])
    .filter((v) => v != null && Number.isFinite(v));

  const min = Math.min(...values);
  const max = Math.max(...values);

  const innerW = W - PAD.l - PAD.r;
  const innerH = H - PAD.t - PAD.b;

  const x = (i) =>
    PAD.l + (i / (all.length - 1)) * innerW;

  const y = (v) =>
    PAD.t + (1 - (v - min) / (max - min || 1)) * innerH;

  const actualPts = history
    .map((h, i) => `${x(i).toFixed(1)},${y(h.actual).toFixed(1)}`)
    .join(" ");

  const forecastPoints = forecast.map((f, i) => ({
    x: x(history.length + i),
    y: y(f.predicted),
  }));

  const lastHistory = history[history.length - 1];

  const predictionPts = [
    `${x(history.length - 1)},${y(lastHistory.actual)}`,
    ...forecastPoints.map((p) => `${p.x},${p.y}`),
  ].join(" ");

  const yTicks = [0, 1 / 3, 2 / 3, 1].map((p) => ({
    y: PAD.t + p * innerH,
    label: Math.round(max - p * (max - min)).toLocaleString(),
  }));

  const xTicks = [0, 1, 2, 3, 4].map((k) => {
    const i = Math.round((k * (all.length - 1)) / 4);
    return {
      x: x(i),
      label: all[i].date.slice(5),
    };
  });

  function onMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const rel = ((e.clientX - rect.left) / rect.width) * W;
    const idx = Math.round(
      ((rel - PAD.l) / innerW) * (all.length - 1)
    );

    if (idx >= 0 && idx < all.length) {
      setHover(idx);
    }
  }

  const hp = hover !== null ? all[hover] : null;

  return (
    <div className="card">
      <h3>Actual vs predicted price</h3>

      <div className="legend">
        <span><i className="l-actual" /> Actual</span>
        <span><i className="l-pred" /> Predicted</span>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="pc-svg"
        onMouseMove={onMove}
        onMouseLeave={() => setHover(null)}
      >
        {yTicks.map((t, i) => (
          <g key={i}>
            <line
              x1={PAD.l}
              x2={W - PAD.r}
              y1={t.y}
              y2={t.y}
              stroke="#1a2a44"
            />
            <text
              x={W - PAD.r + 6}
              y={t.y + 3}
              fill="#7b8aa3"
              fontSize="9"
            >
              {t.label}
            </text>
          </g>
        ))}

        {xTicks.map((t, i) => (
          <text
            key={i}
            x={t.x}
            y={H - 8}
            fill="#7b8aa3"
            fontSize="9"
            textAnchor={
              i === 0 ? "start" :
              i === xTicks.length - 1 ? "end" :
              "middle"
            }
          >
            {t.label}
          </text>
        ))}

        <line
          x1={x(history.length - 1)}
          x2={x(history.length - 1)}
          y1={PAD.t}
          y2={H - PAD.b}
          stroke="#7b8aa3"
          strokeDasharray="4 4"
        />

        <text
          x={x(history.length - 1) + 6}
          y={PAD.t + 10}
          fill="#7b8aa3"
          fontSize="9"
        >
          Forecast →
        </text>

        <polyline
          points={actualPts}
          fill="none"
          stroke="#6aa0ff"
          strokeWidth="1.8"
        />

        <polyline
          points={predictionPts}
          fill="none"
          stroke="#2fd08a"
          strokeWidth="1.8"
          strokeDasharray="5 3"
        />

        {hp && (
          <g>
            <line
              x1={x(hover)}
              x2={x(hover)}
              y1={PAD.t}
              y2={H - PAD.b}
              stroke="#4f8cff"
              strokeDasharray="3 3"
            />

            <text
              x={PAD.l + 6}
              y={PAD.t + 10}
              fill="#e8eef9"
              fontSize="10"
              fontWeight="600"
            >
              {hp.date}
              {hp.actual != null
                ? ` · Actual ${hp.actual.toFixed(2)}`
                : ` · Predicted ${hp.predicted.toFixed(2)}`}
            </text>
          </g>
        )}
      </svg>

      <style>{`
        .legend {
          display: flex;
          gap: 16px;
          font-size: 10px;
          color: var(--muted);
          margin: 4px 0 8px;
        }
        .legend i {
          display: inline-block;
          width: 14px;
          height: 3px;
          margin-right: 6px;
          vertical-align: middle;
          border-radius: 2px;
        }
        .l-actual { background: #6aa0ff; }
        .l-pred { background: #2fd08a; }
        .pc-svg { width: 100%; height: auto; display: block; }
      `}</style>
    </div>
  );
}
