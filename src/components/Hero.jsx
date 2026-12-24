import Button from "./Button.jsx";
import Icon from "./Icon.jsx";
import hero from "../mocks/hero.json";

export default function Hero() {
  return (
    <section className="hero" data-section="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="hero__title">{hero.title}</h1>
          <p className="hero__text">{hero.text}</p>
          <Button to="/catalog" className="hero__button">
            Shop Now
          </Button>
          <ul className="hero__stats">
            {hero.stats.map((stat) => (
              <li className="hero__stat" key={stat.label}>
                <span className="hero__stat-value">{stat.value}</span>
                <span className="hero__stat-label">{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero__media">
          <img className="hero__image" src={hero.image} alt="" />
          <Icon name="sparkle" className="hero__sparkle hero__sparkle--large" />
          <Icon name="sparkle" className="hero__sparkle hero__sparkle--small" />
        </div>
      </div>
    </section>
  );
}
