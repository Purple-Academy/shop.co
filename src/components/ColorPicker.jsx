import Icon from "./Icon.jsx";

// The color comes from mock data as --color. In SCSS: background-color: var(--color);
export default function ColorPicker({ colors, active, onSelect }) {
  return (
    <ul className="color-picker">
      {colors.map((color) => (
        <li className="color-picker__item" key={color.name}>
          <button
            className={`color-picker__button${color.name === active ? " color-picker__button--active" : ""}`}
            type="button"
            aria-label={color.name}
            aria-pressed={color.name === active}
            style={{ "--color": color.value }}
            onClick={() => onSelect(color.name)}
          >
            {color.name === active && <Icon name="check" className="color-picker__icon" />}
          </button>
        </li>
      ))}
    </ul>
  );
}
