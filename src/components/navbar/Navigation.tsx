import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "@/context/cartContext";

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { cartItems } = useCart();

  const cartCount = cartItems.reduce(
    (total: number, item: any) => total + item.quantity,
    0
  );

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl shadow-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">

          <Link
            href="/"
            className="text-4xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-500 to-cyan-500 bg-clip-text text-transparent hover:scale-105 duration-300"
          >
            ShopSphere
          </Link>

          <div className="hidden lg:flex items-center gap-8">

            <Link
              href="/"
              className="font-semibold hover:text-indigo-600 transition relative group"
            >
              Home
              <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-indigo-600 rounded-full transition-all duration-300 group-hover:w-full"></span>
            </Link>

            <Link
              href="/product"
              className="font-semibold hover:text-indigo-600 transition relative group"
            >
              Products
              <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-indigo-600 rounded-full transition-all duration-300 group-hover:w-full"></span>
            </Link>

            <Link
              href="/about"
              className="font-semibold hover:text-indigo-600 transition relative group"
            >
              About
              <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-indigo-600 rounded-full transition-all duration-300 group-hover:w-full"></span>
            </Link>

            <Link
              href="/contact"
              className="font-semibold hover:text-indigo-600 transition relative group"
            >
              Contact
              <span className="absolute left-0 -bottom-1 h-[3px] w-0 bg-indigo-600 rounded-full transition-all duration-300 group-hover:w-full"></span>
            </Link>

            <Link href="/cart" className="relative group">
              <ShoppingCart className="w-6 h-6 hover:text-indigo-600 transition group-hover:scale-110" />

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </Link>

          </div>

          <button
            className="lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t shadow-md">

          <Link href="/" className="block px-6 py-4 hover:bg-gray-100">
            Home
          </Link>

          <Link href="/products" className="block px-6 py-4 hover:bg-gray-100">
            Products
          </Link>

          <Link href="/about" className="block px-6 py-4 hover:bg-gray-100">
            About
          </Link>

          <Link href="/contact" className="block px-6 py-4 hover:bg-gray-100">
            Contact
          </Link>

          <Link href="/cart" className="block px-6 py-4 hover:bg-gray-100">
            Cart ({cartCount})
          </Link>

        </div>
      )}
    </nav>
  );
}