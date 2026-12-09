import { news } from "../../data/mockData.js";

export default function LatestNews() {
  return (
    <div className="card">
      <h3>Latest market news</h3>
      <div className="list">
        {news.map((n) => (
          <div key={n.title} className="list-item">
            <a href="#" className="list-title">{n.title}</a>
            <div className="sub">{n.meta}</div>
          </div>
        ))}
      </div>

      <style>{`
        .list { display: flex; flex-direction: column; gap: 10px; margin-top: 8px; }
        .list-title { color: var(--text); font-weight: 600; font-size: 11px; text-decoration: none; }
        .list-item .sub { margin: 2px 0 0; }
      `}</style>
    </div>
  );
}