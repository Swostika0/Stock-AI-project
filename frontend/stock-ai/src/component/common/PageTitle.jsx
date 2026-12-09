export default function PageTitle({ eyebrow, title, subtitle, badge }) {
  return (
    <div className="pt">
      <div>
        {eyebrow && <div className="pt-eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {badge && <span className="pt-badge">{badge}</span>}

      <style>{`
        .pt { display: flex; justify-content: space-between; align-items: flex-start; }
        .pt-eyebrow { font-size: 9px; font-weight: 600; letter-spacing: .08em; color: #8db4ff; }
        .pt h1 { font-size: 26px; font-weight: 700; margin: 4px 0; }
        .pt p { color: var(--muted); font-size: 11px; }
        .pt-badge {
          font-size: 9px; font-weight: 600; padding: 4px 8px; border-radius: 4px;
          background: var(--accent-soft); color: #a9c7ff; border: 1px solid rgba(79,140,255,.3);
        }
      `}</style>
    </div>
  );
}