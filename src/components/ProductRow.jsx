import Button from "./Button.jsx";
import ProductCard from "./ProductCard.jsx";

// Used three times: New Arrivals, Top Selling, You Might Also Like.
export default function ProductRow({ title, products, name, showButton = true }) {
  return (
    <section className="product-row" data-section={name}>
      <div className="container">
        <h2 className="product-row__title">{title}</h2>
        <ul className="product-row__list">
          {products.map((product) => (
            <li className="product-row__item" key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
        {showButton && (
          <Button to="/catalog" variant="secondary" className="product-row__button">
            View All
          </Button>
        )}
      </div>
    </section>
  );
}
