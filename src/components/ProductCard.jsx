import { Link } from "react-router-dom";
import Rating from "./Rating.jsx";
import Price from "./Price.jsx";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link className="product-card__link" to={`/product/${product.id}`}>
        <div className="product-card__media">
          <img className="product-card__image" src={product.image} alt="" />
        </div>
        <h3 className="product-card__title">{product.title}</h3>
      </Link>
      <Rating value={product.rating} />
      <Price price={product.price} oldPrice={product.oldPrice} discount={product.discount} />
    </article>
  );
}
