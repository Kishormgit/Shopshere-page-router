import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Navigation from "@/components/navbar/Navigation";
import Footer from "@/components/footer/Footer";
import { CartProvider } from "@/context/cartContext";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <CartProvider>
      <Navigation />
      <Component {...pageProps} />
      <Footer />
    </CartProvider>
  );
}