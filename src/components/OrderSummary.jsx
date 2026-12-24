import Button from "./Button.jsx";
import Icon from "./Icon.jsx";
import { useCart } from "../context/CartContext.jsx";

const DISCOUNT = 20;
const DELIVERY = 15;

export default function OrderSummary() {
  const { items } = useCart();
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = Math.round((subtotal * DISCOUNT) / 100);
  return (
    <aside className="order-summary" data-section="order-summary">
      <h2 className="order-summary__title">Order Summary</h2>
      <dl className="order-summary__list">
        <div className="order-summary__row">
          <dt className="order-summary__label">Subtotal</dt>
          <dd className="order-summary__value">${subtotal}</dd>
        </div>
        <div className="order-summary__row">
          <dt className="order-summary__label">Discount (-{DISCOUNT}%)</dt>
          <dd className="order-summary__value order-summary__value--discount">-${discount}</dd>
        </div>
        <div className="order-summary__row">
          <dt className="order-summary__label">Delivery Fee</dt>
          <dd className="order-summary__value">${DELIVERY}</dd>
        </div>
        <div className="order-summary__row order-summary__row--total">
          <dt className="order-summary__label">Total</dt>
          <dd className="order-summary__value">${subtotal - discount + DELIVERY}</dd>
        </div>
      </dl>
      <form className="order-summary__promo" onSubmit={(e) => e.preventDefault()}>
        <label className="order-summary__field">
          <Icon name="tag" className="order-summary__icon" />
          <input
            className="order-summary__input"
            placeholder="Add promo code"
            aria-label="Promo code"
          />
        </label>
        <Button type="submit" className="order-summary__apply">
          Apply
        </Button>
      </form>
      <Button className="order-summary__checkout">
        Go to Checkout <Icon name="arrow-right" className="order-summary__arrow" />
      </Button>
    </aside>
  );
}
