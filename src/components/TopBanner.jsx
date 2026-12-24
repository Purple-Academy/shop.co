import { useState } from "react";
import Icon from "./Icon.jsx";

export default function TopBanner() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="top-banner" data-section="top-banner">
      <div className="container top-banner__inner">
        <p className="top-banner__text">
          Sign up and get 20% off to your first order.{" "}
          <a className="top-banner__link" href="#newsletter">
            Sign Up Now
          </a>
        </p>
        <button
          className="top-banner__close"
          type="button"
          aria-label="Close"
          onClick={() => setOpen(false)}
        >
          <Icon name="close" className="top-banner__icon" />
        </button>
      </div>
    </div>
  );
}
