import Button from "./Button.jsx";
import Icon from "./Icon.jsx";
import ReviewCard from "./ReviewCard.jsx";

export default function Reviews({ reviews, total }) {
  return (
    <div className="reviews" data-section="reviews">
      <div className="reviews__top">
        <h2 className="reviews__title">
          All Reviews <span className="reviews__count">({total})</span>
        </h2>
        <div className="reviews__actions">
          <button className="reviews__filter" type="button" aria-label="Filter reviews">
            <Icon name="filter" className="reviews__icon" />
          </button>
          <button className="reviews__sort" type="button">
            Latest <Icon name="chevron-down" className="reviews__icon" />
          </button>
          <Button className="reviews__write">Write a Review</Button>
        </div>
      </div>
      <ul className="reviews__list">
        {reviews.map((review) => (
          <li className="reviews__item" key={review.id}>
            <ReviewCard review={review} detailed />
          </li>
        ))}
      </ul>
      <Button variant="secondary" className="reviews__more">
        Load More Reviews
      </Button>
    </div>
  );
}
