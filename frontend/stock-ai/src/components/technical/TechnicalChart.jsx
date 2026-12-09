import { useState } from "react";

const W = 1100;
const H = 364;
const PAD = { l: 10, r: 52 };
const P_TOP = 12;
const P_H = 204;
const R_TOP = 248;
const R_H = 84;

export default function TechnicalChart({ dates, close, sma20, sma50, rsi }) {
  const [hover, setHover] = useState(null);

  const n = close.length;
  const innerW = W - PAD.l - PAD.r;
  const x = (i) => PAD.l + (i / (n - 1)) * innerW;

  const pv = [...close, ...sma20, ...sma50].filter((v) => v !== null);
  const pmin = Math.min(...pv);
  const pmax = Math.max(...pv);
  const py = (v) => P_TOP + (1 - (v - pmin) / (pmax - pmin || 1)) * P_H;
  const ry = (v) => R_TOP + (1 - v / 100) * R_H;

  const pts = (arr, f) =>
    arr
      .map((v, i) => (v === null ? null : `${x(i).toFixed(1)},${f(v).toFixed(1)}`))
      .filter(Boolean)
      .join(" ");

  const yTicks = [0, 1 / 3, 2 / 3, 1].map((p) => ({
    y: P_TOP + p * P_H,
    label: Math.round(pmax - p * (pmax - pmin)).toLocaleString(),
  }));

  const xTicks = [0, 1, 2, 3, 4].map((k) => {
    const i = Math.round((k * (n - 1)) / 4);
    return { x: x(i), label: dates[i].slice(5) };
  });

  function onMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const rel = ((e.clientX - rect.left) / rect.width) * W;
    const idx = Math.round(((rel - PAD.l) / innerW) * (n - 1));
    if (idx >= 0 && idx < n) setHover(idx);
  }

  const fmt = (v) => (v === null || v === undefined ? "–" : v.toFixed(2));

  return (
    <div className="card">
      <h3>Price, moving averages and RSI</h3>
      <div className="tc-legend">
        <span><i className="t-close" /> Close</span>
        <span><i className="t-sma20" /> SMA 20</span>
        <span><i className="t-sma50" /> SMA 50</span>
        <span><i className="t-rsi" /> RSI (14)</span>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="tc-svg"
        onMouseMove={onMove}
        onMouseLeave={() => setHover(null)}
      >
        {/* price panel */}
        {yTicks.map((t, i) => (
          <g key={i}>
            <line x1={PAD.l} x2={W - PAD.r} y1={t.y} y2={t.y} stroke="#1a2a44" />
            <text x={W - PAD.r + 6} y={t.y + 3} fill="#7b8aa3" fontSize="9">{t.label}</text>
          </g>
        ))}
        <polyline points={pts(sma50, py)} fill="none" stroke="#f5b942" strokeWidth="1.4" />
        <polyline points={pts(sma20, py)} fill="none" stroke="#2fd08a" strokeWidth="1.4" />
        <polyline points={pts(close, py)} fill="none" stroke="#6aa0ff" strokeWidth="1.8" />

        {/* RSI panel */}
        <rect x={PAD.l} y={R_TOP} width={innerW} height={R_H} fill="none" stroke="#1a2a44" />
        <line x1={PAD.l} x2={W - PAD.r} y1={ry(70)} y2={ry(70)} stroke="#f26b72" strokeDasharray="4 4" opacity="0.7" />
        <line x1={PAD.l} x2={W - PAD.r} y1={ry(30)} y2={ry(30)} stroke="#2fd08a" strokeDasharray="4 4" opacity="0.7" />
        <text x={W - PAD.r + 6} y={ry(70) + 3} fill="#7b8aa3" fontSize="9">70</text>
        <text x={W - PAD.r + 6} y={ry(30) + 3} fill="#7b8aa3" fontSize="9">30</text>
        <polyline points={pts(rsi, ry)} fill="none" stroke="#b78bff" strokeWidth="1.5" />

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

        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={P_TOP} y2={R_TOP + R_H} stroke="#4f8cff" strokeDasharray="3 3" />
            <circle cx={x(hover)} cy={py(close[hover])} r="3.5" fill="#6aa0ff" />
            <text x={PAD.l + 6} y={P_TOP + 10} fill="#e8eef9" fontSize="10" fontWeight="600">
              {dates[hover]} · Close {fmt(close[hover])} · SMA20 {fmt(sma20[hover])} · SMA50 {fmt(sma50[hover])} · RSI {fmt(rsi[hover])}
            </text>
          </g>
        )}
      </svg>

      <style>{`
        .tc-legend { display: flex; gap: 16px; font-size: 10px; color: var(--muted); margin: 4px 0 8px; }
        .tc-legend i { display: inline-block; width: 14px; height: 3px; margin-right: 6px; vertical-align: middle; border-radius: 2px; }
        .t-close { background: #6aa0ff; }
        .t-sma20 { background: #2fd08a; }
        .t-sma50 { background: #f5b942; }
        .t-rsi { background: #b78bff; }
        .tc-svg { width: 100%; height: auto; display: block; }
      `}</style>
    </div>
  );
}