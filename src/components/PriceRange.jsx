// Two range inputs on top of each other. --from and --to are percentages you can use in SCSS:
// .price-range__fill { left: var(--from); right: calc(100% - var(--to)); }
export default function PriceRange({ min, max, value, onChange }) {
  const [from, to] = value;
  const percent = (n) => `${((n - min) / (max - min)) * 100}%`;
  return (
    <div className="price-range" style={{ "--from": percent(from), "--to": percent(to) }}>
      <div className="price-range__track">
        <div className="price-range__fill" />
      </div>
      <input
        className="price-range__input"
        type="range"
        aria-label="Lowest price"
        min={min}
        max={max}
        value={from}
        onChange={(e) => onChange([Math.min(+e.target.value, to - 10), to])}
      />
      <input
        className="price-range__input"
        type="range"
        aria-label="Highest price"
        min={min}
        max={max}
        value={to}
        onChange={(e) => onChange([from, Math.max(+e.target.value, from + 10)])}
      />
      <span className="price-range__value price-range__value--from">${from}</span>
      <span className="price-range__value price-range__value--to">${to}</span>
    </div>
  );
}
