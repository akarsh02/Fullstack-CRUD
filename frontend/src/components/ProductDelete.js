import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProduct } from "../services/api";

export default function ProductDelete() {
  const queryClient = useQueryClient();
  const [productId, setProductId] = useState("");
  const [message, setMessage] = useState("");
  const mutation = useMutation({
    mutationFn: (id) => deleteProduct(id),
    onSuccess: async (_, id) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["products"] }),
        queryClient.invalidateQueries({ queryKey: ["product", id] }),
      ]);
      setMessage(`Product ${id} deleted.`);
    },
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    const id = Number(productId);
    if (Number.isInteger(id) && id > 0) {
      setMessage("");
      mutation.mutate(id);
    }
  };

  return (
    <section className="mb-8">
      <h2 className="mb-4 text-2xl font-semibold">Delete a product</h2>
      <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-3">
        <label
          htmlFor="delete-product-id"
          className="grid gap-1 text-sm font-medium"
        >
          ID to delete
          <input
            id="delete-product-id"
            type="number"
            min="1"
            step="1"
            required
            value={productId}
            onChange={(event) => setProductId(event.target.value)}
            className="rounded border border-gray-300 bg-white px-3 py-2"
          />
        </label>
        <button
          type="submit"
          disabled={
            mutation.isPending ||
            !Number.isInteger(Number(productId)) ||
            Number(productId) < 1
          }
          className="rounded bg-red-700 px-4 py-2 font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {mutation.isPending ? "Deleting..." : "Delete product"}
        </button>
      </form>

      {message && <p className="mt-3 text-green-700" role="status">{message}</p>}
      {mutation.isError && (
        <p className="mt-3 text-red-700" role="alert">
          {mutation.error.message}
        </p>
      )}
    </section>
  );
}
