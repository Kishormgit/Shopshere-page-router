
import ProductCard from "./ProductCard";
import { products } from"@/data/productmain";

export default function FeaturedProducts() {
  return (
    <section className="featured">

      <div className="featured-heading">

        <span>🔥 Best Selling Products</span>

        <h2>Featured Products</h2>

        <p>
          Explore our best-selling products loved by thousands of customers.
        </p>

      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

    </section>
  );
}