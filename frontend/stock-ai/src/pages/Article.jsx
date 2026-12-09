import { Link, useParams } from "react-router-dom";
import CategoryTag from "../components/media/CategoryTag.jsx";
import ArticleCard, { formatDate } from "../components/media/ArticleCard.jsx";
import { mediaArticles } from "../data/mockData.js";

export default function Article() {
  const { id } = useParams();
  const article = mediaArticles.find((a) => String(a.id) === id);

  if (!article) {
    return (
      <>
        <Link to="/media" className="ar-back">← Back to media</Link>
        <div className="card">This article was not found.</div>
        <style>{`.ar-back { color: #8db4ff; font-size: 11px; font-weight: 600; text-decoration: none; }`}</style>
      </>
    );
  }

  const related = mediaArticles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 2);

  return (
    <>
      <Link to="/media" className="ar-back">← Back to media</Link>

      <article className="ar">
        <CategoryTag category={article.category} />
        <h1>{article.title}</h1>
        <div className="ar-meta">
          Sample editorial · {formatDate(article.date)} · {article.readMins} min read
        </div>
        <p className="ar-lead">{article.summary}</p>
        {article.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </article>

      {related.length > 0 && (
        <>
          <h3 className="ar-rel">More in {article.category}</h3>
          <div className="ar-grid">
            {related.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </>
      )}

      <style>{`
        .ar-back { color: #8db4ff; font-size: 11px; font-weight: 600; text-decoration: none; }
        .ar-back:hover { text-decoration: underline; }
        .ar {
          background: var(--panel); border: 1px solid var(--border); border-radius: var(--radius);
          padding: 26px; display: flex; flex-direction: column; gap: 14px; max-width: 820px;
        }
        .ar h1 { font-size: 28px; line-height: 1.25; }
        .ar-meta { font-size: 10px; color: var(--muted); }
        .ar-lead { font-size: 14px; color: #c8d3e6; font-weight: 500; }
        .ar p { font-size: 13px; line-height: 1.7; color: #b4c0d4; }
        .ar-rel { margin-top: 6px; }
        .ar-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; max-width: 820px; }
        @media (max-width: 640px) { .ar-grid { grid-template-columns: 1fr; } }
      `}</style>
    </>
  );
}