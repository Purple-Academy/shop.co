import Icon from "./Icon.jsx";
import Button from "./Button.jsx";

export default function Newsletter() {
  return (
    <section className="newsletter" id="newsletter" data-section="newsletter">
      <div className="container">
        <div className="newsletter__box">
          <h2 className="newsletter__title">Stay upto date about our latest offers</h2>
          <form className="newsletter__form" onSubmit={(e) => e.preventDefault()}>
            <label className="newsletter__field">
              <Icon name="mail" className="newsletter__icon" />
              <input
                className="newsletter__input"
                type="email"
                placeholder="Enter your email address"
                aria-label="Email"
              />
            </label>
            <Button variant="light" type="submit" className="newsletter__submit">
              Subscribe to Newsletter
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
