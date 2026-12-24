import { Link } from "react-router-dom";
import footer from "../mocks/footer.json";

export default function Footer() {
  return (
    <footer className="footer" data-section="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__about">
            <Link className="footer__logo" to="/">
              SHOP.CO
            </Link>
            <p className="footer__text">{footer.text}</p>
            <ul className="footer__socials">
              {footer.socials.map((item) => (
                <li className="footer__social" key={item.label}>
                  <a className="footer__social-link" href="#" aria-label={item.label}>
                    <img className="footer__social-icon" src={item.icon} alt="" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {footer.columns.map((column) => (
            <div className="footer__column" key={column.title}>
              <h3 className="footer__title">{column.title}</h3>
              <ul className="footer__list">
                {column.links.map((link) => (
                  <li className="footer__item" key={link}>
                    <a className="footer__link" href="#">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer__bottom">
          <p className="footer__copyright">{footer.copyright}</p>
          <ul className="footer__payments">
            {footer.payments.map((item) => (
              <li className="footer__payment" key={item.label}>
                <img className="footer__payment-icon" src={item.icon} alt={item.label} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
