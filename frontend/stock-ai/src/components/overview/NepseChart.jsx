import { useMemo, useState } from "react";
import { buildSeries, chartRanges, chartTimes } from "../../data/mockData.js";

const W = 640;
const H = 220;
const PAD = { l: 8, r: 44, t: 10, b: 22 };

export default function NepseChart() {
  const [range, setRange] = useState("1D");
  const [hover, setHover] = useState(null);

  const series = useMemo(() => buildSeries(range), [range]);
  const min = Math.min(...series);
  const max = Math.max(...series);
  const innerW = W - PAD.l - PAD.r;
  const innerH = H - PAD.t - PAD.b;

  const pts = series.map((v, i) => [
    PAD.l + (i / (series.length - 1)) * innerW,
    PAD.t + (1 - (v - min) / (max - min || 1)) * innerH,
  ]);

  const line = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${PAD.l},${H - PAD.b} ${line} ${W - PAD.r},${H - PAD.b}`;

  const yTicks = [0, 1 / 3, 2 / 3, 1].map((p) => ({
    y: PAD.t + p * innerH,
    label: Math.round(max - p * (max - min)).toLocaleString(),
  }));

  function onMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const rel = ((e.clientX - rect.left) / rect.width) * W;
    const idx = Math.round(((rel - PAD.l) / innerW) * (series.length - 1));
    if (idx >= 0 && idx < series.length) setHover(idx);
  }

  return (
    <div className="card chart-card">
      <div className="chart-head">
        <div>
          <h3>NEPSE index</h3>
          <div className="sub">2,678.42 pts · Illustrative session · NPT</div>
        </div>
      </div>

      <div className="ranges">
        {chartRanges.map((r) => (
          <button key={r} className={r === range ? "on" : ""} onClick={() => setRange(r)}>
            {r}
          </button>
        ))}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="chart-svg" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4f8cff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#4f8cff" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {yTicks.map((t, i) => (
          <g key={i}>
            <line x1={PAD.l} x2={W - PAD.r} y1={t.y} y2={t.y} stroke="#1a2a44" strokeWidth="1" />
            <text x={W - PAD.r + 6} y={t.y + 3} fill="#7b8aa3" fontSize="9">{t.label}</text>
          </g>
        ))}

        <polygon points={area} fill="url(#areaFill)" />
        <polyline points={line} fill="none" stroke="#6aa0ff" strokeWidth="1.6" />

        {chartTimes.map((t, i) => (
          <text
            key={t}
            x={PAD.l + (i / (chartTimes.length - 1)) * innerW}
            y={H - 6}
            fill="#7b8aa3"
            fontSize="9"
            textAnchor={i === 0 ? "start" : i === chartTimes.length - 1 ? "end" : "middle"}
          >
            {t}
          </text>
        ))}

        {hover !== null && (
          <g>
            <line x1={pts[hover][0]} x2={pts[hover][0]} y1={PAD.t} y2={H - PAD.b} stroke="#4f8cff" strokeDasharray="3 3" />
            <circle cx={pts[hover][0]} cy={pts[hover][1]} r="3.5" fill="#6aa0ff" />
            <text x={Math.min(pts[hover][0] + 8, W - PAD.r - 50)} y={pts[hover][1] - 8} fill="#e8eef9" fontSize="10" fontWeight="600">
              {series[hover].toFixed(2)}
            </text>
          </g>
        )}
      </svg>

      <button className="btn-outline" onClick={() => setHover(Math.floor(series.length / 2))}>
        Inspect data point
      </button>

      <style>{`
        .chart-card { display: flex; flex-direction: column; gap: 8px; }
        .ranges { display: flex; gap: 4px; }
        .ranges button {
          background: var(--row); color: var(--muted); border: 1px solid var(--border);
          border-radius: 4px; padding: 3px 8px; font-size: 9px; font-weight: 600;
        }
        .ranges button.on { background: var(--accent-soft); color: #a9c7ff; border-color: rgba(79,140,255,.4); }
        .chart-svg { width: 100%; height: auto; display: block; }
        .chart-card .btn-outline { align-self: flex-start; }
      `}</style>
    </div>
  );
}