// size: default | large (product page)
export default function Price({ price, oldPrice, discount, size }) {
  return (
    <div className={size ? `price price--${size}` : "price"}>
      <span className="price__current">${price}</span>
      {oldPrice && <span className="price__old">${oldPrice}</span>}
      {discount && <span className="price__discount">-{discount}%</span>}
    </div>
  );
}
