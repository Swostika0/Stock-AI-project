import { Link, useParams } from "react-router-dom";
import { lessons } from "../data/mockData.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

export default function Lesson() {
  const { id } = useParams();
  const [done, setDone] = useLocalStorage("nepse-lessons", []);

  const index = lessons.findIndex((l) => l.id === id);
  const lesson = lessons[index];

  if (!lesson) {
    return (
      <>
        <Link to="/education" className="ls-back">← Back to education</Link>
        <div className="card">This lesson was not found.</div>
        <style>{`.ls-back { color: #8db4ff; font-size: 11px; font-weight: 600; text-decoration: none; }`}</style>
      </>
    );
  }

  const complete = done.includes(lesson.id);
  const next = lessons[index + 1];

  function toggle() {
    setDone((prev) =>
      prev.includes(lesson.id) ? prev.filter((x) => x !== lesson.id) : [...prev, lesson.id]
    );
  }

  return (
    <>
      <Link to="/education" className="ls-back">← Back to education</Link>

      <article className="ls">
        <div className="ls-tags">
          <span>{lesson.category}</span>
          <span className="lvl">{lesson.level}</span>
          <span className="min">{lesson.mins} min read</span>
        </div>
        <h1>{lesson.title}</h1>
        <p className="ls-lead">{lesson.summary}</p>
        {lesson.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}

        <div className="ls-actions">
          <button className={complete ? "ls-done" : "ls-mark"} onClick={toggle}>
            {complete ? "✓ Completed (click to undo)" : "Mark as complete"}
          </button>
          {next && (
            <Link to={`/education/${next.id}`} className="ls-next">
              Next: {next.title} →
            </Link>
          )}
        </div>
      </article>

      <style>{`
        .ls-back { color: #8db4ff; font-size: 11px; font-weight: 600; text-decoration: none; }
        .ls-back:hover { text-decoration: underline; }
        .ls {
          background: var(--panel); border: 1px solid var(--border); border-radius: var(--radius);
          padding: 26px; display: flex; flex-direction: column; gap: 14px; max-width: 820px;
        }
        .ls h1 { font-size: 26px; line-height: 1.25; }
        .ls-lead { font-size: 14px; color: #c8d3e6; font-weight: 500; }
        .ls p { font-size: 13px; line-height: 1.7; color: #b4c0d4; }
        .ls-tags { display: flex; gap: 6px; flex-wrap: wrap; }
        .ls-tags span {
          font-size: 9px; font-weight: 700; letter-spacing: .04em; padding: 3px 8px; border-radius: 4px;
          background: var(--accent-soft); color: #a9c7ff; text-transform: uppercase;
        }
        .ls-tags .lvl { background: rgba(183,139,255,.16); color: #b78bff; }
        .ls-tags .min { background: rgba(255,255,255,.08); color: #b4c0d4; }
        .ls-actions { display: flex; flex-wrap: wrap; gap: 14px; align-items: center; margin-top: 8px; }
        .ls-mark, .ls-done {
          border-radius: 6px; padding: 9px 16px; font-size: 11px; font-weight: 600;
        }
        .ls-mark { background: var(--accent-soft); color: #a9c7ff; border: 1px solid rgba(79,140,255,.4); }
        .ls-done { background: var(--green-bg); color: var(--green); border: 1px solid rgba(47,208,138,.4); }
        .ls-next { color: #8db4ff; font-size: 11px; font-weight: 600; text-decoration: none; }
        .ls-next:hover { text-decoration: underline; }
      `}</style>
    </>
  );
}