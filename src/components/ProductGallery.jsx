import { useState } from "react";

export default function ProductGallery({ images }) {
  const [active, setActive] = useState(0);
  return (
    <div className="product-gallery" data-section="product-gallery">
      <ul className="product-gallery__thumbs">
        {images.map((image, i) => (
          <li className="product-gallery__thumb" key={image}>
            <button
              className={`product-gallery__button${i === active ? " product-gallery__button--active" : ""}`}
              type="button"
              aria-label={`Photo ${i + 1}`}
              onClick={() => setActive(i)}
            >
              <img className="product-gallery__thumb-image" src={image} alt="" />
            </button>
          </li>
        ))}
      </ul>
      <div className="product-gallery__main">
        <img className="product-gallery__image" src={images[active]} alt="" />
      </div>
    </div>
  );
}
