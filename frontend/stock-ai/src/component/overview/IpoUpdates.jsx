import { ipos } from "../../data/mockData.js";

export default function IpoUpdates() {
  return (
    <div className="card">
      <h3>IPO / FPO updates</h3>
      <div className="ipo-list">
        {ipos.map((i) => (
          <div key={i.title} className="ipo-item">
            <a href="#" className="link">{i.title}</a>
            <div className="sub">{i.meta}</div>
          </div>
        ))}
      </div>

      <style>{`
        .ipo-list { display: flex; flex-direction: column; gap: 10px; margin-top: 8px; }
        .ipo-item .link { font-size: 11px; text-decoration: none; }
        .ipo-item .sub { margin: 2px 0 0; }
      `}</style>
    </div>
  );
}