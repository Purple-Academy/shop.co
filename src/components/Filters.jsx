import { useState } from "react";
import Button from "./Button.jsx";
import FilterGroup from "./FilterGroup.jsx";
import FilterLinks from "./FilterLinks.jsx";
import PriceRange from "./PriceRange.jsx";
import ColorPicker from "./ColorPicker.jsx";
import SizePicker from "./SizePicker.jsx";
import Icon from "./Icon.jsx";
import data from "../mocks/filters.json";

export default function Filters({ open, onClose, onApply }) {
  const [draft, setDraft] = useState(data.selected);
  const set = (key) => (value) =>
    setDraft((old) => ({ ...old, [key]: old[key] === value ? null : value }));

  return (
    // On mobile this is a hidden panel. filters--open is added when the filter button is clicked.
    <aside className={`filters${open ? " filters--open" : ""}`} data-section="filters">
      <div className="filters__top">
        <h2 className="filters__title">Filters</h2>
        <Icon name="filter" className="filters__icon" />
        <button
          className="filters__close"
          type="button"
          aria-label="Close filters"
          onClick={onClose}
        >
          <Icon name="close" className="filters__icon" />
        </button>
      </div>
      <FilterLinks items={data.types} active={draft.type} onSelect={set("type")} />
      <FilterGroup title="Price" name="price">
        <PriceRange
          min={0}
          max={300}
          value={draft.price}
          onChange={(price) => setDraft({ ...draft, price })}
        />
      </FilterGroup>
      <FilterGroup title="Colors" name="colors">
        <ColorPicker colors={data.colors} active={draft.color} onSelect={set("color")} />
      </FilterGroup>
      <FilterGroup title="Size" name="size">
        <SizePicker sizes={data.sizes} active={draft.size} onSelect={set("size")} compact />
      </FilterGroup>
      <FilterGroup title="Dress Style" name="style">
        <FilterLinks items={data.styles} active={draft.style} onSelect={set("style")} />
      </FilterGroup>
      <Button
        className="filters__apply"
        onClick={() => {
          onApply(draft);
          onClose();
        }}
      >
        Apply Filter
      </Button>
    </aside>
  );
}
