import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

export default function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumbs" data-section="breadcrumbs">
      <ol className="breadcrumbs__list">
        {items.map((item, i) => (
          <li className="breadcrumbs__item" key={item.label}>
            {item.to ? (
              <Link className="breadcrumbs__link" to={item.to}>
                {item.label}
              </Link>
            ) : (
              <span className="breadcrumbs__current" aria-current="page">
                {item.label}
              </span>
            )}
            {i < items.length - 1 && <Icon name="chevron-right" className="breadcrumbs__icon" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}
