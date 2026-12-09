import { Link } from "react-router-dom";
import CategoryTag from "./CategoryTag.jsx";
import { formatDate } from "./ArticleCard.jsx";

export default function FeaturedStory({ article }) {
  return (
    <Link to={`/media/${article.id}`} className="fs">
      <div className="fs-top">
        <CategoryTag category={article.category} />
        <span className="fs-flag">FEATURED</span>
      </div>
      <h2>{article.title}</h2>
      <p>{article.summary}</p>
      <div className="fs-meta">
        Sample editorial · {formatDate(article.date)} · {article.readMins} min read
      </div>
      <span className="fs-cta">Read story →</span>

      <style>{`
        .fs {
          display: flex; flex-direction: column; gap: 10px;
          text-decoration: none; color: inherit; padding: 22px;
          border-radius: var(--radius); border: 1px solid var(--border);
          background: linear-gradient(135deg, #12264a 0%, #0e1828 60%);
          transition: border-color .15s;
        }
        .fs:hover { border-color: rgba(79,140,255,.6); }
        .fs-top { display: flex; align-items: center; gap: 10px; }
        .fs-flag { font-size: 9px; font-weight: 700; letter-spacing: .08em; color: var(--muted); }
        .fs h2 { font-size: 24px; line-height: 1.25; max-width: 720px; }
        .fs p { font-size: 12px; color: #b4c0d4; max-width: 640px; line-height: 1.55; }
        .fs-meta { font-size: 10px; color: var(--muted); }
        .fs-cta { font-size: 11px; font-weight: 600; color: #8db4ff; }
      `}</style>
    </Link>
  );
}