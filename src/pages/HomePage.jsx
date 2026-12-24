import Hero from "../components/Hero.jsx";
import Brands from "../components/Brands.jsx";
import ProductRow from "../components/ProductRow.jsx";
import DressStyles from "../components/DressStyles.jsx";
import Testimonials from "../components/Testimonials.jsx";
import products from "../mocks/products.json";

const pick = (list) => products.filter((product) => product.lists.includes(list));

export default function HomePage() {
  return (
    <>
      <Hero />
      <Brands />
      <ProductRow name="new-arrivals" title="New Arrivals" products={pick("new")} />
      <ProductRow name="top-selling" title="Top Selling" products={pick("top")} />
      <DressStyles />
      <Testimonials />
    </>
  );
}
