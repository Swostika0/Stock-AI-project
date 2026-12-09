import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageTitle from "../components/common/PageTitle.jsx";
import { glossary, lessonCategories, lessons } from "../data/mockData.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

export default function Education() {
  const [done] = useLocalStorage("nepse-lessons", []);
  const [category, setCategory] = useState("All");
  const [term, setTerm] = useState("");

  const shown = lessons.filter((l) => category === "All" || l.category === category);
  const pct = Math.round((done.length / lessons.length) * 100);

  const terms = useMemo(() => {
    const q = term.trim().toLowerCase();
    return glossary.filter(
      (g) => !q || g.term.toLowerCase().includes(q) || g.meaning.toLowerCase().includes(q)
    );
  }, [term]);

  return (
    <>
      <PageTitle
        eyebrow="LEARN"
        title="Education"
        subtitle="Short lessons and a glossary to help you understand the market."
        badge="SAMPLE CONTENT"
      />

      <div className="card ed-progress">
        <div className="ed-ptop">
          <h3>Your progress</h3>
          <span>{done.length} of {lessons.length} lessons complete</span>
        </div>
        <div className="ed-pbar"><span style={{ width: `${pct}%` }} /></div>
      </div>

      <div className="card ed-chips">
        {lessonCategories.map((c) => (
          <button key={c} className={c === category ? "on" : ""} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="ed-grid">
        {shown.map((l) => {
          const complete = done.includes(l.id);
          return (
            <Link key={l.id} to={`/education/${l.id}`} className="card ed-card">
              <div className="ed-tags">
                <span className="ed-tag">{l.category}</span>
                <span className="ed-tag lvl">{l.level}</span>
                {complete && <span className="ed-tag ok">✓ Complete</span>}
              </div>
              <h3>{l.title}</h3>
              <p>{l.summary}</p>
              <div className="ed-meta">{l.mins} min read</div>
            </Link>
          );
        })}
      </div>

      <div className="card">
        <div className="ed-gtop">
          <h3>Glossary</h3>
          <input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search a term" />
        </div>
        {terms.length === 0 ? (
          <div className="sub">No term matches your search.</div>
        ) : (
          <div className="ed-gloss">
            {terms.map((g) => (
              <div key={g.term} className="ed-term">
                <strong>{g.term}</strong>
                <span>{g.meaning}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .ed-ptop { display: flex; justify-content: space-between; align-items: center; }
        .ed-ptop h3 { margin: 0; }
        .ed-ptop span { font-size: 10px; color: var(--muted); }
        .ed-pbar { height: 6px; border-radius: 3px; background: var(--row); margin-top: 10px; overflow: hidden; }
        .ed-pbar span { display: block; height: 100%; background: var(--green); transition: width .3s; }
        .ed-chips { display: flex; flex-wrap: wrap; gap: 6px; }
        .ed-chips button {
          background: var(--row); color: var(--muted); border: 1px solid var(--border);
          border-radius: 999px; padding: 6px 14px; font-size: 11px; font-weight: 600;
        }
        .ed-chips button.on { background: var(--accent-soft); color: #a9c7ff; border-color: rgba(79,140,255,.5); }
        .ed-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
        .ed-card {
          display: flex; flex-direction: column; gap: 8px; text-decoration: none; color: inherit;
          transition: border-color .15s, transform .15s;
        }
        .ed-card:hover { border-color: rgba(79,140,255,.5); transform: translateY(-2px); }
        .ed-card h3 { font-size: 14px; line-height: 1.35; margin: 4px 0 0; }
        .ed-card p { font-size: 11px; color: #a9b6cc; line-height: 1.5; }
        .ed-meta { margin-top: auto; font-size: 9px; color: var(--muted); }
        .ed-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .ed-tag {
          font-size: 9px; font-weight: 700; letter-spacing: .04em; padding: 3px 8px; border-radius: 4px;
          background: var(--accent-soft); color: #a9c7ff; text-transform: uppercase;
        }
        .ed-tag.lvl { background: rgba(183,139,255,.16); color: #b78bff; }
        .ed-tag.ok { background: var(--green-bg); color: var(--green); }
        .ed-gtop { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; gap: 12px; }
        .ed-gtop h3 { margin: 0; }
        .ed-gtop input {
          background: var(--row); color: var(--text); border: 1px solid var(--border);
          border-radius: 6px; padding: 7px 12px; font-size: 11px; outline: 0; min-width: 200px;
        }
        .ed-gloss { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
        .ed-term {
          background: var(--row); border: 1px solid var(--border); border-radius: 6px;
          padding: 10px; display: flex; flex-direction: column; gap: 3px;
        }
        .ed-term strong { font-size: 12px; }
        .ed-term span { font-size: 10px; color: #a9b6cc; line-height: 1.5; }
        @media (max-width: 1000px) { .ed-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .ed-grid, .ed-gloss { grid-template-columns: 1fr; } }
      `}</style>
    </>
  );
}