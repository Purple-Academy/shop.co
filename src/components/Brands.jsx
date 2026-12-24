import brands from "../mocks/brands.json";

export default function Brands() {
  return (
    <section className="brands" aria-label="Brands" data-section="brands">
      <div className="container">
        <ul className="brands__list">
          {brands.map((brand) => (
            <li className="brands__item" key={brand.name}>
              <img className="brands__logo" src={brand.logo} alt={brand.name} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
