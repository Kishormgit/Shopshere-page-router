import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-slate-950 via-gray-900 to-slate-950 text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              ShopSphere
            </h2>

            <p className="mt-5 text-gray-400 leading-8">
              Discover premium products with secure shopping, fast delivery and
              the best online shopping experience.
            </p>

            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-indigo-500 hover:-translate-y-1 duration-300"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-500 hover:-translate-y-1 duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-sky-500 hover:-translate-y-1 duration-300"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 hover:-translate-y-1 duration-300"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-5">Quick Links</h3>

            <ul className="space-y-3 text-gray-400">
              <li>
                <Link href="/" className="hover:text-indigo-400 duration-300">
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/products"
                  className="hover:text-indigo-400 duration-300"
                >
                  Products
                </Link>
              </li>

              <li>
                <Link
                  href="/about"
                  className="hover:text-indigo-400 duration-300"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="hover:text-indigo-400 duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-5">Customer Service</h3>

            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-indigo-400 duration-300 cursor-pointer">
                FAQs
              </li>

              <li className="hover:text-indigo-400 duration-300 cursor-pointer">
                Shipping Policy
              </li>

              <li className="hover:text-indigo-400 duration-300 cursor-pointer">
                Returns
              </li>

              <li className="hover:text-indigo-400 duration-300 cursor-pointer">
                Support
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-5">Contact Us</h3>

            <div className="space-y-4 text-gray-400">
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-indigo-400" />
                support@shopsphere.com
              </div>

              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-indigo-400" />
                +91 8891510639
              </div>

              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-indigo-400" />
                Kannur, Kerala, India
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} ShopSphere. All Rights Reserved.
          </p>

          <p className="text-gray-400 mt-4 md:mt-0">
            Made by{" "}
            <span className="text-indigo-400 font-semibold">Kishor</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
