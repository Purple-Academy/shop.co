import { useState } from "react";
import Icon from "./Icon.jsx";

// Visual only: the mock catalog has one page of products.
export default function Pagination({ pages }) {
  const [active, setActive] = useState(1);
  const last = pages.at(-1);
  return (
    <nav className="pagination" aria-label="Pages" data-section="pagination">
      <button
        className="pagination__arrow"
        type="button"
        onClick={() => setActive(Math.max(1, active - 1))}
      >
        <Icon name="arrow-left" className="pagination__icon" />
        <span className="pagination__label">Previous</span>
      </button>
      <ul className="pagination__list">
        {pages.map((page, i) => (
          <li className="pagination__item" key={i}>
            {page === "..." ? (
              <span className="pagination__dots">...</span>
            ) : (
              <button
                className={`pagination__page${page === active ? " pagination__page--active" : ""}`}
                type="button"
                onClick={() => setActive(page)}
              >
                {page}
              </button>
            )}
          </li>
        ))}
      </ul>
      <button
        className="pagination__arrow"
        type="button"
        onClick={() => setActive(Math.min(last, active + 1))}
      >
        <span className="pagination__label">Next</span>
        <Icon name="arrow-right" className="pagination__icon" />
      </button>
    </nav>
  );
}
