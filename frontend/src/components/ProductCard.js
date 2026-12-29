export default function ProductCard({ product }) {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <h3 className="text-xl font-semibold">{product.name}</h3>
      <p className="mt-2 text-gray-600">{product.description}</p>
      <p className="mt-4 font-medium">${product.price.toFixed(2)}</p>
      <p className="text-sm text-gray-500">{product.quantity} in stock</p>
    </article>
  );
}
