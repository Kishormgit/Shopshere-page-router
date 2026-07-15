"use client";

import { useCart } from "@/context/cartContext";


export default function CartPage() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const totalPrice = cartItems.reduce(
    (total: number, item: any) => total + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total: number, item: any) => total + item.quantity,
    0
  );

  const shipping = totalPrice > 5000 ? 0 : 99;
  const discount = Math.floor(totalPrice * 0.1);

  return (
    <div className="cart-page">

      <div className="cart-header">
        <h1>🛒 Shopping Cart</h1>
        <p>{totalItems} item(s) in your cart</p>
      </div>

      <div className="cart-container">

        <div className="cart-left">

          {cartItems.length === 0 ? (

            <div className="empty-cart">

              <h2>Your Cart is Empty</h2>

              <p>Add some amazing products.</p>

            </div>

          ) : (

            cartItems.map((item: any) => (

              <div className="cart-card" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="cart-details">

                  <span className="category">
                    {item.category}
                  </span>

                  <h2>{item.name}</h2>

                  <p className="price">
                    ₹{item.price}
                  </p>

                  <div className="qty-box">

                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                    >
                      +
                    </button>

                  </div>

                </div>

                <div className="cart-right">

                  <h3>
                    ₹{item.price * item.quantity}
                  </h3>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      removeFromCart(item.id)
                    }
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

        <div className="summary">

          <h2>Order Summary</h2>

          <div className="summary-row">

            <span>Items</span>

            <span>{totalItems}</span>

          </div>

          <div className="summary-row">

            <span>Subtotal</span>

            <span>₹{totalPrice}</span>

          </div>

          <div className="summary-row green">

            <span>Discount</span>

            <span>- ₹{discount}</span>

          </div>

          <div className="summary-row">

            <span>Shipping</span>

            <span>
              {shipping === 0 ? "FREE" : `₹${shipping}`}
            </span>

          </div>

          <hr />

          <div className="summary-total">

            <span>Total</span>

            <span>
              ₹{totalPrice - discount + shipping}
            </span>

          </div>

          <input
            className="coupon"
            placeholder="Coupon Code"
          />

          <button className="apply-btn">
            Apply Coupon
          </button>

          <button className="checkout-btn">
            Proceed To Checkout →
          </button>

          <div className="payment">

            <h4>Accepted Payments</h4>

            <div className="cards">

              <span>💳 Visa</span>

              <span>Master</span>

              <span>UPI</span>

              <span>PayPal</span>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}