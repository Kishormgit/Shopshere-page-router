import Link from "next/link";
import { useCart } from "@/context/cartContext";

type ProductCardProps = {
  product: any;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <span className="discount-badge">20% OFF</span>

      <img
        src={product.image}
        alt={product.name}
      />

      <div className="product-info">
        <span className="category-badge">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p className="rating">
          ⭐⭐⭐⭐⭐ ({product.rating})
        </p>

        <div className="price-area">
          <span className="price">
            ₹{product.price}
          </span>

          <span className="old-price">
            ₹4999
          </span>

          <span className="offers">
            Save 20%
          </span>
        </div>

        <div className="buttons">
          <Link href={`/product/${product.id}`}>
            <button className="view-btn">
              👁 View
            </button>
          </Link>

          <button
            className="cart-btn"
            onClick={() => addToCart(product)}
          >
            🛒 Add
          </button>
        </div>
      </div>
    </div>
  );
}