import Icon from "./Icon.jsx";

export default function Rating({ value, showValue = true }) {
  return (
    <div className="rating" role="img" aria-label={`${value} out of 5`}>
      <span className="rating__stars">
        {Array.from({ length: Math.floor(value) }, (_, i) => (
          <Icon key={i} name="star" className="rating__star" />
        ))}
        {value % 1 > 0 && <Icon name="star-half" className="rating__star" />}
      </span>
      {showValue && (
        <span className="rating__value">
          {value.toFixed(1).replace(".0", "")}/<span className="rating__max">5</span>
        </span>
      )}
    </div>
  );
}
