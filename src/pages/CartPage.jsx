import Breadcrumbs from "../components/Breadcrumbs.jsx";
import Button from "../components/Button.jsx";
import CartItems from "../components/CartItems.jsx";
import OrderSummary from "../components/OrderSummary.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function CartPage() {
  const { items } = useCart();
  return (
    <div className="container cart-page">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Cart" }]} />
      <h1 className="cart-page__title">Your cart</h1>
      {items.length ? (
        <div className="cart-page__main">
          <CartItems />
          <OrderSummary />
        </div>
      ) : (
        <div className="cart-page__empty">
          <p className="cart-page__empty-text">Your cart is empty.</p>
          <Button to="/catalog">Go to Shop</Button>
        </div>
      )}
    </div>
  );
}
