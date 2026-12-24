import { useParams } from "react-router-dom";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import ProductGallery from "../components/ProductGallery.jsx";
import ProductInfo from "../components/ProductInfo.jsx";
import ProductTabs from "../components/ProductTabs.jsx";
import ProductRow from "../components/ProductRow.jsx";
import NotFoundPage from "./NotFoundPage.jsx";
import products from "../mocks/products.json";
import details from "../mocks/product-details.json";

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  if (!product) return <NotFoundPage />;
  const images =
    product.id === details.productId ? details.images : [product.image, ...details.images.slice(1)];

  return (
    <>
      <div className="container product-page" key={id}>
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Shop", to: "/catalog" },
            { label: "Men", to: "/catalog" },
            { label: "T-shirts" },
          ]}
        />
        <div className="product-page__main">
          <ProductGallery images={images} />
          <ProductInfo product={product} details={details} />
        </div>
        <ProductTabs details={details} />
      </div>
      <ProductRow
        name="also-like"
        title="You might also like"
        products={products.filter((p) => p.lists.includes("related"))}
        showButton={false}
      />
    </>
  );
}
