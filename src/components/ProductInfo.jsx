import Rating from "./Rating.jsx";
import Price from "./Price.jsx";
import ProductOptions from "./ProductOptions.jsx";

export default function ProductInfo({ product, details }) {
  return (
    <div className="product-info" data-section="product-info">
      <h1 className="product-info__title">{product.title}</h1>
      <Rating value={product.rating} />
      <Price
        price={product.price}
        oldPrice={product.oldPrice}
        discount={product.discount}
        size="large"
      />
      <p className="product-info__text">{details.description}</p>
      <ProductOptions product={product} details={details} />
    </div>
  );
}
