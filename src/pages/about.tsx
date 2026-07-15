"use client";

import Link from "next/link";
import {
  ShoppingBag,
  ShieldCheck,
  Truck,
  RotateCcw,
  Star,
  Users,
  Target,
  Eye,
} from "lucide-react";

export default function Page() {
  return (
    <main className="bg-gradient-to-b from-indigo-50 via-white to-white">
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full font-semibold">
              About ShopSphere
            </span>

            <h1 className="text-5xl font-extrabold mt-6 leading-tight text-gray-900">
              Your Trusted Online Shopping Destination
            </h1>

            <p className="text-gray-600 text-lg mt-6 leading-8">
              ShopSphere brings together premium products, affordable prices,
              secure payments, and lightning-fast delivery to give every
              customer an exceptional shopping experience.
            </p>

            <Link
              href="/products"
              className="inline-block mt-8 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-semibold transition"
            >
              Explore Products
            </Link>
          </div>

          <div>
            <img
              src="/images/about.png"
              alt="About ShopSphere"
              className="rounded-3xl shadow-2xl w-full"
            />
          </div>

        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-12">

          <h2 className="text-4xl font-bold">
            Our Story
          </h2>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            Founded with the vision of making online shopping simple,
            affordable and enjoyable, ShopSphere provides customers with
            high-quality products across electronics, fashion, furniture,
            beauty, sports and much more.
          </p>

        </div>

      </section>


      <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8 pb-20">

        <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition">

          <Target className="mx-auto text-indigo-600" size={45} />

          <h3 className="text-2xl font-bold mt-5">
            Our Mission
          </h3>

          <p className="text-gray-600 mt-4">
            Deliver premium quality products at affordable prices with
            exceptional customer service.
          </p>

        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition">

          <Eye className="mx-auto text-indigo-600" size={45} />

          <h3 className="text-2xl font-bold mt-5">
            Our Vision
          </h3>

          <p className="text-gray-600 mt-4">
            Become India's most trusted online shopping destination by
            delivering innovation and value.
          </p>

        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition">

          <Users className="mx-auto text-indigo-600" size={45} />

          <h3 className="text-2xl font-bold mt-5">
            Our Values
          </h3>

          <p className="text-gray-600 mt-4">
            Customer satisfaction, trust, transparency, quality and continuous
            innovation.
          </p>

        </div>

      </section>


      <section className="bg-indigo-600 text-white py-16">

        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <div>
            <h2 className="text-5xl font-bold">43+</h2>
            <p className="mt-3">Products</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold">10K+</h2>
            <p className="mt-3">Happy Customers</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold">99%</h2>
            <p className="mt-3">Positive Reviews</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold">24/7</h2>
            <p className="mt-3">Support</p>
          </div>

        </div>

      </section>



      <section className="max-w-7xl mx-auto px-6 py-20">

        <h2 className="text-4xl font-bold text-center mb-14">
          Why Choose ShopSphere?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <ShoppingBag className="mx-auto text-indigo-600" size={45} />
            <h3 className="font-bold text-2xl mt-5">Premium Products</h3>
            <p className="text-gray-600 mt-3">
              Carefully selected products from trusted brands.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <Truck className="mx-auto text-indigo-600" size={45} />
            <h3 className="font-bold text-2xl mt-5">Fast Delivery</h3>
            <p className="text-gray-600 mt-3">
              Quick shipping across the country.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <ShieldCheck className="mx-auto text-indigo-600" size={45} />
            <h3 className="font-bold text-2xl mt-5">Secure Payments</h3>
            <p className="text-gray-600 mt-3">
              Safe and encrypted payment options.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <RotateCcw className="mx-auto text-indigo-600" size={45} />
            <h3 className="font-bold text-2xl mt-5">Easy Returns</h3>
            <p className="text-gray-600 mt-3">
              Hassle-free return policy on eligible products.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <Star className="mx-auto text-indigo-600" size={45} />
            <h3 className="font-bold text-2xl mt-5">Top Rated</h3>
            <p className="text-gray-600 mt-3">
              Thousands of satisfied customers trust ShopSphere.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <Users className="mx-auto text-indigo-600" size={45} />
            <h3 className="font-bold text-2xl mt-5">Customer Support</h3>
            <p className="text-gray-600 mt-3">
              Dedicated support team available whenever you need help.
            </p>
          </div>

        </div>

      </section>

      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-5xl font-bold">
            Ready to Start Shopping?
          </h2>

          <p className="mt-6 text-lg">
            Browse our premium collection and enjoy the best online shopping
            experience.
          </p>

          <Link
            href="/products"
            className="inline-block mt-8 bg-white text-indigo-600 px-8 py-4 rounded-xl font-bold hover:scale-105 transition"
          >
            Shop Now
          </Link>

        </div>

      </section>

    </main>
  );
}