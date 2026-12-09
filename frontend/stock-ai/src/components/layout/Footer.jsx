export default function Footer() {
  return (
    <footer className="footer">
      <strong>NEPSE PRO</strong>
      <span>Illustrative data · Not investment advice · NPR</span>

      <style>{`
        .footer {
          display: flex; justify-content: space-between; align-items: center;
          padding: 12px 20px; background: var(--panel); border-top: 1px solid var(--border);
          font-size: 10px; color: var(--muted);
        }
        .footer strong { color: var(--text); }
      `}</style>
    </footer>
  );
}