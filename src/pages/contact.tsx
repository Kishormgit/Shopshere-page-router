"use client";

import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
} from "lucide-react";

export default function ContactPage() {
  return (
    <main className="bg-gradient-to-b from-indigo-50 via-white to-white min-h-screen">

      <section className="max-w-7xl mx-auto px-6 py-20 text-center">

        <span className="bg-indigo-100 text-indigo-700 px-5 py-2 rounded-full font-semibold">
          Contact ShopSphere
        </span>

        <h1 className="text-5xl font-extrabold mt-6 text-gray-900">
          We'd Love to Hear From You
        </h1>

        <p className="text-gray-600 mt-6 text-lg max-w-3xl mx-auto">
          Have questions about our products or need assistance?
          Our team is always ready to help you with your shopping experience.
        </p>

      </section>


      <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:shadow-2xl transition">

          <Phone className="mx-auto text-indigo-600" size={45} />

          <h3 className="text-2xl font-bold mt-5">
            Call Us
          </h3>

          <p className="mt-4 text-gray-600">
            +91 8891510639
          </p>

        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:shadow-2xl transition">

          <Mail className="mx-auto text-indigo-600" size={45} />

          <h3 className="text-2xl font-bold mt-5">
            Email
          </h3>

          <p className="mt-4 text-gray-600">
            support@shopsphere.com
          </p>

        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:shadow-2xl transition">

          <MapPin className="mx-auto text-indigo-600" size={45} />

          <h3 className="text-2xl font-bold mt-5">
            Address
          </h3>

          <p className="mt-4 text-gray-600">
            Kannur, Kerala, India
          </p>

        </div>

      </section>

      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12">


        <div className="bg-white shadow-xl rounded-3xl p-10">

          <h2 className="text-3xl font-bold mb-8">
            Send Us a Message
          </h2>

          <form className="space-y-6">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full border rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <textarea
              rows={6}
              placeholder="Your Message"
              className="w-full border rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl flex items-center gap-3 font-semibold transition"
            >
              <Send size={18} />
              Send Message
            </button>

          </form>

        </div>

        <div className="space-y-8">

          <div className="bg-white shadow-xl rounded-3xl overflow-hidden">

            <iframe
              src="https://www.google.com/maps?q=Kannur,Kerala&output=embed"
              width="100%"
              height="350"
              loading="lazy"
              className="border-0"
            ></iframe>

          </div>

          <div className="bg-white shadow-xl rounded-3xl p-8">

            <div className="flex items-center gap-3 mb-6">

              <Clock className="text-indigo-600" />

              <h3 className="text-2xl font-bold">
                Business Hours
              </h3>

            </div>

            <div className="space-y-3 text-gray-600">

              <p>Monday - Friday : 9:00 AM - 8:00 PM</p>

              <p>Saturday : 10:00 AM - 6:00 PM</p>

              <p>Sunday : Closed</p>

            </div>

          </div>

        </div>

      </section>

      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-5xl font-bold">
            Need Immediate Assistance?
          </h2>

          <p className="mt-6 text-lg">
            Our support team is available to answer your questions and help
            you with your orders.
          </p>

          <button className="mt-8 bg-white text-indigo-600 px-8 py-4 rounded-xl font-bold hover:scale-105 transition">
            Contact Support
          </button>

        </div>

      </section>

    </main>
  );
}