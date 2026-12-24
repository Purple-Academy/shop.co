import { useState } from "react";
import Button from "./Button.jsx";
import Quantity from "./Quantity.jsx";
import ColorPicker from "./ColorPicker.jsx";
import SizePicker from "./SizePicker.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function ProductOptions({ product, details }) {
  const { add } = useCart();
  const [color, setColor] = useState(details.colors[0].name);
  const [size, setSize] = useState("Large");
  const [quantity, setQuantity] = useState(1);

  const addToCart = () =>
    add({
      key: `${product.id}-${size}-${color}`,
      title: product.title,
      image: product.image,
      price: product.price,
      size,
      color,
      quantity,
    });

  return (
    <div className="product-options" data-section="product-options">
      <div className="product-options__group">
        <h2 className="product-options__title">Select Colors</h2>
        <ColorPicker colors={details.colors} active={color} onSelect={setColor} />
      </div>
      <div className="product-options__group">
        <h2 className="product-options__title">Choose Size</h2>
        <SizePicker sizes={details.sizes} active={size} onSelect={setSize} />
      </div>
      <div className="product-options__actions">
        <Quantity value={quantity} onChange={setQuantity} />
        <Button className="product-options__button" onClick={addToCart}>
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
