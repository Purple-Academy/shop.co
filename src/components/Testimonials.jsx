import { useRef } from "react";
import Icon from "./Icon.jsx";
import ReviewCard from "./ReviewCard.jsx";
import testimonials from "../mocks/testimonials.json";

export default function Testimonials() {
  const list = useRef(null);
  // The arrows scroll the list, so testimonials__list needs overflow-x in SCSS.
  const scroll = (direction) => {
    const card = list.current.firstElementChild;
    list.current.scrollBy({ left: direction * card.offsetWidth, behavior: "smooth" });
  };
  return (
    <section className="testimonials" data-section="testimonials">
      <div className="container">
        <div className="testimonials__top">
          <h2 className="testimonials__title">Our happy customers</h2>
          <div className="testimonials__arrows">
            <button
              className="testimonials__arrow"
              type="button"
              aria-label="Previous"
              onClick={() => scroll(-1)}
            >
              <Icon name="arrow-left" className="testimonials__icon" />
            </button>
            <button
              className="testimonials__arrow"
              type="button"
              aria-label="Next"
              onClick={() => scroll(1)}
            >
              <Icon name="arrow-right" className="testimonials__icon" />
            </button>
          </div>
        </div>
        <ul className="testimonials__list" ref={list}>
          {testimonials.map((review) => (
            <li className="testimonials__item" key={review.id}>
              <ReviewCard review={review} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
