import Icon from "./Icon.jsx";
import Rating from "./Rating.jsx";

// Used in two places: home testimonials (no date) and product reviews (with date and menu).
export default function ReviewCard({ review, detailed = false }) {
  return (
    <article className={detailed ? "review-card review-card--detailed" : "review-card"}>
      <div className="review-card__top">
        <Rating value={review.rating} showValue={false} />
        {detailed && (
          <button className="review-card__menu" type="button" aria-label="More options">
            <Icon name="dots" className="review-card__menu-icon" />
          </button>
        )}
      </div>
      <h3 className="review-card__author">
        {review.author}
        <Icon name="verified" className="review-card__verified" />
      </h3>
      <p className="review-card__text">{review.text}</p>
      {detailed && <p className="review-card__date">Posted on {review.date}</p>}
    </article>
  );
}
