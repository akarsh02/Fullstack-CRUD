import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchProductById } from "../services/api";
import ProductCard from "./ProductCard";

export default function ProductLookup() {
  const [productIdInput, setProductIdInput] = useState("");
  const [productId, setProductId] = useState(null);
  const {
    data: product,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => fetchProductById(productId),
    enabled: productId !== null,
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    const id = Number(productIdInput);
    if (Number.isInteger(id) && id > 0) {
      setProductId(id);
    }
  };

  return (
    <section className="mb-8">
      <h2 className="mb-4 text-2xl font-semibold">Find a product by ID</h2>
      <form onSubmit={handleSubmit} className="mb-4 flex flex-wrap items-end gap-3">
        <div>
          <label htmlFor="product-id" className="mb-1 block text-sm font-medium">
            Product ID
          </label>
          <input
            id="product-id"
            type="number"
            min="1"
            step="1"
            required
            value={productIdInput}
            onChange={(event) => setProductIdInput(event.target.value)}
            className="rounded border border-gray-300 bg-white px-3 py-2"
          />
        </div>
        <button
          type="submit"
          disabled={
            !Number.isInteger(Number(productIdInput)) ||
            Number(productIdInput) < 1
          }
          className="rounded bg-blue-700 px-4 py-2 font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          Fetch product
        </button>
      </form>

      {productId !== null && isPending && (
        <p role="status">Loading product...</p>
      )}

      {productId !== null && isError && (
        <p role="alert" className="mb-4 text-red-700">
          Could not load product: {error.message}
        </p>
      )}

      {productId !== null && !isPending && !isError && !product && (
        <p className="mb-4" role="status">
          No product found with ID {productId}.
        </p>
      )}

      {product && <ProductCard product={product} />}
    </section>
  );
}
