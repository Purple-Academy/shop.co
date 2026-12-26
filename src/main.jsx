import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import App from "./App.jsx";
// This file is made by Sass. Never edit it: change the files in src/scss instead.
import "./css/main.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
    <CartProvider>
      <App />
    </CartProvider>
  </BrowserRouter>,
);