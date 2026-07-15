import { useRouter } from "next/router";
import { products } from "@/data/product";
import ProductDetail from "@/components/productdetail/ProductDetail";

export default function ProductPage() {
  const router = useRouter();
  const { id } = router.query;

  if (!id) return <h2>Loading...</h2>;

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return <ProductDetail product={product} />;
}