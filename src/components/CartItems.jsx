import Icon from "./Icon.jsx";
import Quantity from "./Quantity.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function CartItems() {
  const { items, setQuantity, remove } = useCart();
  return (
    <ul className="cart-items" data-section="cart-items">
      {items.map((item) => (
        <li className="cart-items__item" key={item.key}>
          <div className="cart-items__media">
            <img className="cart-items__image" src={item.image} alt="" />
          </div>
          <div className="cart-items__info">
            <h2 className="cart-items__title">{item.title}</h2>
            <p className="cart-items__option">
              Size: <span className="cart-items__option-value">{item.size}</span>
            </p>
            <p className="cart-items__option">
              Color: <span className="cart-items__option-value">{item.color}</span>
            </p>
            <p className="cart-items__price">${item.price}</p>
          </div>
          <div className="cart-items__side">
            <button
              className="cart-items__remove"
              type="button"
              aria-label={`Remove ${item.title}`}
              onClick={() => remove(item.key)}
            >
              <Icon name="trash" className="cart-items__remove-icon" />
            </button>
            <Quantity
              size="small"
              value={item.quantity}
              onChange={(n) => setQuantity(item.key, n)}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
