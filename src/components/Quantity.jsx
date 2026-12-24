import Icon from "./Icon.jsx";

// size: default (product page) | small (cart)
export default function Quantity({ value, onChange, size }) {
  return (
    <div className={size ? `quantity quantity--${size}` : "quantity"}>
      <button
        className="quantity__button"
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <Icon name="minus" className="quantity__icon" />
      </button>
      <span className="quantity__value">{value}</span>
      <button
        className="quantity__button"
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
      >
        <Icon name="plus" className="quantity__icon" />
      </button>
    </div>
  );
}
