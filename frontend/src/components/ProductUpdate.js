import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchProductById, updateProduct } from "../services/api";

const inputClassName = "rounded border border-gray-300 bg-white px-3 py-2";

export default function ProductUpdate() {
  const queryClient = useQueryClient();
  const [productIdInput, setProductIdInput] = useState("");
  const [productId, setProductId] = useState(null);
  const [message, setMessage] = useState("");
  const productQuery = useQuery({
    queryKey: ["product", productId],
    queryFn: () => fetchProductById(productId),
    enabled: productId !== null,
  });
  const mutation = useMutation({
    mutationFn: (updatedProduct) => updateProduct(updatedProduct),
    onSuccess: async (_, updatedProduct) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["products"] }),
        queryClient.invalidateQueries({
          queryKey: ["product", updatedProduct.id],
        }),
      ]);
      setMessage(`Product ${updatedProduct.id} updated.`);
    },
  });

  const handleLoad = (event) => {
    event.preventDefault();
    const id = Number(productIdInput);
    if (Number.isInteger(id) && id > 0) {
      setMessage("");
      mutation.reset();
      setProductId(id);
    }
  };

  const handleUpdate = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setMessage("");
    mutation.mutate({
      id: productQuery.data.id,
      name: formData.get("name"),
      description: formData.get("description"),
      price: Number(formData.get("price")),
      quantity: Number(formData.get("quantity")),
    });
  };

  const hasSelectedProduct =
    productQuery.data && Number(productIdInput) === productQuery.data.id;

  return (
    <section className="mb-8">
      <h2 className="mb-4 text-2xl font-semibold">Update a product</h2>
      <form onSubmit={handleLoad} className="mb-4 flex flex-wrap items-end gap-3">
        <label htmlFor="update-product-id" className="grid gap-1 text-sm font-medium">
          ID to load
          <input
            id="update-product-id"
            type="number"
            min="1"
            step="1"
            required
            value={productIdInput}
            onChange={(event) => setProductIdInput(event.target.value)}
            className={inputClassName}
          />
        </label>
        <button
          type="submit"
          disabled={
            !Number.isInteger(Number(productIdInput)) ||
            Number(productIdInput) < 1
          }
          className="rounded bg-blue-700 px-4 py-2 font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          Load product
        </button>
      </form>

      {productId !== null && productQuery.isPending && (
        <p role="status">Loading product...</p>
      )}
      {productId !== null && productQuery.isError && (
        <p className="mb-4 text-red-700" role="alert">
          Could not load product: {productQuery.error.message}
        </p>
      )}
      {productId !== null &&
        !productQuery.isPending &&
        !productQuery.isError &&
        !productQuery.data && (
          <p className="mb-4" role="status">
            No product found with ID {productId}.
          </p>
        )}

      {hasSelectedProduct && (
        <form
          key={productQuery.data.id}
          onSubmit={handleUpdate}
          className="grid gap-3 sm:grid-cols-2"
        >
          <label className="grid gap-1 text-sm font-medium">
            Name
            <input
              name="name"
              defaultValue={productQuery.data.name}
              required
              className={inputClassName}
            />
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Description
            <input
              name="description"
              defaultValue={productQuery.data.description}
              required
              className={inputClassName}
            />
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Price
            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              defaultValue={productQuery.data.price}
              required
              className={inputClassName}
            />
          </label>
          <label className="grid gap-1 text-sm font-medium">
            Quantity
            <input
              name="quantity"
              type="number"
              min="0"
              step="1"
              defaultValue={productQuery.data.quantity}
              required
              className={inputClassName}
            />
          </label>
          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-fit rounded bg-blue-700 px-4 py-2 font-medium text-white disabled:opacity-50 sm:col-span-2"
          >
            {mutation.isPending ? "Updating..." : "Save changes"}
          </button>
        </form>
      )}

      {message && <p className="mt-3 text-green-700" role="status">{message}</p>}
      {mutation.isError && (
        <p className="mt-3 text-red-700" role="alert">
          {mutation.error.message}
        </p>
      )}
    </section>
  );
}
