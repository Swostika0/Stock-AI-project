const COLORS = {
  "Market update": ["rgba(79,140,255,.16)", "#8db4ff"],
  Analysis: ["rgba(183,139,255,.16)", "#b78bff"],
  "Company news": ["rgba(47,208,138,.16)", "#2fd08a"],
  "IPO & FPO": ["rgba(245,185,66,.16)", "#f5b942"],
};

export default function CategoryTag({ category }) {
  const [bg, fg] = COLORS[category] || ["rgba(255,255,255,.08)", "#e8eef9"];
  return (
    <span
      style={{
        display: "inline-block",
        background: bg,
        color: fg,
        fontSize: 9,
        fontWeight: 700,
        letterSpacing: ".05em",
        textTransform: "uppercase",
        padding: "3px 8px",
        borderRadius: 4,
      }}
    >
      {category}
    </span>
  );
}