const BASE_URL = "http://localhost:8000";

export const fetchProducts = async () => {
  const response = await fetch(`${BASE_URL}/products`);

  if (!response.ok) {
    throw new Error(`Failed to fetch products (${response.status})`);
  }

  return response.json();
};

export const fetchProductById = async (id) => {
  const response = await fetch(`${BASE_URL}/products/${id}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch product (${response.status})`);
  }

  return response.json();
};

export const updateProduct = async (product) => {
  const response = await fetch(
    `${BASE_URL}/product?id=${encodeURIComponent(product.id)}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    },
  );

  if (!response.ok) {
    throw new Error(`Failed to update product (${response.status})`);
  }

  return response.json();
};

export const deleteProduct = async (id) => {
  const response = await fetch(
    `${BASE_URL}/product?id=${encodeURIComponent(id)}`,
    { method: "DELETE" },
  );

  if (!response.ok) {
    throw new Error(`Failed to delete product (${response.status})`);
  }

  return response.json();
};