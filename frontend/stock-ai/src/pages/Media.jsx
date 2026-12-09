
import { useMemo, useState } from "react";
import PageTitle from "../components/common/PageTitle.jsx";
import FeaturedStory from "../components/media/FeaturedStory.jsx";
import ArticleCard from "../components/media/ArticleCard.jsx";
import { mediaArticles, mediaCategories } from "../data/mockData.js";

export default function Media() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mediaArticles.filter(
      (a) =>
        (category === "All" || a.category === category) &&
        (!q || a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q))
    );
  }, [category, query]);

  const showFeatured = category === "All" && !query.trim();
  const featured = mediaArticles.find((a) => a.featured);
  const list = showFeatured ? filtered.filter((a) => a.id !== featured.id) : filtered;

  return (
    <>
      <PageTitle
        eyebrow="MEDIA"
        title="Market media"
        subtitle="News, analysis and IPO notices for NEPSE investors."
        badge="SAMPLE EDITORIAL"
      />

      <div className="card md-bar">
        <div className="md-chips">
          {mediaCategories.map((c) => (
            <button key={c} className={c === category ? "on" : ""} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
        <input
          className="md-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles"
        />
      </div>

      {showFeatured && featured && <FeaturedStory article={featured} />}

      {list.length === 0 ? (
        <div className="card">No articles match your search.</div>
      ) : (
        <div className="md-grid">
          {list.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}

      <style>{`
        .md-bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; }
        .md-chips { display: flex; flex-wrap: wrap; gap: 6px; }
        .md-chips button {
          background: var(--row); color: var(--muted); border: 1px solid var(--border);
          border-radius: 999px; padding: 6px 14px; font-size: 11px; font-weight: 600;
        }
        .md-chips button.on { background: var(--accent-soft); color: #a9c7ff; border-color: rgba(79,140,255,.5); }
        .md-search {
          background: var(--row); color: var(--text); border: 1px solid var(--border);
          border-radius: 6px; padding: 8px 12px; font-size: 11px; outline: 0; min-width: 220px;
        }
        .md-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
        @media (max-width: 1000px) { .md-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .md-grid { grid-template-columns: 1fr; } }
      `}</style>
    </>
  );
}
