export default function PageHeader() {
  return (
    <div className="page-header">
      <div>
        <div className="eyebrow">MARKET INTELLIGENCE</div>
        <h1>Market overview</h1>
        <p>Smart Insights. Better Investment Decisions.</p>
      </div>
      <span className="market-status">● MARKET CLOSED</span>

      <style>{`
        .page-header { display: flex; justify-content: space-between; align-items: flex-start; }
        .eyebrow { font-size: 9px; font-weight: 600; letter-spacing: .08em; color: #8db4ff; }
        .page-header h1 { font-size: 26px; font-weight: 700; margin: 4px 0; }
        .page-header p { color: var(--muted); font-size: 11px; }
        .market-status {
          font-size: 9px; font-weight: 600; padding: 4px 8px; border-radius: 4px;
          background: var(--accent-soft); color: #a9c7ff; border: 1px solid rgba(79,140,255,.3);
        }
      `}</style>
    </div>
  );
}