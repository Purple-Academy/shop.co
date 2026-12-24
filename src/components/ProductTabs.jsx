import { useState } from "react";
import Reviews from "./Reviews.jsx";

const tabs = ["Product Details", "Rating & Reviews", "FAQs"];

export default function ProductTabs({ details }) {
  const [active, setActive] = useState(1);
  return (
    <section className="product-tabs">
      <div className="product-tabs__list" role="tablist" data-section="product-tabs">
        {tabs.map((tab, i) => (
          <button
            className={`product-tabs__tab${i === active ? " product-tabs__tab--active" : ""}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            key={tab}
            onClick={() => setActive(i)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="product-tabs__panel" role="tabpanel">
        {active === 0 && (
          <dl className="product-tabs__specs">
            {details.specs.map(([name, value]) => (
              <div className="product-tabs__spec" key={name}>
                <dt className="product-tabs__spec-name">{name}</dt>
                <dd className="product-tabs__spec-value">{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {active === 1 && <Reviews reviews={details.reviews} total={details.reviewsTotal} />}
        {active === 2 &&
          details.faqs.map((faq) => (
            <details className="product-tabs__faq" key={faq.question}>
              <summary className="product-tabs__question">{faq.question}</summary>
              <p className="product-tabs__answer">{faq.answer}</p>
            </details>
          ))}
      </div>
    </section>
  );
}
