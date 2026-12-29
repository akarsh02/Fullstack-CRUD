import ProductLookup from "./components/ProductLookup";
import ProductDelete from "./components/ProductDelete";
import ProductUpdate from "./components/ProductUpdate";
import ProductsList from "./components/ProductsList";

export default function App() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12 text-gray-900">
      <section className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-3xl font-bold">Products</h1>
        <ProductLookup />
        <ProductUpdate />
        <ProductDelete />
        <ProductsList />
      </section>
    </main>
  );
}
