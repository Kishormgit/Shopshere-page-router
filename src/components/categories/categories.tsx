
import Link from "next/link";

const categories = [
  {
    id: 1,
    name: "Electronics",
    image: "/images/tv1.jpg",
  },
  {
    id: 2,
    name: "Fashion",
    image: "/images/fashion1.jpg",
  },
  {
    id: 3,
    name: "Furniture",
    image: "/images/furniture1.jfif",
  },
  {
    id: 4,
    name: "Beauty",
    image: "/images/beauty1.webp",
  },
];

export default function Categories() {
  return (
    <section className="categories">

      <div className="category-heading">

        <span className="section-badge">
          ✨ Explore Collections
        </span>

        <h2>Shop by Category</h2>

        <p>
          Discover trending collections carefully selected for every
          lifestyle and shopping need.
        </p>

      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <Link
            href="/products"
            key={category.id}
            className="category-card"
          >
            <img
              src={category.image}
              alt={category.name}
            />

            <div className="category-overlay">
              <h3>{category.name}</h3>

              <span>Explore →</span>
            </div>

          </Link>
        ))}
      </div>

    </section>
  );
}