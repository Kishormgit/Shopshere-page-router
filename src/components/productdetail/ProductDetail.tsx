"use client";
import { useRouter } from "next/navigation";

import {
  Heart,
  ShoppingCart,
  Zap,
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  BadgeCheck,
  Minus,
  Plus,
  Share2,
} from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/cartContext";


export default function ProductDetail({ product }: any) {
  const [qty, setQty] = useState(1);
  

  const { addToCart } = useCart();
  const router = useRouter();

  return (
    <section className="product-detail">



      <div className="product-images">

        <div className="main-image">

          <span className="discount">
            🔥 25% OFF
          </span>

          <img
            src={product.image}
            alt={product.name}
          />

        </div>

      </div>

  

      <div className="product-info">

        <span className="category">
          {product.category}
        </span>

        <h1>
          {product.name}
        </h1>

      
        <div className="rating">

          <Star fill="#FFD700" strokeWidth={0} />
          <Star fill="#FFD700" strokeWidth={0} />
          <Star fill="#FFD700" strokeWidth={0} />
          <Star fill="#FFD700" strokeWidth={0} />
          <Star fill="#FFD700" strokeWidth={0} />

          <span>
            ({product.rating}) • 247 Reviews
          </span>

        </div>



        <div className="price">

          <h2>₹{product.price}</h2>

          <del>
            ₹{Math.floor(product.price * 1.3)}
          </del>

          <span>
            Save ₹{Math.floor(product.price * 0.3)}
          </span>

        </div>

     

        <p className="description">
          {product.description}
        </p>


        <div className="stock">
          ✅ In Stock
        </div>

     

        <div className="quantity-section">

          <p>Quantity</p>

          <div className="quantity-box">

            <button
              onClick={() => qty > 1 && setQty(qty - 1)}
            >
              <Minus size={18} />
            </button>

            <span>{qty}</span>

            <button
              onClick={() => setQty(qty + 1)}
            >
              <Plus size={18} />
            </button>

          </div>

        </div>

  

        <div className="buttons">

          <button
            className="cart-btn"
            onClick={() => addToCart(product, qty)}
          >
            <ShoppingCart size={20} />
            Add to Cart
          </button>

         <button
  className="buy-btn"
  onClick={() => {
    addToCart(product, qty);
    router.push("/cart");
  }}
>
  <Zap size={20} />
  Buy Now
</button>

          <button className="wish-btn">

            <Heart size={20} />

          </button>

          <button className="wish-btn">

            <Share2 size={20} />

          </button>

        </div>


        <div className="delivery-box">

          <div>

            <Truck size={22} />

            <span>
              Free Delivery in 2 Days
            </span>

          </div>

          <div>

            <RotateCcw size={22} />

            <span>
              7 Days Easy Return
            </span>

          </div>

          <div>

            <ShieldCheck size={22} />

            <span>
              Secure Payment
            </span>

          </div>

        </div>

       

        <div className="highlights">

          <h3>Product Highlights</h3>

          <ul>

            <li>✔ Premium Build Quality</li>

            <li>✔ Lightweight & Durable</li>

            <li>✔ 1 Year Brand Warranty</li>

            <li>✔ Fast Delivery Available</li>

            <li>✔ Trusted by 5000+ Customers</li>

          </ul>

        </div>

      

        <div className="trust-section">

          <div className="trust-card">

            <BadgeCheck size={28} />

            <p>100% Original</p>

          </div>

          <div className="trust-card">

            <Truck size={28} />

            <p>Free Shipping</p>

          </div>

          <div className="trust-card">

            <ShieldCheck size={28} />

            <p>Secure Checkout</p>

          </div>

        </div>

      </div>

    </section>
  );
}