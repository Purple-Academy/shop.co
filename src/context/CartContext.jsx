import { createContext, useContext, useState } from "react";
import startItems from "../mocks/cart.json";

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [items, setItems] = useState(startItems);

  const add = (item) =>
    setItems((list) => {
      const same = list.find((i) => i.key === item.key);
      return same
        ? list.map((i) => (i === same ? { ...i, quantity: i.quantity + item.quantity } : i))
        : [...list, item];
    });
  const setQuantity = (key, quantity) =>
    setItems((list) => list.map((i) => (i.key === key ? { ...i, quantity } : i)));
  const remove = (key) => setItems((list) => list.filter((i) => i.key !== key));

  return (
    <CartContext.Provider value={{ items, add, setQuantity, remove }}>
      {children}
    </CartContext.Provider>
  );
}
