
import { useEffect } from "react";

import Link from "next/link";

export default function Hero() {

  useEffect(() => {
    const glow = document.querySelector(".cursor-glow") as HTMLElement;

    const move = (e: MouseEvent) => {
      if (glow) {
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <section className="hero">

    
      <div className="cursor-glow"></div>

     
      <div className="confetti">
        {Array.from({ length: 20 }).map((_, i) => (
          <span key={i}></span>
        ))}
      </div>

      <div className="floating-icon cart">🛒</div>
      <div className="floating-icon bag">🛍️</div>
      <div className="floating-icon star">⭐</div>

      <div className="hero-content">
        <span className="hero-tag">Welcome to ShopSphere</span>

        <h1>
          Discover the Best
          <br />
          Products for You
        </h1>

        <p>
          Shop from a wide range of quality products at affordable prices.
          Enjoy fast delivery, secure payments, and an amazing shopping
          experience.
        </p>

        <Link href="/products" className="shop-btn">
          Shop Now
        </Link>
      </div>

      <div className="hero-image">
        <img src="/images/carting.jpg" alt="Shopping" />
      </div>

    </section>

        
  );
}