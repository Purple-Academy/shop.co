import { useState } from "react";
import Icon from "./Icon.jsx";

export default function FilterGroup({ title, name, children }) {
  const [open, setOpen] = useState(true);
  return (
    <section
      className={`filter-group${open ? " filter-group--open" : ""}`}
      data-section={`filter-${name}`}
    >
      <button
        className="filter-group__toggle"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="filter-group__title">{title}</span>
        <Icon name="chevron-down" className="filter-group__icon" />
      </button>
      {/* Always in the page: hide it in SCSS when filter-group--open is missing. */}
      <div className="filter-group__body">{children}</div>
    </section>
  );
}
