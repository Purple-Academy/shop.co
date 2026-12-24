// compact: the smaller version in catalog filters
export default function SizePicker({ sizes, active, onSelect, compact }) {
  return (
    <ul className={compact ? "size-picker size-picker--compact" : "size-picker"}>
      {sizes.map((size) => (
        <li className="size-picker__item" key={size}>
          <button
            className={`size-picker__button${size === active ? " size-picker__button--active" : ""}`}
            type="button"
            aria-pressed={size === active}
            onClick={() => onSelect(size)}
          >
            {size}
          </button>
        </li>
      ))}
    </ul>
  );
}
