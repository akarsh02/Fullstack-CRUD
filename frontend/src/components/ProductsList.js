import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../services/api";
import ProductCard from "./ProductCard";

export default function ProductsList() {
  const {
    data: products,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  return (
    <section>
      <h2 className="mb-4 text-2xl font-semibold">All products</h2>
      {isPending && <p role="status">Loading products...</p>}

      {isError && (
        <p role="alert" className="text-red-700">
          Could not load products: {error.message}
        </p>
      )}

      {products && (
        <ul className="grid gap-4 sm:grid-cols-2">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
