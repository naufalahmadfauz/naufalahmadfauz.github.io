type FiltersProps = {
  label: "photos" | "projects";
  items: { category: string }[];
  selected: string;
  onSelect: (category: string) => void;
};

export function Filters({ label, items, selected, onSelect }: FiltersProps) {
  const counts = new Map([["All", items.length]]);
  for (const { category } of items) {
    counts.set(category, (counts.get(category) ?? 0) + 1);
  }
  return (
    <div
      className="filters"
      role="group"
      aria-label={`Filter ${label}`}
      style={label === "photos" ? { justifyContent: "flex-end", marginTop: 12 } : undefined}
    >
      {Array.from(counts, ([category, count]) => (
        <button
          key={category}
          type="button"
          className="filter"
          aria-pressed={selected === category}
          onClick={() => onSelect(category)}
        >
          {category}
          <small>{count}</small>
        </button>
      ))}
    </div>
  );
}
