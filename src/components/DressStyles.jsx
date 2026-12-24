import { Link } from "react-router-dom";
import styles from "../mocks/dress-styles.json";

export default function DressStyles() {
  return (
    <section className="dress-styles" data-section="dress-styles">
      <div className="container">
        <div className="dress-styles__box">
          <h2 className="dress-styles__title">Browse by dress style</h2>
          <ul className="dress-styles__list">
            {styles.map((style) => (
              <li className={`dress-styles__item dress-styles__item--${style.id}`} key={style.id}>
                <Link className="dress-styles__link" to="/catalog">
                  <span className="dress-styles__name">{style.name}</span>
                  <img className="dress-styles__image" src={style.image} alt="" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
