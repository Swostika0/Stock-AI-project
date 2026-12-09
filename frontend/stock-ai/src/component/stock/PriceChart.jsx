import { useState } from "react";

const W = 1100;
const H = 280;
const PAD = { l: 10, r: 52, t: 14, b: 26 };

export default function PriceChart({ series, options, days, onDays }) {
  const [hover, setHover] = useState(null);

  const values = series.map((s) => s.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const innerW = W - PAD.l - PAD.r;
  const innerH = H - PAD.t - PAD.b;

  const x = (i) => PAD.l + (i / (series.length - 1)) * innerW;
  const y = (v) => PAD.t + (1 - (v - min) / (max - min || 1)) * innerH;

  const line = series.map((s, i) => `${x(i).toFixed(1)},${y(s.value).toFixed(1)}`).join(" ");
  const area = `${PAD.l},${H - PAD.b} ${line} ${W - PAD.r},${H - PAD.b}`;

  const yTicks = [0, 1 / 3, 2 / 3, 1].map((p) => ({
    y: PAD.t + p * innerH,
    label: Math.round(max - p * (max - min)).toLocaleString(),
  }));

  const xTicks = [0, 1, 2, 3, 4].map((k) => {
    const i = Math.round((k * (series.length - 1)) / 4);
    return { x: x(i), label: series[i].date.slice(5) };
  });

  function onMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const rel = ((e.clientX - rect.left) / rect.width) * W;
    const idx = Math.round(((rel - PAD.l) / innerW) * (series.length - 1));
    if (idx >= 0 && idx < series.length) setHover(idx);
  }

  return (
    <div className="card">
      <div className="pc-head">
        <h3>Price history</h3>
        <div className="pc-ranges">
          {options.map((d) => (
            <button key={d} className={d === days ? "on" : ""} onClick={() => onDays(d)}>
              {d}D
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="pc-svg"
        onMouseMove={onMove}
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id="stockFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4f8cff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#4f8cff" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {yTicks.map((t, i) => (
          <g key={i}>
            <line x1={PAD.l} x2={W - PAD.r} y1={t.y} y2={t.y} stroke="#1a2a44" />
            <text x={W - PAD.r + 6} y={t.y + 3} fill="#7b8aa3" fontSize="9">{t.label}</text>
          </g>
        ))}

        {xTicks.map((t, i) => (
          <text
            key={i}
            x={t.x}
            y={H - 8}
            fill="#7b8aa3"
            fontSize="9"
            textAnchor={i === 0 ? "start" : i === xTicks.length - 1 ? "end" : "middle"}
          >
            {t.label}
          </text>
        ))}

        <polygon points={area} fill="url(#stockFill)" />
        <polyline points={line} fill="none" stroke="#6aa0ff" strokeWidth="1.8" />

        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={PAD.t} y2={H - PAD.b} stroke="#4f8cff" strokeDasharray="3 3" />
            <circle cx={x(hover)} cy={y(series[hover].value)} r="3.5" fill="#6aa0ff" />
            <text x={PAD.l + 6} y={PAD.t + 10} fill="#e8eef9" fontSize="10" fontWeight="600">
              {series[hover].date} · NPR {series[hover].value.toFixed(2)}
            </text>
          </g>
        )}
      </svg>

      <style>{`
        .pc-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
        .pc-head h3 { margin: 0; }
        .pc-ranges { display: flex; gap: 4px; }
        .pc-ranges button {
          background: var(--row); color: var(--muted); border: 1px solid var(--border);
          border-radius: 4px; padding: 3px 8px; font-size: 9px; font-weight: 600;
        }
        .pc-ranges button.on { background: var(--accent-soft); color: #a9c7ff; border-color: rgba(79,140,255,.4); }
        .pc-svg { width: 100%; height: auto; display: block; }
      `}</style>
    </div>
  );
}