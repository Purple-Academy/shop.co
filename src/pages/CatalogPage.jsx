import { useState } from "react";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import Filters from "../components/Filters.jsx";
import Icon from "../components/Icon.jsx";
import Pagination from "../components/Pagination.jsx";
import ProductCard from "../components/ProductCard.jsx";
import products from "../mocks/products.json";
import data from "../mocks/filters.json";

const matches = (p, f) =>
  (!f.type || p.type === f.type) &&
  (!f.color || p.colors.includes(f.color)) &&
  (!f.size || p.sizes.includes(f.size)) &&
  (!f.style || p.style === f.style) &&
  p.price >= f.price[0] &&
  p.price <= f.price[1];

export default function CatalogPage() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filter, setFilter] = useState(null); // null = nothing applied yet, show the page as in the design
  const list = filter
    ? products.filter((p) => matches(p, filter))
    : products.filter((p) => p.lists.includes("catalog"));
  const total = filter ? list.length : data.total;

  return (
    <div className="container">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Casual" }]} />
      <div className="catalog">
        <Filters open={filtersOpen} onClose={() => setFiltersOpen(false)} onApply={setFilter} />
        <div className="catalog__content">
          <div className="catalog__top" data-section="catalog-top">
            <h1 className="catalog__title">Casual</h1>
            <p className="catalog__count">
              Showing {list.length ? 1 : 0}-{list.length} of {total} Products
            </p>
            <p className="catalog__sort">
              Sort by:{" "}
              <button className="catalog__sort-button" type="button">
                Most Popular <Icon name="chevron-down" className="catalog__sort-icon" />
              </button>
            </p>
            <button
              className="catalog__filter-button"
              type="button"
              aria-label="Open filters"
              onClick={() => setFiltersOpen(true)}
            >
              <Icon name="filter" className="catalog__filter-icon" />
            </button>
          </div>
          {list.length ? (
            <ul className="catalog__list" data-section="catalog-list">
              {list.map((product) => (
                <li className="catalog__item" key={product.id}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="catalog__empty">No products match these filters.</p>
          )}
          {!filter && <Pagination pages={data.pages} />}
        </div>
      </div>
    </div>
  );
}
