// Every part we can compare with Figma. "name" is also the PNG name in design/desktop and design/mobile.
const section = (path) => (name) => ({ name, path, selector: `[data-section="${name}"]` });

export const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};

// Highest allowed difference, in percent. Change it after the first real test.
export const limit = 5;

export const parts = [
  ...[
    "top-banner",
    "header",
    "hero",
    "brands",
    "new-arrivals",
    "top-selling",
    "dress-styles",
    "testimonials",
    "newsletter",
    "footer",
  ].map(section("/")),
  ...["breadcrumbs", "catalog-top", "catalog-list", "pagination"].map(section("/catalog")),
  // On mobile the filters panel is closed, so the script opens it first.
  ...["filters", "filter-price", "filter-colors", "filter-size"].map((name) => ({
    ...section("/catalog")(name),
    clickOnMobile: ".catalog__filter-button",
  })),
  ...[
    "product-gallery",
    "product-info",
    "product-options",
    "product-tabs",
    "reviews",
    "also-like",
  ].map(section("/product/13")),
  ...["cart-items", "order-summary"].map(section("/cart")),
  // Whole pages, for the final check
  { name: "page-home", path: "/" },
  { name: "page-catalog", path: "/catalog" },
  { name: "page-product", path: "/product/13" },
  { name: "page-cart", path: "/cart" },
];
