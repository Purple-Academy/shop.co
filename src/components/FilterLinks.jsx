import Icon from "./Icon.jsx";

export default function FilterLinks({ items, active, onSelect }) {
  return (
    <ul className="filter-links">
      {items.map((item) => (
        <li className="filter-links__item" key={item}>
          <button
            className={`filter-links__button${item === active ? " filter-links__button--active" : ""}`}
            type="button"
            aria-pressed={item === active}
            onClick={() => onSelect(item)}
          >
            {item}
            <Icon name="chevron-right" className="filter-links__icon" />
          </button>
        </li>
      ))}
    </ul>
  );
}
