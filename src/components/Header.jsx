import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";
import navigation from "../mocks/navigation.json";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header" data-section="header">
      <div className="container header__inner">
        <button
          className="header__burger"
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} className="header__icon" />
        </button>
        <Link className="header__logo" to="/">
          SHOP.CO
        </Link>
        {/* On mobile the menu is hidden. header__nav--open is added when the burger is clicked. */}
        <nav className={`header__nav${open ? " header__nav--open" : ""}`}>
          <ul className="header__list">
            {navigation.map((item) => (
              <li className="header__item" key={item.label}>
                <Link className="header__link" to={item.to}>
                  {item.label}
                  {item.dropdown && <Icon name="chevron-down" className="header__chevron" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <form className="header__search" role="search" onSubmit={(e) => e.preventDefault()}>
          <Icon name="search" className="header__search-icon" />
          <input
            className="header__search-input"
            type="search"
            placeholder="Search for products..."
            aria-label="Search for products"
          />
        </form>
        <div className="header__actions">
          <button
            className="header__action header__action--search"
            type="button"
            aria-label="Search"
          >
            <Icon name="search" className="header__icon" />
          </button>
          <Link className="header__action" to="/cart" aria-label="Cart">
            <Icon name="cart" className="header__icon" />
          </Link>
          <button className="header__action" type="button" aria-label="Account">
            <Icon name="user" className="header__icon" />
          </button>
        </div>
      </div>
    </header>
  );
}
