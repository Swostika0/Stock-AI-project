import { Link } from "react-router-dom";
import CategoryTag from "./CategoryTag.jsx";

export const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

export default function ArticleCard({ article }) {
  return (
    <Link to={`/media/${article.id}`} className="card ac">
      <CategoryTag category={article.category} />
      <h3>{article.title}</h3>
      <p>{article.summary}</p>
      <div className="ac-meta">
        Sample editorial · {formatDate(article.date)} · {article.readMins} min read
      </div>

      <style>{`
        .ac {
          display: flex; flex-direction: column; gap: 8px;
          text-decoration: none; color: inherit;
          transition: border-color .15s, transform .15s;
        }
        .ac:hover { border-color: rgba(79,140,255,.5); transform: translateY(-2px); }
        .ac h3 { font-size: 14px; line-height: 1.35; margin: 4px 0 0; }
        .ac p { font-size: 11px; color: #a9b6cc; line-height: 1.5; }
        .ac-meta { margin-top: auto; font-size: 9px; color: var(--muted); }
      `}</style>
    </Link>
  );
}
